import http from 'node:http';
import { URL } from 'node:url';
import 'dotenv/config';
import { google } from 'googleapis';

const CLIENT_ID = process.env.YOUTUBE_CLIENT_ID;
const CLIENT_SECRET = process.env.YOUTUBE_CLIENT_SECRET;
const PORT = 53682;
const REDIRECT_URI = `http://127.0.0.1:${PORT}/oauth2callback`;

if (!CLIENT_ID || !CLIENT_SECRET) {
  console.error(
    'Missing YOUTUBE_CLIENT_ID or YOUTUBE_CLIENT_SECRET.\n' +
      'Copy .env.example to .env and fill those two values from Google Cloud Console first.',
  );
  process.exit(1);
}

const oauth2Client = new google.auth.OAuth2(CLIENT_ID, CLIENT_SECRET, REDIRECT_URI);

const authUrl = oauth2Client.generateAuthUrl({
  access_type: 'offline',
  prompt: 'consent',
  scope: [
    'https://www.googleapis.com/auth/youtube.upload',
    'https://www.googleapis.com/auth/youtube.readonly',
  ],
});

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
    if (reqUrl.pathname !== '/oauth2callback') {
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    const code = reqUrl.searchParams.get('code');
    if (!code) {
      res.writeHead(400);
      res.end('Missing authorization code.');
      return;
    }

    const { tokens } = await oauth2Client.getToken(code);
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(
      '<h2>Authorization complete!</h2><p>You can close this tab and copy the refresh token from your terminal.</p>',
    );

    if (!tokens.refresh_token) {
      console.error('\nNo refresh_token returned. Try removing app access in Google Account and re-running.');
    } else {
      console.log('\n============================================================');
      console.log('Add this to your .env AND GitHub Actions secret:');
      console.log(`YOUTUBE_REFRESH_TOKEN=${tokens.refresh_token}`);
      console.log('============================================================\n');
    }
  } catch (err) {
    console.error('OAuth callback error:', err);
    res.writeHead(500);
    res.end('OAuth exchange failed. Check terminal.');
  } finally {
    server.close();
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log('\n1. Make sure this redirect URI is added to your OAuth client in Google Cloud Console:');
  console.log(`   ${REDIRECT_URI}`);
  console.log('\n2. Open this URL in your browser and authorize your YouTube channel:\n');
  console.log(authUrl);
  console.log('\nWaiting for callback...\n');
});
