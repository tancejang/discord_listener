# Discord Signal Listener

A TypeScript event-ingestion service that watches selected Discord channels, uses Gemini to turn free-form trading messages into structured JSON, and publishes validated signal events to NATS.

## Pipeline

```text
Discord Gateway
      │ selected guild/channel messages
      ▼
Gemini classifier ──▶ structured signal JSON ──▶ NATS subject
```

## Highlights

- Maintains a Discord Gateway WebSocket connection
- Filters events by configured guild and channel IDs
- Uses a configurable system prompt and Gemini JSON output
- Preserves the original message and source metadata
- Publishes signals to a configurable NATS subject
- Can run locally or as a Docker container

## Tech stack

- TypeScript and Node.js
- Discord Gateway / WebSocket
- Google Gemini
- NATS
- Docker

## Getting started

### Prerequisites

- Node.js 20 or newer
- A reachable NATS server
- Discord and Gemini credentials

### Configure

Copy the safe example and fill in local values:

```bash
cp config.example.json config.json
```

Set these optional environment variables:

```dotenv
CONFIG_PATH=./config.json
PROMPT_PATH=./prompts/ac.md
SOURCE=discord
SUBJECT=signal.default
```

`config.json` is intentionally ignored. Never commit a Discord token or Gemini API key.

### Run

```bash
npm install
npm start
```

The start script compiles the TypeScript project and runs `dist/index.js`.

## Project structure

```text
src/
├── config/     # configuration loader
├── gemini/     # message classification
├── listener/   # filtering and signal publication
├── nats/       # event-bus client
├── websocket/  # Discord Gateway lifecycle
└── model/      # gateway and signal types
```

## Responsible use

Use an authentication method permitted by Discord and follow the platform's current developer terms. Treat generated signals as untrusted input and validate them again before any downstream execution.
