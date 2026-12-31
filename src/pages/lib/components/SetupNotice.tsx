import { AlertTriangle } from 'lucide-react';
import CopyButton from './CopyButton';

const ENV_VARS = [
  { name: 'DISCORD_CLIENT_ID', hint: 'from your Discord application' },
  { name: 'DISCORD_CLIENT_SECRET', hint: 'from your Discord application' },
  { name: 'DISCORD_WEBHOOK_URL', hint: 'receives registration alerts' },
  { name: 'DATABASE_URL', hint: 'optional — dedupes registrations' },
];

export default function SetupNotice() {
  const redirect = `${window.location.origin}/auth/callback`;

  return (
    <div className="mt-6 rounded-2xl border border-amber-400/25 bg-amber-400/5 p-5 text-left">
      <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
        <AlertTriangle className="h-4 w-4 shrink-0" />
        Discord auth isn't configured yet
      </div>
      <ol className="mt-3 list-decimal space-y-3 pl-4 text-xs leading-relaxed text-amber-100/70">
        <li>
          Create an application at{' '}
          <a
            href="https://discord.com/developers/applications"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-amber-200 underline decoration-amber-400/40 underline-offset-2 hover:decoration-amber-300"
          >
            discord.com/developers
          </a>{' '}
          and copy the <b className="text-amber-200">Client ID</b> &{' '}
          <b className="text-amber-200">Client Secret</b>.
        </li>
        <li>
          Under <b className="text-amber-200">OAuth2 → Redirects</b>, add:
          <div className="mt-1.5 flex items-center gap-2">
            <code className="flex-1 truncate rounded-lg border border-amber-400/20 bg-black/30 px-2.5 py-1.5 font-mono text-[10px] text-amber-100">
              {redirect}
            </code>
            <CopyButton text={redirect} small />
          </div>
        </li>
        <li>
          In your host's dashboard (e.g. Vercel → Settings → Environment Variables), add:
          <ul className="mt-1.5 space-y-1">
            {ENV_VARS.map((v) => (
              <li
                key={v.name}
                className="flex flex-wrap items-baseline justify-between gap-x-3 rounded-md border border-amber-400/20 bg-black/30 px-2.5 py-1.5"
              >
                <span className="font-mono text-[10px] font-semibold text-amber-100">{v.name}</span>
                <span className="text-[10px] text-amber-200/50">{v.hint}</span>
              </li>
            ))}
          </ul>
        </li>
        <li>
          Redeploy. Every new registration will ping your webhook with the user's{' '}
          <b className="text-amber-200">Discord ID and username</b>.
        </li>
      </ol>
    </div>
  );
}
