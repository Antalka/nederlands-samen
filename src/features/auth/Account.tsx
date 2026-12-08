import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../../lib/supabase';
import { AuthForm } from './AuthForm';
import styles from './Auth.module.scss';
type Account = { id: string; name: string; email: string; refreshName: (name: string) => void };
const Context = createContext<Account | null>(null);
export function useAccount() { const value = useContext(Context); if (!value) throw new Error('Missing account'); return value; }
export function AccountGate({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [recovery, setRecovery] = useState(false);
  const [error, setError] = useState('');
  const [override, setOverride] = useState<{id:string; name:string} | null>(null);
  useEffect(() => {
    let active = true;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, next) => {
      if (!active) return;
      if (event === 'PASSWORD_RECOVERY') setRecovery(true);
      if (event === 'SIGNED_OUT') setRecovery(false);
      setSession(next); setReady(true);
    });
    void supabase.auth.getSession().then(({error}) => { if (active && error) {setError(error.message); setReady(true);} });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);
  if (!ready) return <div className={styles.screen}>Se conectează...</div>;
  if (recovery || !session || session.user.is_anonymous) return <AuthForm recovery={recovery} onRecovered={() => setRecovery(false)} initialError={error} />;
  const user = session.user;
  const name = override?.id === user.id ? override.name : String(user.user_metadata.username || user.user_metadata.full_name || user.email?.split('@')[0] || 'Elev').slice(0,32);
  return <Context.Provider value={{ id:user.id, name, email:user.email || '', refreshName: name => setOverride({id:user.id,name}) }}><div key={user.id}>{children}</div></Context.Provider>;
}
