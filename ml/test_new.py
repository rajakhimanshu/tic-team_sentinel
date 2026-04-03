import sys
import json
from employee_score import calculate_employee_score
from matching import calculate_match
import data as dummy_data

# Force UTF-8 output
try:
    sys.stdout.reconfigure(encoding='utf-8')
except AttributeError:
    pass

print('--- TESTING EMPLOYEE SCORE ---')
for u in dummy_data.USERS:
    score = calculate_employee_score(u)
    print(f"User {u['name']} -> Score: {score['score']}/100, Label: {score['label']}")

print('\n--- TESTING JOB MATCHING ---')
u1 = dummy_data.USERS[0]
for j in dummy_data.JOBS:
    match = calculate_match(
        user_skills=u1['skills'],
        job_skills=j['skillsRequired'],
        user_lat=u1['lat'],
        user_lng=u1['lng'],
        job_lat=j['lat'],
        job_lng=j['lng']
    )
    print(f"Match between {u1['name']} & '{j['title']}': Score -> {match['matchScore']}/100")
    print(f"  Reason: {match['reason']}")

print("\nAll tests ran successfully!")
