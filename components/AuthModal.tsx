'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, Loader2, Lock, Mail, User, X } from 'lucide-react';
import {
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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [submitting, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setWaking(false);
    setSubmitting(true);

    try {
      const result =
        mode === 'signup'
          ? await signUpWithEmail(
              { name, email, password },
              { onWaking: () => setWaking(true) }
            )
          : await signInWithEmail(
              { email, password },
              { onWaking: () => setWaking(true) }
            );

      if (result.error || !result.user) {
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
            onClick={() => !submitting && onClose()}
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
                  {mode === 'signin' ? 'Sign in to StickerUI' : 'Create an account'}
                </h2>
                <p className="mt-1 text-xs text-[#64748B] dark:text-neutral-400">
                  {reason ||
                    'Publish shareable sticker kits and save interactive Studio canvases.'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                aria-label="Close sign in dialog"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-neutral-800 text-[#475569] dark:text-neutral-400 hover:bg-[#F1F5F9] dark:hover:bg-[#222222] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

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
                    onChange={(e) => setEmail(e.target.value)}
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
                    Minimum 8 characters. Instant access with no email codes required.
                  </p>
                )}
              </div>

              {waking && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-xl border border-[#BFDBFE] dark:border-[#3B82F6]/30 bg-[#EFF6FF] dark:bg-[#3B82F6]/10 px-3.5 py-2.5 text-xs text-[#1D4ED8] dark:text-[#93C5FD]"
                >
                  <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" aria-hidden="true" />
                  <span>Waking backend... retrying automatically.</span>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-[#FECACA] dark:border-red-900/50 bg-[#FEF2F2] dark:bg-red-950/35 px-3.5 py-2.5 text-xs text-[#B91C1C] dark:text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#1D4ED8] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 active:scale-[0.98] disabled:opacity-60 transition-all cursor-pointer"
              >
                {submitting && (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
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
                Browsing, customizing, and copying sticker code never requires an account.
              </p>
            </form>
          </motion.div>
        </div>
  );
}
