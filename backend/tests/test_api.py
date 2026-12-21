"""API checks that need no Ollama, embeddings model or internet access."""
import os
import tempfile

os.environ["DATABASE_URL"] = "sqlite:///" + os.path.join(tempfile.mkdtemp(), "test.db").replace("\\", "/")
os.environ["EMBEDDING_MODEL"] = "none"
os.environ["OLLAMA_BASE_URL"] = "http://127.0.0.1:9"

import pytest
from fastapi.testclient import TestClient

from app.main import app


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        yield c


@pytest.fixture(scope="module")
def auth(client):
    user = {"username": "tester", "email": "tester@example.com", "password": "test-pass-1"}
    assert client.post("/auth/register", json=user).status_code == 200
    r = client.post("/auth/login", data={"username": user["email"], "password": user["password"]})
    return {"Authorization": f"Bearer {r.json()['access_token']}"}


def test_health(client):
    assert client.get("/").json()["status"] == "online"


def test_login_required(client):
    assert client.get("/history").status_code == 401


def test_classify(client, auth):
    r = client.post("/classify", json={"text": "Your files have been encrypted. Pay 2 BTC now."}, headers=auth)
    assert r.json()["category"] == "ransomware"


def test_rag_without_ai_returns_passages(client, auth):
    text = b"APT29 used the QuickSteal malware. The C2 domain was evil-server.com."
    r = client.post("/index", files={"files": ("intel.txt", text)}, headers=auth)
    assert r.status_code == 200, r.text

    r = client.post("/rag-query", json={"question": "Which malware did APT29 use?"}, headers=auth)
    assert "AI model is not available" in r.json()["answer"]
    assert "QuickSteal" in r.json()["answer"]
    assert len(client.get("/history", headers=auth).json()["history"]) == 1


def test_sample_pdf_is_read(client, auth):
    pdf = os.path.join(os.path.dirname(__file__), "..", "app", "rag", "cyber_threat_intel_sample.pdf")
    with open(pdf, "rb") as f:
        r = client.post("/index", files={"files": ("sample.pdf", f)}, headers=auth)
    assert r.status_code == 200, r.text
    r = client.post("/rag-query", json={"question": "What is LockViper?"}, headers=auth)
    assert "LockViper" in r.json()["answer"]


def test_unknown_cve_is_404(client, auth, monkeypatch):
    class Empty:
        def raise_for_status(self): pass
        def json(self): return {"vulnerabilities": []}

    monkeypatch.setattr("app.main.requests.get", lambda *a, **k: Empty())
    assert client.get("/vuln/CVE-1999-99999", headers=auth).status_code == 404


def test_pdf_report(client, auth):
    r = client.post("/report/generate", json={"query": "APT29", "risk_score": 80}, headers=auth)
    assert r.content.startswith(b"%PDF")
