#!/bin/bash
# Start script for backend development

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Use venv's Python directly to avoid system Python conflicts
if [ -d "venv" ]; then
    exec ./venv/bin/python -m uvicorn app.main:app --reload --port 8000
else
    echo "Error: venv directory not found. Please create a virtual environment first."
    exit 1
fi
