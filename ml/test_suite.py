import unittest
from unittest.mock import patch, MagicMock
from trust_score import calculate_trust_score
from resume_generator import generate_resume, _hash_profile, clear_cache

class TestTrustScore(unittest.TestCase):
    def test_perfect_score(self):
        data = {
            "isVerified": True,       # 40
            "avgRating": 5.0,         # 20
            "totalJobsPosted": 10,    # 10
            "totalHired": 10,         # 20
            "complaints": 0,          # 0
            "accountAgeDays": 300     # 10
        }
        # Total: 40 + 20 + 10 + 20 + 10 = 100
        result = calculate_trust_score(data)
        self.assertEqual(result["score"], 100)
        self.assertEqual(result["label"], "Highly Trusted")

    def test_new_employer(self):
        data = {
            "isVerified": False,
            "avgRating": 0.0,
            "totalJobsPosted": 0,
            "totalHired": 0,
            "complaints": 0,
            "accountAgeDays": 0
        }
        result = calculate_trust_score(data)
        self.assertEqual(result["score"], 0)
        self.assertEqual(result["label"], "New / Low Trust")

    def test_complaints_penalty(self):
        data = {
            "isVerified": True,       # 40
            "avgRating": 5.0,         # 20
            "totalJobsPosted": 10,    # 10
            "totalHired": 10,         # 20
            "complaints": 2,          # -30
            "accountAgeDays": 300     # 10
        }
        # 40 + 20 + 10 + 20 + 10 - 30 = 70
        result = calculate_trust_score(data)
        self.assertEqual(result["score"], 70)
        self.assertEqual(result["label"], "Trusted")

    def test_rating_scaling(self):
        data = {"avgRating": 2.5} # 2.5 * 4 = 10
        result = calculate_trust_score(data)
        self.assertEqual(result["breakdown"]["rating"]["score"], 10.0)

    def test_hiring_record_cap(self):
        data = {"totalHired": 50} # 50 * 2 = 100, but capped at 20
        result = calculate_trust_score(data)
        self.assertEqual(result["breakdown"]["hiring_record"]["score"], 20)

    def test_account_age_scaling(self):
        data = {"accountAgeDays": 150} # 150 / 30 = 5
        result = calculate_trust_score(data)
        self.assertEqual(result["breakdown"]["account_age"]["score"], 5)

    def test_label_thresholds(self):
        # 80+ Highly Trusted
        self.assertEqual(calculate_trust_score({"isVerified": True, "avgRating": 5, "totalHired": 10, "totalJobsPosted": 10})["label"], "Highly Trusted")
        # 60-79 Trusted
        self.assertEqual(calculate_trust_score({"isVerified": True, "avgRating": 5})["label"], "Trusted")
        # 40-59 Moderate
        self.assertEqual(calculate_trust_score({"isVerified": True})["label"], "Moderate")
        # 0-39 New/Low Trust
        self.assertEqual(calculate_trust_score({"avgRating": 5})["label"], "New / Low Trust")

    def test_improvement_suggestions(self):
        data = {"isVerified": False, "complaints": 1}
        result = calculate_trust_score(data)
        actions = [imp["action"] for imp in result["improvements"]]
        self.assertIn("Get verified by Rozgar Sathi admin", actions)
        self.assertIn("Resolve 1 complaint(s) to recover 15 pts", actions)

    def test_data_completeness_confidence(self):
        data = {"avgRating": 4.0, "totalHired": 5}
        result = calculate_trust_score(data)
        # avgRating > 0, totalHired > 0, isVerified is always present. 3/5? 
        self.assertEqual(result["confidence_percent"], 60)

class TestResumeGenerator(unittest.TestCase):
    def setUp(self):
        clear_cache()
        self.sample_profile = {
            "name": "Sunita Devi",
            "phone": "9876543210",
            "skills": ["Sewing", "Cooking"],
            "area": "Bhopal",
            "age": 30
        }

    @patch("resume_generator.client.chat.completions.create")
    def test_generate_resume_success(self, mock_create):
        # Mocking Groq API response
        mock_response = MagicMock()
        mock_response.choices = [MagicMock()]
        # Make it long enough (>100 chars) and include the name
        mock_response.choices[0].message.content = """
ROZGAR SATHI — RESUME
**Sunita Devi**
📞 9876543210 | 📍 Bhopal

## CAREER OBJECTIVE
I am a hardworking and dedicated woman seeking employment to support my family.
## SKILLS
• Sewing
• Cooking
## करियर उद्देश्य
मैं अपने परिवार का समर्थन करने के लिए रोजगार की तलाश में एक मेहनती और समर्पित महिला हूं।
## कौशल
• सिलाई
• खाना बनाना
"""
        mock_create.return_value = mock_response

        result = generate_resume(self.sample_profile)
        
        self.assertIn("Sunita Devi", result["resume"])
        self.assertFalse(result["from_cache"])
        self.assertEqual(result["word_count"], len(result["resume"].split()))
        self.assertIn("CAREER OBJECTIVE", result["sections"])
        self.assertIn("करियर उद्देश्य", result["sections"])

    @patch("resume_generator.client.chat.completions.create")
    def test_caching_logic(self, mock_create):
        # Mocking Groq API response
        mock_response = MagicMock()
        mock_response.choices = [MagicMock()]
        mock_response.choices[0].message.content = """
ROZGAR SATHI — RESUME
**Sunita Devi**
## CAREER OBJECTIVE
I am a hardworking and dedicated woman seeking employment to support my family.
## SKILLS
• Sewing
## करियर उद्देश्य
मैं अपने परिवार का समर्थन करने के लिए रोजगार की तलाश में एक मेहनती और समर्पित महिला हूं।
## कौशल
• सिलाई
"""
        mock_create.return_value = mock_response

        # First call (Fresh)
        res1 = generate_resume(self.sample_profile)
        self.assertFalse(res1["from_cache"])
        self.assertEqual(mock_create.call_count, 1)

        # Second call (Cached)
        res2 = generate_resume(self.sample_profile)
        self.assertTrue(res2["from_cache"])
        self.assertEqual(mock_create.call_count, 1) # Should NOT call API again

    def test_hash_profile_stability(self):
        p1 = {"name": "Test", "age": 20}
        p2 = {"age": 20, "name": "Test"}
        self.assertEqual(_hash_profile(p1), _hash_profile(p2))

if __name__ == "__main__":
    unittest.main()
