export default function handler(_req: any, res: any) {
  const clientId = process.env.DISCORD_CLIENT_ID || null;
  res.status(200).json({
    configured: Boolean(clientId && process.env.DISCORD_CLIENT_SECRET),
    clientId,
  });
}
