export type Field='name'|'email'|'password'|'confirm';
export type Errors=Partial<Record<Field,string>>;
export function validate(mode:'login'|'register'|'forgot'|'recovery',name:string,email:string,password:string,confirm:string):Errors{
 const errors:Errors={};
 if(mode==='register'){if(!name.trim())errors.name='Introdu numele tău.';else if(name.trim().length>32)errors.name='Numele poate avea maximum 32 de caractere.';}
 if(mode!=='recovery'){if(!email.trim())errors.email='Introdu adresa de e-mail.';else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))errors.email='Introdu o adresă de e-mail validă.';}
 if(mode!=='forgot'&&!password)errors.password='Introdu parola.';
 if(mode==='register'||mode==='recovery'){if(password&&password.length<8)errors.password='Parola trebuie să conțină cel puțin 8 caractere.';if(!confirm||confirm!==password)errors.confirm='Parolele nu coincid.';}
 return errors;
}
