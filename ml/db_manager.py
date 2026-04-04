import os
import logging
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGODB_URI = os.getenv("ATLASDB_URL")
DB_NAME = "xezovate"

logger = logging.getLogger(__name__)

class DBManager:
    def __init__(self):
        try:
            self.client = MongoClient(MONGODB_URI)
            self.db = self.client[DB_NAME]
            # Verify connection
            self.client.admin.command('ping')
            logger.info("Connected to MongoDB Atlas successfully")
        except Exception as e:
            logger.error(f"MongoDB connection failed: {e}")
            self.db = None

    # --- Users ---
    def get_user_by_phone(self, phone):
        if self.db is None: return None
        return self.db.users.find_one({"phone": phone}, {"_id": 0})

    def upsert_user(self, user_data):
        if self.db is None: return
        self.db.users.update_one(
            {"phone": user_data["phone"]},
            {"$set": user_data},
            upsert=True
        )

    # --- Jobs ---
    def get_all_jobs(self):
        if self.db is None: return []
        return list(self.db.employe_job.find({}, {"_id": 0}))

    def get_job_by_id(self, job_id):
        if self.db is None: return None
        return self.db.employe_job.find_one({"id": job_id}, {"_id": 0})

    def add_job(self, job_data):
        if self.db is None: return
        self.db.employe_job.insert_one(job_data)

    # --- Applications ---
    def get_applications_by_user(self, user_phone):
        if self.db is None: return []
        return list(self.db.applications.find({"userPhone": user_phone}, {"_id": 0}))

    def apply_to_job(self, application_data):
        if self.db is None: return
        self.db.applications.insert_one(application_data)

    # --- seeding ---
    def seed_data_if_empty(self, dummy_data):
        if self.db is None: return
        if self.db.employe_job.count_documents({}) == 0:
            self.db.employe_job.insert_many(dummy_data.JOBS)
            logger.info("Seeded employe_job collection")
        if self.db.users.count_documents({}) == 0:
            self.db.users.insert_many(dummy_data.USERS)
            logger.info("Seeded USERS collection")

db_manager = DBManager()
