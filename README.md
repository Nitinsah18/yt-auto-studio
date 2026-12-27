# yt-auto-studio

Fully automated **Tech, AI & Science** YouTube channel powered by:
- **Gemini API (`gemini-helium`)** — topic ideation, structured visual scripts, SEO titles/descriptions/tags, and thumbnail copy
- **Gemini 3.8 TTS (`gemini-3.8-flash-tts`)** — expressive per-scene voiceover narration synced frame-accurately to every scene
- **Remotion** — code-based 30fps motion graphics (9 animated templates: `hook`, `stat`, `bar_chart`, `timeline`, `process`, `compare`, `code`, `concept`, `outro`), kinetic captions, and custom 1280×720 thumbnails
- **Pure-Node Procedural Audio** — subtle ambient background synth bed & transition whoosh SFX (100% royalty-free)
- **YouTube Data API v3** — automatic **Public** upload for both **Shorts (9:16)** and **Long-form (16:9)** + custom thumbnail upload
- **GitHub Actions** — free cloud runner schedule (**1 Short daily + 1 Long-form weekly**) that runs even when your PC is off

---

## Schedule

| Workflow | Schedule | Format |
| --- | --- | --- |
| `.github/workflows/daily-short.yml` | Daily at 13:30 UTC (19:00 IST) | 9:16 Short (1080×1920, ~45–55s) |
| `.github/workflows/weekly-long.yml` | Sundays at 14:00 UTC (19:30 IST) | 16:9 Long-form (1920×1080, ~3.5–4.5m) |

Both workflows also support **manual runs** from the **Actions** tab with optional `topic`, `dry_run`, and `skip_upload` inputs.

---

## One-Time Setup (Secrets — Never Commit Keys!)

### 1. Get your Gemini API Key
1. Open [Google AI Studio](https://aistudio.google.com/apikey) and create an API key.
2. Save it for Step 4 (`GEMINI_API_KEY`).

### 2. Enable YouTube Data API v3 & Create OAuth Credentials
1. Go to [Google Cloud Console](https://console.cloud.google.com/) and create/select a project.
2. Go to **APIs & Services → Library**, search for **YouTube Data API v3**, and click **Enable**.
3. Go to **APIs & Services → OAuth consent screen**:
   - Configure **External**, fill required app name/email fields.
   - Add scopes: `youtube.upload` and `youtube.readonly`.
   - Under **Test users**, add the Google account that owns your YouTube channel.
   - *(Tip: publish the consent screen to "In production" once tested so refresh tokens don't expire every 7 days!)*
4. Go to **APIs & Services → Credentials → Create Credentials → OAuth client ID**:
   - Application type: **Desktop app** (or Web application with redirect URI `http://127.0.0.1:53682/oauth2callback`).
   - Copy the **Client ID** and **Client Secret**.

### 3. Generate Your `YOUTUBE_REFRESH_TOKEN` (One-Time Locally)
```powershell
copy .env.example .env
# Fill in YOUTUBE_CLIENT_ID and YOUTUBE_CLIENT_SECRET inside .env
npm install
npm run token
```
Open the printed URL in your browser, approve your YouTube channel, and copy the printed `YOUTUBE_REFRESH_TOKEN`.

### 4. Add Secrets to GitHub Actions
In your GitHub repo go to **Settings → Secrets and variables → Actions → New repository secret**:

| Secret Name | Value |
| --- | --- |
| `GEMINI_API_KEY` | Your Gemini API key |
| `YOUTUBE_CLIENT_ID` | OAuth Client ID |
| `YOUTUBE_CLIENT_SECRET` | OAuth Client Secret |
| `YOUTUBE_REFRESH_TOKEN` | Refresh token from `npm run token` |

Optional **Repository Variables** (**Variables** tab, not Secrets):
- `CHANNEL_NAME` (default: `SIGNAL LAB`)
- `GEMINI_TTS_VOICE` (default: `Charon`; try `Kore`, `Puck`, `Aoede`, `Fenrir`, etc.)
- `YOUTUBE_PRIVACY_STATUS` (default: `public`)

---

## Testing Before Going Live

1. **GitHub Actions dry-run (no API keys needed):**
   - Go to **Actions → Daily YouTube Short → Run workflow**
   - Check **`dry_run = true`** and **`skip_upload = true`**
   - Download the rendered `short-1` artifact to preview the motion graphics MP4 & PNG thumbnail!
2. **Real Gemini render without uploading:**
   - Run workflow with **`dry_run = false`** and **`skip_upload = true`**
   - Inspect voiceover, captions, and pacing.
3. **Go live:**
   - Run manually with both unchecked (or wait for the cron schedule). Every uploaded video is recorded in `data/history.json` so topics never repeat.

---

## Customization

- **Queue your own topics:** Edit `data/topic-queue.json`. When empty or exhausted, Gemini automatically invents fresh Tech/AI/Science topics while avoiding everything in `data/history.json`.
- **Preview motion graphics locally:**
  ```powershell
  npm run studio
  ```
- **Local dry-run:**
  ```powershell
  npm run dry-run:short
  ```
- **Important YouTube API note:** Unaudited Google Cloud OAuth apps may temporarily lock uploaded videos or require **phone verification** in YouTube Studio to upload custom thumbnails on long-form videos.
