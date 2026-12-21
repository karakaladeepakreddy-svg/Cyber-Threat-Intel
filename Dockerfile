FROM node:20-slim AS web
WORKDIR /web
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY frontend/ ./
ENV NEXT_PUBLIC_API_URL=/api
RUN npm run build

FROM python:3.11-slim
WORKDIR /app
COPY backend/requirements.txt backend/requirements-render.txt ./
# The extras in requirements.txt are not allowed in a constraints file.
RUN sed 's/\[[a-z]*\]//' requirements.txt > constraints.txt \
    && pip install --no-cache-dir -r requirements-render.txt -c constraints.txt
COPY backend/ ./
COPY --from=web /web/out static
# No PyTorch in this image, so document search uses BM25 keywords only.
ENV PYTHONUNBUFFERED=1 EMBEDDING_MODEL=none
CMD ["sh", "-c", "alembic upgrade head && exec uvicorn app.web:app --host 0.0.0.0 --port ${PORT:-8000}"]
