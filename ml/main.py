"""
main.py — Rozgar Sathi Python ML Service
=========================================
FastAPI service powering: Trust Score · Resume Generator · SOS · Job Matching
Deployed separately on Render | Team Sentinel

Developer: Himanshu Rajak
"""

import os
import logging
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, validator
from typing import List, Optional

from trust_score import calculate_trust_score, batch_score
from resume_generator import generate_resume, clear_cache, cache_stats
from employee_score import calculate_employee_score
from matching import calculate_match
from sos import trigger_sos
import data as dummy_data

# ─────────────────────────────────────────────────────────────
# App Setup
# ─────────────────────────────────────────────────────────────
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Rozgar Sathi — ML Service",
    description="AI-powered APIs: Trust Score, Resume Generator, SOS, Job Matching",
    version="2.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS — allow MERN frontend and Node backend to call this service
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # Tighten this in production to specific domains
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─────────────────────────────────────────────────────────────
# Input Models — Pydantic validation
# ─────────────────────────────────────────────────────────────

class TrustScoreInput(BaseModel):
    """Input for employer trust score calculation."""
    isVerified:     bool  = False
    avgRating:      float = Field(default=0, ge=0, le=5)
    totalJobsPosted: int  = Field(default=0, ge=0)
    totalHired:     int   = Field(default=0, ge=0)
    complaints:     int   = Field(default=0, ge=0)
    accountAgeDays: int   = Field(default=0, ge=0)

    class Config:
        schema_extra = {
            "example": {
                "isVerified": True,
                "avgRating": 4.2,
                "totalJobsPosted": 15,
                "totalHired": 10,
                "complaints": 0,
                "accountAgeDays": 180,
            }
        }


class BatchTrustScoreInput(BaseModel):
    """Batch trust score calculation for all employers."""
    employers: List[TrustScoreInput]


class EmployeeScoreInput(BaseModel):
    """Input for employee/job-seeker trust score calculation."""
    isVerified:     bool  = False
    avgRating:      float = Field(default=0, ge=0, le=5)
    jobsCompleted:  int   = Field(default=0, ge=0)
    profileCompleteness: int = Field(default=0, ge=0, le=100)
    accountAgeDays: int   = Field(default=0, ge=0)
    complaints:     int   = Field(default=0, ge=0)


class JobMatchInput(BaseModel):
    """Input for matching a user to a job."""
    user_skills: List[str]
    job_skills:  List[str]
    user_lat:    float
    user_lng:    float
    job_lat:     float
    job_lng:     float


class SOSInput(BaseModel):
    """Input for triggering an SOS Emergency."""
    user_name:         str
    lat:               float
    lng:               float
    emergency_contact: str


class UserProfile(BaseModel):
    """User profile for AI resume generation."""
    name:              str
    phone:             str
    skills:            List[str]
    area:              str
    experience:        str = ""
    language:          str = "hindi"
    age:               Optional[int] = None
    education:         str = "Self-taught"
    family_status:     str = ""
    preferred_job_type: str = "Any suitable work"
    previous_jobs:     List[str] = []

    @validator("name")
    def name_must_not_be_empty(cls, v):
        if not v or not v.strip():
            raise ValueError("Name cannot be empty")
        return v.strip()

    @validator("phone")
    def phone_basic_check(cls, v):
        digits = "".join(c for c in v if c.isdigit())
        if len(digits) < 10:
            raise ValueError("Phone must have at least 10 digits")
        return v

    @validator("skills")
    def skills_not_empty(cls, v):
        if not v:
            raise ValueError("At least one skill is required")
        return [s.strip() for s in v if s.strip()]

    class Config:
        schema_extra = {
            "example": {
                "name": "Sunita Devi",
                "phone": "9876543210",
                "skills": ["Silai", "Khana banana", "Safai"],
                "area": "Bhopal, Madhya Pradesh",
                "experience": "Silai work at home for 3 years",
                "language": "hindi",
                "age": 35,
                "education": "Class 8th pass",
                "family_status": "Married, 2 children",
                "preferred_job_type": "Home-based or local work",
                "previous_jobs": ["Silai work at home — 3 years", "School aaya — 1 year"],
            }
        }


class ClearCacheInput(BaseModel):
    """Optional: clear specific profile hash from cache."""
    profile_hash: Optional[str] = None


# ─────────────────────────────────────────────────────────────
# Global Error Handler
# ─────────────────────────────────────────────────────────────

@app.exception_handler(Exception)
async def global_error_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled error on {request.url}: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"error": "Internal server error", "detail": str(exc)},
    )


# ─────────────────────────────────────────────────────────────
# Health Check
# ─────────────────────────────────────────────────────────────

@app.get("/", tags=["Health"])
def root():
    return {
        "service": "Rozgar Sathi ML Service",
        "version": "2.0.0",
        "status": "running",
        "team": "Team Sentinel",
        "endpoints": [
            "POST /trust-score",
            "POST /trust-score/batch",
            "POST /employee-score",
            "POST /job-match",
            "POST /generate-resume",
            "DELETE /resume-cache",
            "GET  /resume-cache/stats",
            "GET  /demo/data",
            "GET  /health",
        ],
    }


@app.get("/health", tags=["Health"])
def health_check():
    """Used by Render/Docker health probes."""
    return {"status": "ok", "groq_key_set": bool(os.getenv("GROQ_API_KEY"))}


# ─────────────────────────────────────────────────────────────
# Trust Score Endpoints
# ─────────────────────────────────────────────────────────────

@app.post("/trust-score", tags=["Trust Score"])
async def get_trust_score(data: TrustScoreInput):
    """
    Calculate trust score for a single employer.
    
    Returns detailed breakdown, label, Hindi label, improvement suggestions.
    """
    try:
        result = calculate_trust_score(data.dict())
        return result
    except Exception as e:
        logger.error(f"/trust-score error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/trust-score/batch", tags=["Trust Score"])
async def get_trust_score_batch(data: BatchTrustScoreInput):
    """
    Calculate trust scores for a list of employers (background scheduler use).
    
    Called by Node.js hourly job to update all employer scores in MongoDB.
    """
    try:
        employers = [emp.dict() for emp in data.employers]
        results = batch_score(employers)
        return {"results": results, "count": len(results)}
    except Exception as e:
        logger.error(f"/trust-score/batch error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


# ─────────────────────────────────────────────────────────────
# Resume Generator Endpoints
# ─────────────────────────────────────────────────────────────

@app.post("/generate-resume", tags=["Resume Generator"])
async def create_resume(profile: UserProfile):
    """
    Generate a professional bilingual (Hindi + English) resume using AI.
    
    - Automatically cached by profile hash (saves API cost on repeat requests)
    - Returns resume in Markdown format (ready for PDF rendering)
    - Includes section list for frontend to parse and highlight sections
    """
    try:
        logger.info(f"Resume request for: {profile.name}")
        result = generate_resume(profile.dict())
        
        if "error" in result:
            raise HTTPException(status_code=503, detail=result["error"])
        
        return JSONResponse(
            content={
                "success": True,
                "resume": result["resume"],
                "profile_hash": result["profile_hash"],
                "from_cache": result["from_cache"],
                "word_count": result["word_count"],
                "sections": result["sections"],
                "message": "Resume banaya gaya! / Resume generated successfully.",
            },
            media_type="application/json",
        )
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"/generate-resume error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.delete("/resume-cache", tags=["Resume Generator"])
async def clear_resume_cache(data: ClearCacheInput = ClearCacheInput()):
    """
    Clear resume cache.
    - Provide profile_hash to clear one entry
    - Omit for full cache clear
    """
    result = clear_cache(data.profile_hash)
    return {"message": f"{result['cleared']} resume(s) cleared from cache."}


@app.get("/resume-cache/stats", tags=["Resume Generator"])
async def get_cache_stats():
    """Returns current cache size and stored profile hashes."""
    return cache_stats()


# ─────────────────────────────────────────────────────────────
# Employee Score Endpoints
# ─────────────────────────────────────────────────────────────

@app.post("/employee-score", tags=["Employee Score"])
async def get_employee_score(data: EmployeeScoreInput):
    """
    Calculate trust score for a single employee (job seeker).
    """
    try:
        return calculate_employee_score(data.dict())
    except Exception as e:
        logger.error(f"/employee-score error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


# ─────────────────────────────────────────────────────────────
# Job Matching Endpoints
# ─────────────────────────────────────────────────────────────

@app.post("/job-match", tags=["Job Matching"])
async def get_job_match(data: JobMatchInput):
    """
    Calculate match score between a user and a job based on skills and distance.
    """
    try:
        return calculate_match(
            user_skills=data.user_skills,
            job_skills=data.job_skills,
            user_lat=data.user_lat,
            user_lng=data.user_lng,
            job_lat=data.job_lat,
            job_lng=data.job_lng
        )
    except Exception as e:
        logger.error(f"/job-match error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


# ─────────────────────────────────────────────────────────────
# Demo Data Endpoints
# ─────────────────────────────────────────────────────────────

@app.get("/demo/data", tags=["Demo Data"])
def get_demo_data():
    """
    Returns populated dummy data from data.py for frontend UI demo/testing.
    """
    return {
        "employers": dummy_data.EMPLOYERS,
        "users": dummy_data.USERS,
        "jobs": dummy_data.JOBS
    }


# ─────────────────────────────────────────────────────────────
# SOS / Twilio Emergency Endpoint
# ─────────────────────────────────────────────────────────────

@app.post("/sos/trigger", tags=["SOS Emergency"])
async def trigger_emergency(data: SOSInput):
    """
    Triggers an emergency call and SMS via Twilio to the user's emergency contact.
    """
    try:
        result = trigger_sos(
            user_name=data.user_name,
            lat=data.lat,
            lng=data.lng,
            emergency_contact=data.emergency_contact
        )
        if result["status"] == "error":
            raise HTTPException(status_code=500, detail=result.get("error_msg", "Unknown twilio error"))
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"/sos/trigger error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


