import os
import logging

import requests
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, field_validator
from dotenv import load_dotenv

# ── Env & logging ───────────────────────────────────────────────────────────

load_dotenv()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

API_KEY = os.getenv("HUGGINGFACE_API_KEY")
if not API_KEY:
    logger.warning("HUGGINGFACE_API_KEY is not set. API calls will fail.")

# ── App setup ────────────────────────────────────────────────────────────────

app = FastAPI(
    title="3-in-1 Creator Tool API",
    description="AI-powered caption, hashtag, and script generation for content creators.",
    version="1.0.0",
)

# CORS — restrict to your domains in production via environment variable.
# Example: ALLOWED_ORIGINS=https://your-app.vercel.app,https://your-domain.com
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "*").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["POST", "GET"],
    allow_headers=["Content-Type"],
)

# ── HuggingFace config ───────────────────────────────────────────────────────

HF_API_URL = "https://router.huggingface.co/novita/v3/openai/chat/completions"
HF_MODEL   = "deepseek/deepseek-v3-0324"
MAX_INPUT_LENGTH = 2000  # characters — prevents abuse

# ── Request models ───────────────────────────────────────────────────────────

class CaptionRequest(BaseModel):
    niche:   str
    vibe:    str
    product: str
    other:   str = ""

    @field_validator("niche", "product")
    @classmethod
    def must_not_be_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("This field is required.")
        return v[:MAX_INPUT_LENGTH]

    @field_validator("vibe", "other")
    @classmethod
    def trim_optional(cls, v: str) -> str:
        return v[:MAX_INPUT_LENGTH]


class HashtagRequest(BaseModel):
    niche:    str
    product:  str
    keywords: str = ""

    @field_validator("niche", "product")
    @classmethod
    def must_not_be_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("This field is required.")
        return v[:MAX_INPUT_LENGTH]

    @field_validator("keywords")
    @classmethod
    def trim_optional(cls, v: str) -> str:
        return v[:MAX_INPUT_LENGTH]


class ScriptRequest(BaseModel):
    platform: str
    vibe:     str
    script:   str

    @field_validator("script")
    @classmethod
    def must_not_be_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("Script content is required.")
        return v[:MAX_INPUT_LENGTH]

    @field_validator("platform", "vibe")
    @classmethod
    def trim_optional(cls, v: str) -> str:
        return v[:MAX_INPUT_LENGTH]


# ── AI helper ────────────────────────────────────────────────────────────────

def call_ai(messages: list[dict]) -> str:
    """Send a chat completion request to the HuggingFace Inference API."""
    if not API_KEY:
        raise HTTPException(
            status_code=503,
            detail="AI service is not configured. Please set HUGGINGFACE_API_KEY.",
        )

    try:
        response = requests.post(
            HF_API_URL,
            headers={"Authorization": f"Bearer {API_KEY}"},
            json={"model": HF_MODEL, "messages": messages},
            timeout=30,
        )
        response.raise_for_status()
        return response.json()["choices"][0]["message"]["content"]

    except requests.exceptions.Timeout:
        logger.error("HuggingFace API timed out.")
        raise HTTPException(status_code=504, detail="AI service timed out. Please try again.")

    except requests.exceptions.HTTPError as e:
        logger.error("HuggingFace API HTTP error: %s", e)
        raise HTTPException(status_code=502, detail="AI service returned an error. Please try again.")

    except requests.exceptions.RequestException as e:
        logger.error("HuggingFace API request failed: %s", e)
        raise HTTPException(status_code=502, detail="Could not reach AI service. Please try again.")

    except (KeyError, IndexError) as e:
        logger.error("Unexpected AI response format: %s", e)
        raise HTTPException(status_code=502, detail="Unexpected response from AI service.")


# ── Endpoints ────────────────────────────────────────────────────────────────

@app.get("/api/health", tags=["health"])
def health_check():
    """Health check — used by Vercel and monitoring tools."""
    return {"status": "ok", "version": "1.0.0"}


@app.post("/api/caption", tags=["tools"])
async def generate_caption(req: CaptionRequest):
    """Generate social media captions based on niche, vibe, and product."""
    prompt = (
        f"You are a creative social media copywriter. "
        f"Write 3 short, punchy social media captions for the following:\n"
        f"- Niche: {req.niche}\n"
        f"- Vibe: {req.vibe}\n"
        f"- Product/Topic: {req.product}\n"
        f"- Extra context: {req.other or 'none'}\n\n"
        f"Keep each caption under 150 characters. Return only the captions, numbered 1–3."
    )
    result = call_ai([{"role": "user", "content": prompt}])
    return {"result": result}


@app.post("/api/hashtags", tags=["tools"])
async def generate_hashtags(req: HashtagRequest):
    """Generate 10 viral hashtags for a given niche and product."""
    prompt = (
        f"You are a viral marketing expert. "
        f"Generate exactly 10 trending Instagram/TikTok hashtags for:\n"
        f"- Niche: {req.niche}\n"
        f"- Product/Topic: {req.product}\n"
        f"- Keywords: {req.keywords or 'none'}\n\n"
        f"Mix popular (#fitness) with niche (#veganprotein) tags. "
        f"Return only the hashtags, one per line, starting with #."
    )
    result = call_ai([{"role": "user", "content": prompt}])
    return {"result": result}


@app.post("/api/script", tags=["tools"])
async def rewrite_script(req: ScriptRequest):
    """Rewrite a video script for maximum engagement and retention."""
    prompt = (
        f"You are a professional {req.platform} script writer known for high-retention content. "
        f"Rewrite the following script with a {req.vibe} tone.\n\n"
        f"Rules:\n"
        f"- Open with a strong hook in the first 10 seconds\n"
        f"- Keep a conversational, natural tone\n"
        f"- Add urgency and emotional storytelling\n"
        f"- Do not repeat the input verbatim\n"
        f"- Return only the rewritten script\n\n"
        f"Original script:\n{req.script}"
    )
    result = call_ai([{"role": "user", "content": prompt}])
    return {"result": result}
