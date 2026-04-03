"""
data.py
=======
Dummy data for Rozgar Sathi ML testing and demonstrations. 
Contains mock users (job seekers), employers, and jobs.
"""

EMPLOYERS = [
    {
        "id": "e1",
        "companyName": "Sharma Garments",
        "isVerified": True,
        "avgRating": 4.8,
        "totalJobsPosted": 15,
        "totalHired": 12,
        "complaints": 0,
        "accountAgeDays": 400
    },
    {
        "id": "e2",
        "companyName": "City Kitchens & Catering",
        "isVerified": False,
        "avgRating": 3.5,
        "totalJobsPosted": 5,
        "totalHired": 1,
        "complaints": 1,
        "accountAgeDays": 30
    },
    {
        "id": "e3",
        "companyName": "Royal Cleaners",
        "isVerified": True,
        "avgRating": 4.2,
        "totalJobsPosted": 45,
        "totalHired": 30,
        "complaints": 0,
        "accountAgeDays": 600
    }
]

USERS = [
    {
        "id": "u1",
        "name": "Anita Devi",
        "phone": "9876543210",
        "skills": ["Sewing", "Stitching", "Embroidery"],
        "area": "Bhopal",
        "lat": 23.2599,
        "lng": 77.4126,
        "experience": "3 years stitching clothes at home",
        "language": "Hindi",
        "age": 32,
        "education": "8th Pass",
        "family_status": "Married, 2 children",
        "preferred_job_type": "Daily Wage",
        # Employee Score specific details
        "isVerified": True,
        "avgRating": 4.5,
        "jobsCompleted": 4,
        "profileCompleteness": 100,
        "accountAgeDays": 120,
        "complaints": 0
    },
    {
        "id": "u2",
        "name": "Meena Kumari",
        "phone": "9123456780",
        "skills": ["Cooking", "Cleaning"],
        "area": "Jabalpur",
        "lat": 23.1815,
        "lng": 79.9864,
        "experience": "New to formal work",
        "language": "Hindi",
        "age": 25,
        "education": "5th Pass",
        "family_status": "Unmarried",
        "preferred_job_type": "Full time",
        "isVerified": False,
        "avgRating": 0,
        "jobsCompleted": 0,
        "profileCompleteness": 80,
        "accountAgeDays": 10,
        "complaints": 0
    }
]

JOBS = [
    {
        "id": "j1",
        "employer_id": "e1",
        "title": "Silai karkhana me Mahila Helper",
        "skillsRequired": ["Sewing", "Stitching"],
        "lat": 23.2650, # very close to u1 in Bhopal
        "lng": 77.4200,
        "salary": "₹300/day",
        "jobType": "Daily Wage"
    },
    {
        "id": "j2",
        "employer_id": "e2",
        "title": "Kitchen Helper for functions",
        "skillsRequired": ["Cooking", "Serving"],
        "lat": 23.2300, # further from u1
        "lng": 77.4500,
        "salary": "₹400/day",
        "jobType": "Part Time"
    },
    {
        "id": "j3",
        "employer_id": "e3",
        "title": "Office Cleaning Staff",
        "skillsRequired": ["Cleaning", "Sweeping"],
        "lat": 23.1900, # Matches u2 Jabalpur roughly
        "lng": 79.9900,
        "salary": "₹8000/month",
        "jobType": "Full time"
    }
]
