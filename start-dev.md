# RoomSync Development Setup

## Quick Start Guide

### 1. Start Database Services
```bash
docker-compose up -d
```

### 2. Install Dependencies
```bash
npm run install:all
```

### 3. Start Development Servers
```bash
npm run dev
```

## Troubleshooting Login Issues

If you're having trouble logging in:

1. **Check if backend is running**: Visit http://localhost:3001 - you should see a 404 error (this is normal)

2. **Check database connection**: Make sure PostgreSQL is running:
   ```bash
   docker ps
   ```

3. **Create a test user**: You can register a new account or check browser console for errors

4. **Clear browser storage**: If you have old tokens, clear localStorage:
   ```javascript
   // In browser console
   localStorage.clear()
   ```

## Default Ports
- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- PostgreSQL: localhost:5432
- Redis: localhost:6379

## Test the Auth Flow

1. Go to http://localhost:3000
2. Click "Create Account"
3. Fill in: username, email, password (min 6 chars)
4. Should redirect to dashboard automatically
5. Refresh page - should stay logged in