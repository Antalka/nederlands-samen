export function authError(error:unknown):string {
 const e=error as {code?:string;status?:number;message?:string}|null;
 switch(e?.code){
 case 'invalid_credentials':return 'Adresa de e-mail sau parola este incorectă.';
 case 'email_not_confirmed':return 'Confirmă adresa de e-mail înainte de conectare.';
 case 'user_already_exists':case 'email_exists':return 'Există deja un cont cu această adresă de e-mail.';
 case 'weak_password':return 'Parola nu îndeplinește cerințele de securitate.';
 case 'same_password':return 'Alege o parolă diferită de cea veche.';
 case 'email_address_invalid':case 'validation_failed':return 'Verifică datele introduse.';
 case 'over_email_send_rate_limit':case 'over_request_rate_limit':return 'Prea multe încercări. Încearcă din nou mai târziu.';
 case 'provider_disabled':return 'Conectarea cu Google nu este încă disponibilă.';
 }
 if(e?.status===429)return 'Prea multe încercări. Încearcă din nou mai târziu.';
 if(error instanceof TypeError || e?.status===0 || e?.code==='unexpected_failure' && !navigator.onLine)return 'Verifică conexiunea la internet și încearcă din nou.';
 return 'A apărut o eroare. Încearcă din nou.';
}
