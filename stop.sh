#!/usr/bin/env bash

DIR="$(cd "$(dirname "$0")" && pwd)"
PID_FILE="$DIR/.server.pid"

if [ ! -f "$PID_FILE" ]; then
  echo "No PID file found. Health dashboard may not be running."
  exit 0
fi

PID=$(cat "$PID_FILE")

if kill -0 "$PID" 2>/dev/null; then
  kill "$PID"
  rm -f "$PID_FILE"
  echo "Health dashboard stopped (PID $PID)."
else
  echo "Process $PID is not running. Cleaning up stale PID file."
  rm -f "$PID_FILE"
fi
