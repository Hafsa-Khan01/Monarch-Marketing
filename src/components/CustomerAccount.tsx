'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { getSupabase } from '@/lib/supabase';

export default function CustomerAccount() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [mode, setMode] = useState<'signup' | 'signin'>('signup');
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

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase = getSupabase();
    if (!supabase) {
      setMessage('Account service needs the Supabase project settings and database setup before it can be used.');
      return;
    }
    const result = mode === 'signup'
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });
    if (result.error) { setMessage(result.error.message); return; }
    setUserEmail(result.data.session ? (result.data.user?.email ?? null) : null);
    setMessage(mode === 'signup' ? 'Account created. Check your email to confirm before signing in.' : 'You are signed in.');
  }

  async function signOut() {
    const supabase = getSupabase();
    if (supabase) await supabase.auth.signOut();
    setUserEmail(null);
    setMessage('You have signed out.');
  }

  return (
    <section className="card" style={{ padding: 22, marginTop: 20 }}>
      <div className="eyebrow">CUSTOMER ACCOUNT</div>
      <h3 className="serif" style={{ fontSize: 25, color: 'var(--navy)', margin: '8px 0 14px' }}>Your Monarch account</h3>
      {userEmail ? (
        <div>
          <p className="muted" style={{ fontSize: 12 }}>Signed in as <strong>{userEmail}</strong>.</p>
          <button className="btn btn-outline" onClick={signOut}>Sign out</button>
        </div>
      ) : (
        <form onSubmit={submit} style={{ display: 'grid', gap: 10 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-outline" aria-pressed={mode === 'signup'} onClick={() => setMode('signup')}>Create account</button>
            <button type="button" className="btn btn-outline" aria-pressed={mode === 'signin'} onClick={() => setMode('signin')}>Sign in</button>
          </div>
          <input className="field" type="email" required autoComplete="email" placeholder="Email address" value={email} onChange={(event) => setEmail(event.target.value)} />
          <input className="field" type="password" required minLength={8} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} placeholder="Password (at least 8 characters)" value={password} onChange={(event) => setPassword(event.target.value)} />
          <button className="btn btn-primary" type="submit" disabled={!ready}>{mode === 'signup' ? 'Create customer account' : 'Sign in securely'}</button>
        </form>
      )}
      {message && <p role="status" className="muted" style={{ fontSize: 11, marginTop: 10 }}>{message}</p>}
      {!getSupabase() && <p className="muted" style={{ fontSize: 10, lineHeight: 1.6 }}>Account sign-in activates after the Supabase project and public environment settings are configured.</p>}
    </section>
  );
}
