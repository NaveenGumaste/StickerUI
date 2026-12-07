'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Lock,
  Mail,
  MailCheck,
  Send,
  User,
  X,
} from 'lucide-react';
import { isAmplifyConfigured } from '@/lib/backend';
import {
  sendVerificationEmail,
  signInWithEmail,
  signUpWithEmail,
  type AuthUser,
} from '@/lib/data-service';

interface AuthModalProps {
  open: boolean;
  initialMode?: 'signin' | 'signup';
  reason?: string | null;
  onClose: () => void;
  onSuccess: (user: AuthUser) => void;
}

export function AuthModal({
  open,
  initialMode = 'signin',
  reason,
  onClose,
  onSuccess,
}: AuthModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <AuthModalContent
          key={initialMode}
          initialMode={initialMode}
          reason={reason}
          onClose={onClose}
          onSuccess={onSuccess}
        />
      )}
    </AnimatePresence>
  );
}

function AuthModalContent({
  initialMode,
  reason,
  onClose,
  onSuccess,
}: Omit<AuthModalProps, 'open'> & { initialMode: 'signin' | 'signup' }) {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [waking, setWaking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Email verification states (used when Amplify backend enforces verification)
  const [verificationPendingEmail, setVerificationPendingEmail] = useState<
    string | null
  >(null);
  const [needsVerificationOnSignIn, setNeedsVerificationOnSignIn] =
    useState(false);
  const [resending, setResending] = useState(false);
  const [resendSent, setResendSent] = useState(false);
  const [resendError, setResendError] = useState<string | null>(null);

  const amplifyEnabled = isAmplifyConfigured();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting && !resending) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [submitting, resending, onClose]);

  const resetVerificationAlerts = () => {
    setNeedsVerificationOnSignIn(false);
    setResendSent(false);
    setResendError(null);
  };

  const handleResendVerification = async (targetEmail: string) => {
    if (resending) return;
    setResending(true);
    setResendError(null);
    setResendSent(false);

    try {
      const res = await sendVerificationEmail(
        {
          email: targetEmail,
          callbackURL:
            typeof window !== 'undefined' ? window.location.origin : undefined,
        },
        { onWaking: () => setWaking(true) }
      );
      if (!res.sent) {
        setResendError(
          res.error || 'Could not resend verification email. Please try again.'
        );
        return;
      }
      setResendSent(true);
    } finally {
      setResending(false);
      setWaking(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    resetVerificationAlerts();
    setWaking(false);
    setSubmitting(true);

    try {
      if (mode === 'signup') {
        const result = await signUpWithEmail(
          {
            name,
            email,
            password,
            callbackURL:
              typeof window !== 'undefined' ? window.location.origin : undefined,
          },
          { onWaking: () => setWaking(true) }
        );

        if (result.error) {
          setError(result.error);
          return;
        }

        if (result.requiresEmailVerification) {
          setPassword('');
          setVerificationPendingEmail(
            result.verificationEmail || email.trim().toLowerCase()
          );
          return;
        }

        if (!result.user) {
          setError('Authentication failed. Please try again.');
          return;
        }

        setPassword('');
        onSuccess(result.user);
        return;
      }

      const result = await signInWithEmail(
        { email, password },
        { onWaking: () => setWaking(true) }
      );

      if (result.error || !result.user) {
        if (result.emailNotVerified) {
          setNeedsVerificationOnSignIn(true);
        }
        setError(result.error || 'Authentication failed. Please try again.');
        return;
      }

      setPassword('');
      onSuccess(result.user);
    } finally {
      setSubmitting(false);
      setWaking(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.16 }}
        onClick={() => !submitting && !resending && onClose()}
        className="fixed inset-0 bg-black/55 dark:bg-black/75 backdrop-blur-[2px]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 6 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-[#E4E7EC] dark:border-neutral-800 bg-white dark:bg-[#121212] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E7EC] dark:border-neutral-800 px-6 py-5">
          <div>
            <h2
              id="auth-modal-title"
              className="font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-white"
            >
              {verificationPendingEmail
                ? 'Check your inbox'
                : mode === 'signin'
                  ? 'Sign in to StickerUI'
                  : 'Create an account'}
            </h2>
            <p className="mt-1 text-xs text-[#64748B] dark:text-neutral-400">
              {verificationPendingEmail
                ? 'Confirm your email address to activate your account.'
                : reason ||
                  'Publish shareable sticker kits and save interactive Studio canvases.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting || resending}
            aria-label="Close sign in dialog"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-neutral-800 text-[#475569] dark:text-neutral-400 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {verificationPendingEmail ? (
          <div className="px-6 py-6 space-y-5">
            <div className="flex items-start gap-3.5 rounded-xl border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#161616] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] dark:bg-[#2563EB]/15 text-[#2563EB] dark:text-[#60A5FA]">
                <MailCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 space-y-1.5">
                <p className="text-sm font-medium text-[#0F172A] dark:text-white">
                  Verification link sent
                </p>
                <p className="text-xs leading-relaxed text-[#475569] dark:text-neutral-400">
                  We emailed a confirmation link to{' '}
                  <span className="font-semibold text-[#0F172A] dark:text-neutral-100 break-all">
                    {verificationPendingEmail}
                  </span>
                  . Click the link in your inbox to verify your email, then sign
                  in below.
                </p>
              </div>
            </div>

            {waking && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl border border-[#BFDBFE] dark:border-[#3B82F6]/30 bg-[#EFF6FF] dark:bg-[#3B82F6]/10 px-3.5 py-2.5 text-xs text-[#1D4ED8] dark:text-[#93C5FD]"
              >
                <Loader2
                  className="h-3.5 w-3.5 animate-spin shrink-0"
                  aria-hidden="true"
                />
                <span>Waking backend... retrying automatically.</span>
              </div>
            )}

            {resendSent && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/30 px-3.5 py-2.5 text-xs text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>Verification email resent. Check your inbox or spam folder.</span>
              </div>
            )}

            {resendError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-[#FECACA] dark:border-red-900/50 bg-[#FEF2F2] dark:bg-red-950/35 px-3.5 py-2.5 text-xs text-[#B91C1C] dark:text-red-300"
              >
                <AlertCircle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{resendError}</span>
              </div>
            )}

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setEmail(verificationPendingEmail);
                  setVerificationPendingEmail(null);
                  setMode('signin');
                  setError(null);
                  resetVerificationAlerts();
                }}
                className="flex w-full items-center justify-center rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 active:scale-[0.98] transition-all cursor-pointer"
              >
                Continue to Sign In
              </button>

              <button
                type="button"
                disabled={resending}
                onClick={() =>
                  void handleResendVerification(verificationPendingEmail)
                }
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#181818] px-4 py-2.5 text-xs font-semibold text-[#0F172A] dark:text-neutral-200 hover:bg-[#F8FAFC] dark:hover:bg-[#222222] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {resending ? (
                  <>
                    <Loader2
                      className="h-3.5 w-3.5 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Sending verification email...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Resend verification email</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Mode Switcher */}
            <div className="px-6 pt-5">
              <div
                role="tablist"
                aria-label="Authentication mode"
                className="grid grid-cols-2 gap-1 rounded-xl border border-[#E2E8F0] dark:border-neutral-800 bg-[#F8FAFC] dark:bg-[#0D0D0D] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signin'}
                  onClick={() => {
                    setMode('signin');
                    setError(null);
                    resetVerificationAlerts();
                  }}
                  className={`rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    mode === 'signin'
                      ? 'bg-white dark:bg-[#242424] text-[#0F172A] dark:text-white shadow-2xs'
                      : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signup'}
                  onClick={() => {
                    setMode('signup');
                    setError(null);
                    resetVerificationAlerts();
                  }}
                  className={`rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    mode === 'signup'
                      ? 'bg-white dark:bg-[#242424] text-[#0F172A] dark:text-white shadow-2xs'
                      : 'text-[#64748B] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white'
                  }`}
                >
                  Create Account
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
              {mode === 'signup' && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="auth-name"
                    className="block text-xs font-medium text-[#334155] dark:text-neutral-300"
                  >
                    Display Name
                  </label>
                  <div className="relative">
                    <User
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-neutral-500"
                      aria-hidden="true"
                    />
                    <input
                      id="auth-name"
                      type="text"
                      required
                      autoComplete="name"
                      maxLength={60}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full rounded-xl border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#181818] py-2.5 pl-9 pr-3 text-sm text-[#0F172A] dark:text-neutral-100 placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-medium text-[#334155] dark:text-neutral-300"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-neutral-500"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (needsVerificationOnSignIn) {
                        resetVerificationAlerts();
                      }
                    }}
                    placeholder="you@studio.dev"
                    className="w-full rounded-xl border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#181818] py-2.5 pl-9 pr-3 text-sm text-[#0F172A] dark:text-neutral-100 placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-medium text-[#334155] dark:text-neutral-300"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-neutral-500"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-password"
                    type="password"
                    required
                    minLength={mode === 'signup' ? 8 : 1}
                    autoComplete={
                      mode === 'signup' ? 'new-password' : 'current-password'
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={
                      mode === 'signup' ? 'At least 8 characters' : 'Your password'
                    }
                    className="w-full rounded-xl border border-[#CBD5E1] dark:border-neutral-800 bg-white dark:bg-[#181818] py-2.5 pl-9 pr-3 text-sm text-[#0F172A] dark:text-neutral-100 placeholder:text-[#64748B] dark:placeholder:text-neutral-500 focus:border-[#2563EB] dark:focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                </div>
                {mode === 'signup' && (
                  <p className="text-[11px] text-[#64748B] dark:text-neutral-500">
                    {amplifyEnabled
                      ? 'Minimum 8 characters. We will email you a verification link to activate your account.'
                      : 'Minimum 8 characters. Local preview mode signs you in immediately.'}
                  </p>
                )}
              </div>

              {waking && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-xl border border-[#BFDBFE] dark:border-[#3B82F6]/30 bg-[#EFF6FF] dark:bg-[#3B82F6]/10 px-3.5 py-2.5 text-xs text-[#1D4ED8] dark:text-[#93C5FD]"
                >
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin shrink-0"
                    aria-hidden="true"
                  />
                  <span>Waking backend... retrying automatically.</span>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="space-y-2.5 rounded-xl border border-[#FECACA] dark:border-red-900/50 bg-[#FEF2F2] dark:bg-red-950/35 px-3.5 py-3 text-xs text-[#B91C1C] dark:text-red-300"
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{error}</span>
                  </div>

                  {needsVerificationOnSignIn && email.trim() && (
                    <div className="pt-0.5 pl-5.5 space-y-2">
                      <button
                        type="button"
                        disabled={resending}
                        onClick={() => void handleResendVerification(email)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#FCA5A5] dark:border-red-800/70 bg-white dark:bg-[#1A1212] px-3 py-1.5 text-xs font-semibold text-[#991B1B] dark:text-red-200 hover:bg-[#FEF2F2] dark:hover:bg-red-950/60 disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        {resending ? (
                          <>
                            <Loader2
                              className="h-3.5 w-3.5 animate-spin"
                              aria-hidden="true"
                            />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Resend verification email</span>
                          </>
                        )}
                      </button>

                      {resendSent && (
                        <p
                          role="status"
                          className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>
                            Verification email sent to {email.trim().toLowerCase()}.
                          </span>
                        </p>
                      )}

                      {resendError && (
                        <p className="text-[11px] text-[#991B1B] dark:text-red-300">
                          {resendError}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 active:scale-[0.98] disabled:opacity-60 transition-all cursor-pointer"
              >
                {submitting && (
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                )}
                <span>
                  {submitting
                    ? waking
                      ? 'Waking backend...'
                      : mode === 'signup'
                        ? 'Creating account...'
                        : 'Signing in...'
                    : mode === 'signup'
                      ? 'Create Account'
                      : 'Sign In'}
                </span>
              </button>

              <p className="text-center text-[11px] text-[#64748B] dark:text-neutral-500">
                Browsing, customizing, and copying sticker code never requires an
                account.
              </p>
            </form>
          </>
        )}
      </motion.div>
    </div>
  );
}
