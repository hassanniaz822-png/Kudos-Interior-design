'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock } from 'lucide-react';
import { KudosLogo } from '@/components/shared/KudosLogo';

interface AdminLoginFormProps {
  initialNeedsSetup: boolean;
  initialConfigError?: string | null;
}

export function AdminLoginForm({
  initialNeedsSetup,
  initialConfigError = null,
}: AdminLoginFormProps) {
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next');

  const [isSetupMode, setIsSetupMode] = useState(initialNeedsSetup);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(
    initialConfigError
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const safeRedirectTarget =
    nextPath && nextPath.startsWith('/admin') && !nextPath.startsWith('//')
      ? nextPath
      : '/admin';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const endpoint = isSetupMode ? '/api/auth/setup' : '/api/auth/login';
      const payload = isSetupMode
        ? { name, email, password }
        : { email, password };

      const response = await fetch(endpoint, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        authenticated?: boolean;
      };

      if (!response.ok || !data.authenticated) {
        setErrorMessage(
          data.error ??
            (isSetupMode
              ? 'Unable to complete initial setup.'
              : 'Invalid email or password.')
        );
        if (response.status === 403 && isSetupMode) {
          setIsSetupMode(false);
        }
        return;
      }

      // Full navigation ensures browser sends the newly set HttpOnly cookie cleanly
      // and avoids stale Next.js App Router client cache redirects back to /admin/login.
      window.location.assign(safeRedirectTarget);
    } catch {
      setErrorMessage('Network error while authenticating. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#23262D] text-white flex flex-col justify-between px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto flex items-center justify-between">
        <KudosLogo size="md" />
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-white/75 hover:text-[#DAA14C] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Public Site</span>
        </Link>
      </div>

      <main className="max-w-md w-full mx-auto my-10 bg-white text-[#202020] border border-[#E8E8E8] shadow-[0_24px_60px_rgba(0,0,0,0.35)] p-7 sm:p-9 space-y-6">
        <div className="space-y-2 border-b border-[#F0F0F0] pb-5">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {isSetupMode ? 'First-Run Studio Setup' : 'Kudos Studio Access'}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-[#202020] tracking-tight">
            {isSetupMode
              ? 'Create Administrator Account'
              : 'Sign in to Admin Console'}
          </h1>
          <p className="text-sm text-[#535353] leading-relaxed">
            {isSetupMode
              ? 'Claim the primary administrator account for this preview instance before configuring environment credentials.'
              : 'Sign in with your administrator credentials to manage showroom content, media, projects, and inquiries.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSetupMode && (
            <div>
              <label
                htmlFor="setup-name"
                className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5"
              >
                Full Name
              </label>
              <input
                id="setup-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="e.g. Studio Manager"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-[#E8E8E8] px-3.5 py-3 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5"
            >
              Email Address
            </label>
            <input
              id="auth-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="name@kudosinteriordesigns.co.uk"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#E8E8E8] px-3.5 py-3 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="auth-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={isSetupMode ? 8 : 6}
                autoComplete={
                  isSetupMode ? 'new-password' : 'current-password'
                }
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                placeholder={
                  isSetupMode
                    ? 'Minimum 8 characters'
                    : 'Enter your password'
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-[#E8E8E8] px-3.5 py-3 pr-11 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#535353] hover:text-[#202020] cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="text-xs font-semibold text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] px-3.5 py-2.5"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#DAA14C] hover:bg-[#E7B161] disabled:opacity-60 text-white px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.11em] transition-colors cursor-pointer"
          >
            <span>
              {isSubmitting
                ? 'Authenticating...'
                : isSetupMode
                  ? 'Create Admin & Sign In'
                  : 'Sign In'}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        <div className="pt-4 border-t border-[#F0F0F0] flex items-center justify-between text-xs text-[#535353]">
          <span>Protected Admin HttpOnly session</span>
          {initialNeedsSetup && (
            <button
              type="button"
              onClick={() => {
                setIsSetupMode((prev) => !prev);
                setErrorMessage(initialConfigError);
              }}
              className="font-semibold text-[#DAA14C] hover:text-[#23262D] cursor-pointer"
            >
              {isSetupMode ? 'Existing account?' : 'First-run setup'}
            </button>
          )}
        </div>
      </main>

      <p className="text-center text-xs text-[#9B9B9B]">
        Kudos Interior Designs · 59 Station Road, North Harrow, HA2 7SR
      </p>
    </div>
  );
}
