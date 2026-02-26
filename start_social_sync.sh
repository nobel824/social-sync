#!/bin/bash
# Start Social Sync Tool
# Runs on port 8001 to avoid conflict with the Dashboard (8000)

PORT=8001
echo "Starting Social Sync on Port $PORT..."

# Check if port is in use
if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null ; then
    echo "Port $PORT is already in use. Killing process..."
    kill $(lsof -Pi :$PORT -sTCP:LISTEN -t)
fi

# Open browser after slight delay
(sleep 1 && open "http://localhost:$PORT") &

# Start server
python3 -m http.server $PORT --directory /Users/tatsukiokuda/Desktop/開発/aipm-commands-main/social-sync
