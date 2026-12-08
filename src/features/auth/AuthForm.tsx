import { useState, useRef, type FormEvent } from 'react';
import { supabase } from '../../lib/supabase';
import { useToast } from '../../components/Toast';
import { authError } from './authErrors';
import { validate, type Errors, type Field } from './authValidation';
import styles from './Auth.module.scss';
export function AuthForm({
  recovery,
  onRecovered,
  initialError,
}: {
  recovery: boolean;
  onRecovered: () => void;
  initialError: string;
}) {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState(''),
    [password, setPassword] = useState(''),
    [name, setName] = useState(''),
    [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false),
    [show, setShow] = useState(false),
    [errors, setErrors] = useState<Errors>({}),
    [error, setError] = useState(initialError ? 'Nu am putut restabili sesiunea.' : '');
  const lock = useRef(false);
  const toast = useToast();
  const redirectTo = location.origin + import.meta.env.BASE_URL;
  const clear = () => {
    setEmail('');
    setPassword('');
    setName('');
    setConfirm('');
    setErrors({});
    setError('');
    setShow(false);
  };
  const change = (next: typeof mode) => {
    clear();
    setMode(next);
  };
  async function run(action: () => Promise<void>) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (e) {
      const message = authError(e);
      setError(message);
      toast('error', message);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (lock.current) return;
    const found = validate(recovery ? 'recovery' : mode, name, email, password, confirm);
    setErrors(found);
    setError('');
    if (Object.keys(found).length) {
      toast('warning', 'Verifică datele introduse.');
      return;
    }
    void run(async () => {
      if (recovery) {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        clear();
        toast('success', 'Parola a fost schimbată cu succes!');
        onRecovered();
        return;
      }
      if (mode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo });
        if (error) throw error;
        change('login');
        toast('info', 'Dacă există un cont cu această adresă, vei primi un e-mail.');
        return;
      }
      if (mode === 'register') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { username: name.trim() }, emailRedirectTo: redirectTo },
        });
        if (error) throw error;
        change('login');
        toast(
          data.session ? 'success' : 'info',
          data.session
            ? 'Contul tău a fost creat cu succes!'
            : 'Cererea a fost trimisă. Verifică e-mailul pentru confirmare sau conectare.',
        );
        return;
      }
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) throw error;
      clear();
      toast('success', 'Te-ai conectat cu succes!');
    });
  }
  function field(
    key: Field,
    label: string,
    value: string,
    set: (v: string) => void,
    type: string,
    autoComplete: string,
  ) {
    return (
      <label>
        {label}
        <input
          type={type}
          value={value}
          disabled={busy}
          autoComplete={autoComplete}
          aria-invalid={!!errors[key]}
          aria-describedby={errors[key] ? `auth-${key}-error` : undefined}
          onChange={(e) => {
            set(e.target.value);
            setErrors((old) => ({ ...old, [key]: undefined }));
          }}
        />
        {errors[key] && (
          <span className={styles.fieldError} id={`auth-${key}-error`}>
            {errors[key]}
          </span>
        )}
      </label>
    );
  }
  return (
    <main className={styles.screen}>
      <section className={styles.card}>
        <div className="brand-icon">
          NS<span>✦</span>
        </div>
        <span className="eyebrow">NEDERLANDS SAMEN</span>
        <h1>
          {recovery
            ? 'Parolă nouă'
            : mode === 'register'
              ? 'Creează un cont'
              : mode === 'forgot'
                ? 'Recuperează parola'
                : 'Bine ai revenit!'}
        </h1>
        <p>Învață Olandeza împreună cu noi.</p>
        <form noValidate onSubmit={submit}>
          {!recovery &&
            mode === 'register' &&
            field('name', 'Nume', name, setName, 'text', 'nickname')}
          {!recovery && field('email', 'E-mail', email, setEmail, 'email', 'email')}
          {(recovery || mode !== 'forgot') && (
            <>
              {field(
                'password',
                'Parolă',
                password,
                setPassword,
                show ? 'text' : 'password',
                recovery || mode === 'register' ? 'new-password' : 'current-password',
              )}
              {(recovery || mode === 'register') &&
                field(
                  'confirm',
                  'Confirmă parola',
                  confirm,
                  setConfirm,
                  show ? 'text' : 'password',
                  'new-password',
                )}
              <button
                type="button"
                className={styles.toggle}
                disabled={busy}
                onClick={() => setShow((v) => !v)}
              >
                {show ? 'Ascunde parola' : 'Arată parola'}
              </button>
            </>
          )}
          {error && (
            <p role="alert" className={styles.error}>
              {error}
            </p>
          )}
          <button className="btn primary" disabled={busy}>
            {busy
              ? 'Se procesează...'
              : recovery
                ? 'Salvează parola'
                : mode === 'register'
                  ? 'Înregistrare'
                  : mode === 'forgot'
                    ? 'Trimite e-mail'
                    : 'Conectare'}
          </button>
        </form>
        {!recovery && (
          <>
            <button
              className={styles.google}
              disabled={busy}
              onClick={() =>
                void run(async () => {
                  const { error } = await supabase.auth.signInWithOAuth({
                    provider: 'google',
                    options: { redirectTo },
                  });
                  if (error) throw error;
                })
              }
            >
              G · Continuă cu Google
            </button>
            <div className={styles.links}>
              <button
                disabled={busy}
                onClick={() => change(mode === 'register' ? 'login' : 'register')}
              >
                {mode === 'register' ? 'Ai deja cont? Conectare' : 'Creează un cont'}
              </button>
              <button
                disabled={busy}
                onClick={() => change(mode === 'forgot' ? 'login' : 'forgot')}
              >
                {mode === 'forgot' ? 'Înapoi la conectare' : 'Ai uitat parola?'}
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
