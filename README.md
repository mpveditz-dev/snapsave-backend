# SnapSave Backend

Backend API scaffold for https://snapsaveinsta.lovable.app

## Endpoints

- `GET /` API status
- `GET /health` health check
- `POST /extract` accepts `{ "url": "https://..." }`

The extraction endpoint intentionally requires a permitted media-provider integration.
Only process media the user owns or is otherwise authorized to download.

## Deploy on Render

1. Upload these files to a GitHub repository.
2. In Render, create a new Web Service from that repository.
3. Build command: `npm install`
4. Start command: `npm start`
5. After deployment, copy the `https://...onrender.com` service URL.
6. In Lovable/Supabase set `EXTRACT_API_BASE_URL` to that URL.

The CORS configuration already permits:
https://snapsaveinsta.lovable.app
