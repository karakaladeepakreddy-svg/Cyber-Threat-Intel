"""
Single-service entry point: serves the built Next.js site at / and the API at /api.

Used by the Dockerfile. For local development run app.main:app and `npm run dev`.
"""
import os

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from app.main import app as api

STATIC_DIR = os.getenv("STATIC_DIR", os.path.join(os.path.dirname(__file__), "..", "static"))


class NextStaticFiles(StaticFiles):
    """Next.js exports /login as login.html, so try that name when a path is missing."""

    async def get_response(self, path, scope):
        if path != "." and not os.path.splitext(path)[1]:
            page = f"{path}.html"
            if self.lookup_path(page)[1]:
                path = page
        return await super().get_response(path, scope)


app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)


@app.on_event("startup")
async def start_api():
    # Mounted apps do not get startup events of their own.
    await api.router.startup()


app.mount("/api", api)
app.mount("/", NextStaticFiles(directory=STATIC_DIR, html=True))
