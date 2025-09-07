# RoomSync - Real-Time Collaboration Platform

A full-stack real-time collaboration platform enabling teams to chat, share a whiteboard, and collaborate on coding in real-time.

## Features

- 💬 **Real-Time Chat**: Instant messaging with typing indicators
- 🖌️ **Whiteboard Collaboration**: Interactive drawing with multiple users
- 💻 **Collaborative Coding**: Live code editor with cursor tracking
- 🔐 **Authentication**: JWT-based auth with role management
- 🟢 **Presence System**: Online/offline status tracking

## Tech Stack

**Backend**: NestJS, Socket.IO, PostgreSQL, Redis  
**Frontend**: ReactJS, Redux Toolkit, Monaco Editor, Fabric.js

## Quick Start

```bash
# Install all dependencies
npm run install:all

# Start development servers
npm run dev
```

## Project Structure

```
roomsync/
├── backend/          # NestJS API server
├── frontend/         # ReactJS client
└── shared/          # Shared types and utilities
```