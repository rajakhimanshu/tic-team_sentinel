import sys
import json
from employee_score import calculate_employee_score
from matching import calculate_match
from trust_score import calculate_trust_score
import data as dummy_data

# Ensure clean UTF-8 output
sys.stdout.reconfigure(encoding='utf-8')

def print_section_header(title):
    print("\n" + "="*60)
    print(f"  {title}")
    print("="*60)

with open('full_test_report.txt', 'w', encoding='utf-8') as f:
    # Redirect stdout to file
    sys.stdout = f

    print_section_header("SAMPLE DATA USED")
    print("\n[USERS (Job Seekers)]")
    for u in dummy_data.USERS:
        print(f" - {u['name']} (Phone: {u['phone']}, Skills: {', '.join(u['skills'])})")
        print(f"   Metrics: Verified: {u['isVerified']}, Rating: {u['avgRating']}, Jobs Done: {u['jobsCompleted']}")

    print("\n[EMPLOYERS]")
    for e in dummy_data.EMPLOYERS:
        print(f" - {e['companyName']}")
        print(f"   Metrics: Verified: {e['isVerified']}, Rating: {e['avgRating']}, Jobs Posted: {e['totalJobsPosted']}, Hired: {e['totalHired']}")

    print("\n[JOBS]")
    for j in dummy_data.JOBS:
        print(f" - '{j['title']}' at Employer {j['employer_id']}")
        print(f"   Requires: {', '.join(j['skillsRequired'])}, Pay: {j['salary']}")

    print_section_header("1. EMPLOYER TRUST SCORE RESULTS")
    for e in dummy_data.EMPLOYERS:
        res = calculate_trust_score(e)
        print(f"\nEmployer: {e['companyName']}")
        print(f" => Score: {res['score']}/100")
        print(f" => Tier:  {res['label']} ({res['label_hi']})")
        print(f" => Breakdown: {res['breakdown']}")
        if res.get('improvements'):
            print(f" => Tips:    {res['improvements'][0]['action']}")

    print_section_header("2. EMPLOYEE SCORE RESULTS")
    for u in dummy_data.USERS:
        res = calculate_employee_score(u)
        print(f"\nUser: {u['name']}")
        print(f" => Score: {res['score']}/100")
        print(f" => Tier:  {res['label']} ({res['label_hi']})")
        print(f" => Breakdown: {res['breakdown']}")
        if res.get('improvements'):
            print(f" => Tips:    {res['improvements'][0]}")

    print_section_header("3. JOB MATCHING RESULTS")
    user1 = dummy_data.USERS[0]
    print(f"\nMatching User '{user1['name']}' (Lat/Lng: {user1['lat']},{user1['lng']}, Skills: {user1['skills']}) against all Jobs:")
    
    for j in dummy_data.JOBS:
        match_res = calculate_match(
            user_skills=user1['skills'],
            job_skills=j['skillsRequired'],
            user_lat=user1['lat'],
            user_lng=user1['lng'],
            job_lat=j['lat'],
            job_lng=j['lng']
        )
        print(f"\nJob: {j['title']}")
        print(f" => Match Score: {match_res['matchScore']}/100")
        print(f" => Reason:      {match_res['reason']}")
        print(f" => Calculation: {match_res['details']}")

    # Restore stdout
    sys.stdout = sys.__stdout__
    print("Report written to full_test_report.txt")
