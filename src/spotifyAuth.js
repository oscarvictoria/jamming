const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
const redirectUri = import.meta.env.VITE_SPOTIFY_REDIRECT_URI;
const scope = "playlist-modify-public playlist-modify-private";

function generateCodeVerifier() {
  const numbers = new Uint8Array(32);
  crypto.getRandomValues(numbers);

  return numbers.toBase64({
    alphabet: "base64url",
    omitPadding: true,
  });
}

async function generateCodeChallenge(verifier) {
  const encoder = new TextEncoder();
  const data = encoder.encode(verifier);

  const hash = await crypto.subtle.digest("SHA-256", data);
  const bytes = new Uint8Array(hash);

  return bytes.toBase64({
    alphabet: "base64url",
    omitPadding: true,
  });
}

export async function authorizeSpotify() {
  const verifier = generateCodeVerifier();
  const challenge = await generateCodeChallenge(verifier);
  const state = generateCodeVerifier();

  sessionStorage.setItem("code_verifier", verifier);
  sessionStorage.setItem("spotify_state", state);

  const params = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: redirectUri,
    scope: scope,
    code_challenge_method: "S256",
    code_challenge: challenge,
    state: state,
  });

  window.location.href = `https://accounts.spotify.com/authorize?${params.toString()}`;
}

export async function getAccessToken() {
  const params = new URLSearchParams(window.location.search);

  const code = params.get("code");
  const state = params.get("state");

  const verifier = sessionStorage.getItem("code_verifier");
  const savedState = sessionStorage.getItem("spotify_state");

  if (!code || !verifier || !savedState || state !== savedState) {
    throw new Error("Invalid authorization response");
  }

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      client_id: clientId,
      grant_type: "authorization_code",
      code: code,
      redirect_uri: redirectUri,
      code_verifier: verifier,
    }),
  });

  if (!response.ok) {
    throw new Error(`Token exchange failed: ${response.status}`);
  }

  const data = await response.json();

  sessionStorage.removeItem("code_verifier");
  sessionStorage.removeItem("spotify_state");

  window.history.replaceState({}, "", window.location.pathname);

  return data.access_token;
}
