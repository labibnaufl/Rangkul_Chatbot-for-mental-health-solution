"use client";

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.9-.1-1.5-.3-2.3H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l-.1.1 3.5 2.7.2.1c2.2-2 3.6-5 3.6-8.7z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.8-2.9c-1 .7-2.4 1.2-4.1 1.2-3.1 0-5.8-2.1-6.8-5l-.1.1-3.6 2.8v.1C3.5 21.4 7.4 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4l-.1-.1-3.5-2.7-.1.1C.5 8.9 0 10.4 0 12s.5 3.1 1.4 4.5l3.8-2.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.6c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.4 0 3.5 2.6 1.4 6.9l3.8 2.9c1-2.9 3.7-5.2 6.8-5.2z"
      />
    </svg>
  );
}

export function GoogleButton({ lanjut = "/dashboard", label = "Lanjutkan dengan Google" }: {
  lanjut?: string;
  label?: string;
}) {
  const href = `/api/auth/google?lanjut=${encodeURIComponent(lanjut)}`;
  return (
    <a
      href={href}
      className="neu-raised-sm flex w-full items-center justify-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-semibold text-ink transition-transform hover:-translate-y-px active:neu-pressed"
    >
      <GoogleG />
      {label}
    </a>
  );
}

export function OAuthDivider() {
  return (
    <div className="my-4 flex items-center gap-3 text-xs font-medium text-ink-soft" aria-hidden="true">
      <span className="h-px flex-1 bg-ink-soft/20" />
      atau
      <span className="h-px flex-1 bg-ink-soft/20" />
    </div>
  );
}
