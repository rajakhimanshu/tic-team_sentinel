
import sys
import json
import os
from trust_score import calculate_trust_score
from resume_generator import generate_resume

# Force UTF-8 output for Windows terminal
try:
    sys.stdout.reconfigure(encoding='utf-8')
except AttributeError:
    pass

def test_ml():
    print('='*40)
    print('ROZGAR SATHI - ML COMPONENT TEST')
    print('='*40)

    # 1. Test Trust Score
    print('\n[1] TESTING TRUST SCORE...')
    trust_input = {
        'isVerified': True,
        'avgRating': 4.5,
        'totalJobsPosted': 8,
        'totalHired': 5,
        'complaints': 0,
        'accountAgeDays': 120
    }
    try:
        t_res = calculate_trust_score(trust_input)
        print(f"Result: {t_res['score']}/100")
        print(f"Label: {t_res['label']}")
        print(f"Hindi: {t_res['label_hi']}")
        print(f"Data confidence: {t_res['confidence_percent']}%")
        print("Breakdown keys present: ", list(t_res['breakdown'].keys()))
        print("SUCCESS: Trust Score calculation works.")
    except Exception as e:
        print(f"FAILED: Trust Score error: {e}")

    # 2. Test Resume Generator
    print('\n[2] TESTING RESUME GENERATOR...')
    profile = {
        'name': 'Anita Sharma',
        'phone': '9876543210',
        'skills': ['Sewing', 'Cooking'],
        'area': 'Bhopal',
        'experience': '2 years at local tailor shop',
        'language': 'Hindi',
        'age': 28,
        'education': '10th Pass',
        'family_status': 'Married',
        'preferred_job_type': 'Full-time',
        'previous_jobs': ['Tailor helper']
    }
    
    try:
        r_res = generate_resume(profile)
        if 'error' in r_res and not r_res.get('resume','').startswith('**'):
             print(f"NOTICE: API returned an error (likely Key/Rate limit): {r_res.get('error')}")
        else:
            print(f"Status: { 'SUCCESS' if 'resume' in r_res else 'FAILED' }")
            print(f"Cached: {r_res.get('from_cache', False)}")
            print(f"Preview (Headings):")
            res_text = r_res.get('resume', '')
            for h in ['CAREER OBJECTIVE', 'SKILLS', 'EDUCATION']:
                if h in res_text:
                    print(f" - {h} found")
    except Exception as e:
        print(f"FAILED: Resume Generator error: {e}")

    print('\n' + '='*40)
    print('TESTING COMPLETE')
    print('='*40)

if __name__ == "__main__":
    test_ml()
