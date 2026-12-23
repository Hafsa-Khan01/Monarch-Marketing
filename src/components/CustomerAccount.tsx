'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { getSupabase } from '@/lib/supabase';

export default function CustomerAccount() {
  const [open, setOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [mode, setMode] = useState<'signup' | 'signin'>('signin');
  const [message, setMessage] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) { setReady(true); return; }
    supabase.auth.getSession().then(({ data }) => {
      setUserEmail(data.session?.user.email ?? null);
      setReady(true);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user.email ?? null);
      window.dispatchEvent(new Event('monarch-auth-changed'));
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getSupabase();
    if (!supabase) {
      setMessage('Account access will be available once Monarch completes the account service setup.');
      return;
    }
    const result = mode === 'signup'
      ? await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName.trim() } } })
      : await supabase.auth.signInWithPassword({ email, password });
    if (result.error) { setMessage(result.error.message); return; }
    setUserEmail(result.data.session ? (result.data.user?.email ?? null) : null);
    setMessage(mode === 'signup' ? 'Account created. Check your email to confirm your address.' : 'You are signed in.');
  }

  async function signOut() {
    const supabase = getSupabase();
    if (supabase) await supabase.auth.signOut();
    setUserEmail(null);
    setMessage('You have signed out.');
  }

  return (
    <>
      <button
        type="button"
        className="account-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => { setOpen(true); setMessage(''); }}
      >
        <span aria-hidden="true">♙</span> {userEmail ? 'My account' : 'Account'}
      </button>
      {open && (
        <div className="account-drawer-layer">
          <button className="account-drawer-backdrop" type="button" aria-label="Close account panel" onClick={() => setOpen(false)} />
          <aside className="account-drawer" role="dialog" aria-modal="true" aria-labelledby="account-drawer-title">
            <div className="account-drawer-heading">
              <div>
                <div className="eyebrow">CUSTOMER ACCOUNT</div>
                <h2 id="account-drawer-title" className="serif">Your Monarch account</h2>
              </div>
              <button type="button" className="account-close" aria-label="Close account panel" onClick={() => setOpen(false)}>×</button>
            </div>
            {userEmail ? (
              <div className="account-signed-in">
                <p className="muted">You are signed in as</p>
                <strong>{userEmail}</strong>
                <button className="btn btn-outline" type="button" onClick={signOut}>Sign out</button>
              </div>
            ) : (
              <>
                <div className="account-mode-switch" role="group" aria-label="Account action">
                  <button type="button" className={mode === 'signup' ? 'active' : ''} aria-pressed={mode === 'signup'} onClick={() => { setMode('signup'); setMessage(''); }}>Create account</button>
                  <button type="button" className={mode === 'signin' ? 'active' : ''} aria-pressed={mode === 'signin'} onClick={() => { setMode('signin'); setMessage(''); }}>Sign in</button>
                </div>
                <form onSubmit={submit} className="account-form">
                  {mode === 'signup' && <><label htmlFor="monarch-account-name">Full name</label><input id="monarch-account-name" className="field" type="text" required maxLength={100} autoComplete="name" placeholder="Your full name" value={fullName} onChange={(event) => setFullName(event.target.value)} /></>}
                  <label htmlFor="monarch-account-email">Email address</label>
                  <input id="monarch-account-email" className="field" type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
                  <label htmlFor="monarch-account-password">Password</label>
                  <input id="monarch-account-password" className="field" type="password" required minLength={8} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} placeholder="At least 8 characters" value={password} onChange={(event) => setPassword(event.target.value)} />
                  <button className="btn btn-primary" type="submit" disabled={!ready}>{mode === 'signup' ? 'Create customer account' : 'Sign in securely'}</button>
                </form>
                {!getSupabase() && <p className="account-note">Account sign-in activates after the Supabase project and public environment settings are configured.</p>}
              </>
            )}
            {message && <p role="status" className="account-message">{message}</p>}
          </aside>
        </div>
      )}
    </>
  );
}
