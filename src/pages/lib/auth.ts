export type Flow = 'login' | 'register';

export interface DiscordUser {
  id: string;
  username: string;
  globalName: string | null;
  avatar: string | null;
}

export interface AuthConfig {
  configured: boolean;
  clientId: string | null;
}

const USER_KEY = 'silentx:user';
const NONCE_KEY = 'silentx:nonce';
const SINCE_KEY = 'silentx:since';

export function getUser(): DiscordUser | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as DiscordUser) : null;
  } catch {
    return null;
  }
}

export function setUser(user: DiscordUser) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  if (!localStorage.getItem(SINCE_KEY)) {
    localStorage.setItem(SINCE_KEY, new Date().toISOString());
  }
}

export function getSince(): string | null {
  return localStorage.getItem(SINCE_KEY);
}

export function clearUser() {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(SINCE_KEY);
}

export async function getConfig(): Promise<AuthConfig> {
  try {
    const res = await fetch('/api/config');
    if (!res.ok) return { configured: false, clientId: null };
    return (await res.json()) as AuthConfig;
  } catch {
    return { configured: false, clientId: null };
  }
}

export function startOAuth(clientId: string, flow: Flow) {
  const nonce = crypto.randomUUID();
  sessionStorage.setItem(NONCE_KEY, nonce);
  const redirectUri = `${window.location.origin}/auth/callback`;
  const state = btoa(JSON.stringify({ nonce, flow }));
  const params = new URLSearchParams({
    client_id: clientId,
    response_type: 'code',
    redirect_uri: redirectUri,
    scope: 'identify',
    state,
    prompt: flow === 'register' ? 'consent' : 'none',
  });
  window.location.href = `https://discord.com/oauth2/authorize?${params.toString()}`;
}

export function consumeState(state: string | null): Flow | null {
  if (!state) return null;
  try {
    const parsed = JSON.parse(atob(state)) as { nonce?: string; flow?: string };
    const expected = sessionStorage.getItem(NONCE_KEY);
    sessionStorage.removeItem(NONCE_KEY);
    if (!expected || parsed.nonce !== expected) return null;
    return parsed.flow === 'register' ? 'register' : 'login';
  } catch {
    return null;
  }
}
