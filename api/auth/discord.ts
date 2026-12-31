const DISCORD_API = 'https://discord.com/api/v10';

function avatarUrl(user: any): string {
  if (user.avatar) {
    return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=256`;
  }
  const index = Number((BigInt(user.id) >> 22n) % 6n);
  return `https://cdn.discordapp.com/embed/avatars/${index}.png`;
}

/**
 * Returns true if the user is new (and records them), false if they already
 * existed, or null when no database is configured / reachable.
 */
async function checkAndInsertUser(id: string, username: string): Promise<boolean | null> {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) return null;
  try {
    const pg = await import('pg');
    const client = new pg.default.Client({ connectionString: url });
    await client.connect();
    await client.query(
      'CREATE TABLE IF NOT EXISTS silentx_users (id TEXT PRIMARY KEY, username TEXT, created_at TIMESTAMPTZ DEFAULT now())',
    );
    const existing = await client.query('SELECT id FROM silentx_users WHERE id = $1', [id]);
    const isNew = (existing.rowCount ?? 0) === 0;
    if (isNew) {
      await client.query(
        'INSERT INTO silentx_users (id, username) VALUES ($1, $2) ON CONFLICT (id) DO NOTHING',
        [id, username],
      );
    }
    await client.end();
    return isNew;
  } catch (e) {
    console.error('Database check failed, falling back to flow-based registration', e);
    return null;
  }
}

async function sendWebhook(user: any) {
  const url = process.env.DISCORD_WEBHOOK_URL;
  if (!url) {
    console.warn('DISCORD_WEBHOOK_URL is not set — skipping registration webhook');
    return;
  }

  const fields = [
    { name: 'Discord ID', value: `\`${user.id}\``, inline: true },
    { name: 'Username', value: `\`${user.username}\``, inline: true },
  ];
  if (user.global_name) {
    fields.push({ name: 'Display Name', value: user.global_name, inline: true });
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'Silent X Auth',
      embeds: [
        {
          title: 'New Registration — Silent X',
          description: `**${user.global_name || user.username}** just registered for Silent X.`,
          color: 0x2f6bff,
          thumbnail: { url: avatarUrl(user) },
          fields,
          footer: { text: 'Silent X — Registration Webhook' },
          timestamp: new Date().toISOString(),
        },
      ],
    }),
  });

  if (!res.ok) {
    console.error('Webhook delivery failed', res.status, await res.text());
  }
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const clientId = process.env.DISCORD_CLIENT_ID;
  const clientSecret = process.env.DISCORD_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return res.status(500).json({
      error: 'Discord OAuth is not configured on the server. Set DISCORD_CLIENT_ID and DISCORD_CLIENT_SECRET.',
    });
  }

  const { code, redirectUri, flow } = req.body || {};
  if (!code || !redirectUri) {
    return res.status(400).json({ error: 'Missing authorization code.' });
  }

  try {
    // 1. Exchange the authorization code for an access token
    const tokenRes = await fetch(`${DISCORD_API}/oauth2/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri,
      }),
    });
    const tokenData: any = await tokenRes.json();
    if (!tokenRes.ok) {
      return res.status(400).json({
        error: tokenData.error_description || 'Failed to exchange the authorization code.',
      });
    }

    // 2. Fetch the Discord profile
    const userRes = await fetch(`${DISCORD_API}/users/@me`, {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const user: any = await userRes.json();
    if (!userRes.ok) {
      return res.status(400).json({ error: 'Could not load your Discord profile.' });
    }

    // 3. Decide whether this is a new registration
    const dbResult = await checkAndInsertUser(user.id, user.username);
    const isNew = dbResult === null ? flow !== 'login' : dbResult;

    // 4. Fire the registration webhook with Discord ID + name
    if (isNew) {
      try {
        await sendWebhook(user);
      } catch (e) {
        console.error('Webhook failed', e);
      }
    }

    return res.status(200).json({
      user: {
        id: user.id,
        username: user.username,
        globalName: user.global_name ?? null,
        avatar: avatarUrl(user),
      },
      isNew,
    });
  } catch (e) {
    console.error('Auth error', e);
    return res.status(500).json({ error: 'Unexpected authentication error.' });
  }
}
