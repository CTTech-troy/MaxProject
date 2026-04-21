# CORS Fix - Render Deployment Guide

## Problem

Frontend deployed at `https://effortless-platypus-35bcaa.netlify.app` cannot access backend at `https://symptoms-checker-fwel.onrender.com` due to CORS error.

## Root Cause

The `CLIENT_URL` environment variable **in Render dashboard** does not include the Netlify domain.

## Solution

### Step 1: Update Render Environment Variables

1. Go to **Render Dashboard** → Select your backend service
2. Click **Environment** tab
3. Find or add the variable: `CLIENT_URL`
4. Set its value to:
```
http://localhost:5173,http://localhost:5174,https://effortless-platypus-35bcaa.netlify.app
```

5. Click **Save** 
6. Render will **automatically redeploy** with the new environment variables

### Step 2: Verify Deployment

After Render redeploys (wait 1-2 minutes):

1. Open backend health check:
```
https://symptoms-checker-fwel.onrender.com/api/health
```

2. Check server logs in Render dashboard
   - Should show: `CLIENT_URL: http://localhost:5173,http://localhost:5174,https://effortless-platypus-35bcaa.netlify.app`

3. Test preflight request from browser console:
```javascript
fetch('https://symptoms-checker-fwel.onrender.com/api/screening/session', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ language: 'en' })
})
```

### Step 3: Test Frontend

1. Go to `https://effortless-platypus-35bcaa.netlify.app`
2. Start a new screening session
3. Type a symptom to verify the chat works

## What Changed in Code

- ✅ Updated CORS middleware to always send headers for allowed origins
- ✅ Added startup logging to display CLIENT_URL and environment config
- ✅ Improved CORS origin validation

## If It Still Doesn't Work

### Check Render Logs

1. Render Dashboard → Logs tab
2. Look for: `CLIENT_URL: ...`
3. If it shows `CLIENT_URL: not set`, the variable wasn't saved

### Common Issues

| Issue | Solution |
|-------|----------|
| `CLIENT_URL: not set` | Add variable in Render dashboard, not just local .env |
| Render didn't redeploy | Force redeploy: Click "Deploy" button in dashboard |
| Still getting CORS error | Clear browser cache (Ctrl+Shift+Delete) and try again |
| 404 health check | Verify service URL is correct |

### Manual Testing

Test CORS headers with curl:

```bash
curl -i -X OPTIONS https://symptoms-checker-fwel.onrender.com/api/screening/session \
  -H "Origin: https://effortless-platypus-35bcaa.netlify.app" \
  -H "Access-Control-Request-Method: POST"
```

Should return:
- `200 OK`
- `Access-Control-Allow-Origin: https://effortless-platypus-35bcaa.netlify.app`
- `Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS`

## Summary

1. **Add `CLIENT_URL` env var to Render dashboard** with your Netlify URL
2. **Render auto-redeploys** (1-2 minutes)
3. **Test** frontend at Netlify URL
4. Should work! ✓

If you need help, check the Render logs for the startup configuration output.
