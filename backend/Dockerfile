FROM python:3.11-slim

WORKDIR /app

# Install system dependencies necessary for psycopg2-binary and typical python build needs
RUN apt-get update && apt-get install -y \
    gcc \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Set PYTHONPATH to allow importing app module
ENV PYTHONPATH=/app
