import { useState, type FormEvent } from 'react';
import { useAccount } from './Account';
import { supabase } from '../../lib/supabase';
import { useToast } from '../../components/Toast';
import { authError } from './authErrors';
import styles from './Auth.module.scss';
export function Profile(){const account=useAccount();const toast=useToast();const [name,setName]=useState(account.name);const [message,setMessage]=useState('');const [busy,setBusy]=useState(false);
async function save(e:FormEvent){e.preventDefault();if(!name.trim()||name.trim().length>32){setMessage('Introdu un nume de 1–32 de caractere.');return;}setBusy(true);try{const {error}=await supabase.auth.updateUser({data:{username:name.trim()}});if(error)throw error;account.refreshName(name.trim());setMessage('');toast('success','Profilul a fost actualizat cu succes!');}catch(e){setMessage(authError(e));toast('error',authError(e));}finally{setBusy(false);}}
return <main className="page"><section className={styles.card}><h1>Profilul meu</h1><p>{account.email}</p><form onSubmit={save}><label>Nume<input required maxLength={32} value={name} onChange={e=>setName(e.target.value)}/></label><button className="btn primary" disabled={busy}>Salvează</button></form><button className={styles.google} disabled={busy} onClick={async()=>{setBusy(true);const {error}=await supabase.auth.signOut();if(error){setMessage(authError(error));toast('error',authError(error));setBusy(false);}else {toast('success','Te-ai deconectat cu succes!');location.hash='/home';}}}>Deconectare</button><p role="status">{message}</p></section></main>}
