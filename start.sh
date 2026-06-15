#!/usr/bin/env bash
set -e

DIR="$(cd "$(dirname "$0")" && pwd)"
PID_FILE="$DIR/.server.pid"
LOG_FILE="$DIR/.server.log"

if [ -f "$PID_FILE" ] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
  echo "Health dashboard is already running (PID $(cat "$PID_FILE"))."
  echo "Visit: http://localhost:5173"
  exit 0
fi

echo "Starting Health Dashboard..."
cd "$DIR"
/usr/local/bin/npm run dev -- --open=false > "$LOG_FILE" 2>&1 &
echo $! > "$PID_FILE"

for i in $(seq 1 15); do
  if grep -q "Local:" "$LOG_FILE" 2>/dev/null; then
    echo "Health dashboard running at http://localhost:5173 (PID $(cat "$PID_FILE"))"
    open "http://localhost:5173"
    exit 0
  fi
  sleep 1
done

echo "Server started. Check logs at $LOG_FILE"
echo "Visit: http://localhost:5173"
