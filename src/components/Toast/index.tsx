import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import styles from './Toast.module.scss';
type Kind = 'success'|'error'|'warning'|'info';
type Item = {id:number; kind:Kind; message:string};
let sequence=0;
const Context=createContext<(kind:Kind,message:string)=>void>(()=>{});
export const useToast=()=>useContext(Context);
function Toast({item,close}:{item:Item;close:()=>void}) {
 useEffect(()=>{const timer=window.setTimeout(close,item.kind==='error'?10000:6500);return ()=>clearTimeout(timer);},[close,item.kind]);
 return <div className={`${styles.toast} ${styles[item.kind]}`} role={item.kind==='error'?'alert':'status'}><span aria-hidden="true">{({success:'✓',error:'!',warning:'⚠',info:'ℹ'})[item.kind]}</span><span>{item.message}</span><button aria-label="Închide notificarea" onClick={close}>×</button></div>;
}
function Entry({item,remove}:{item:Item;remove:(id:number)=>void}){const close=useCallback(()=>remove(item.id),[remove,item.id]);return <Toast item={item} close={close}/>;}
export function ToastProvider({children}:{children:ReactNode}){
 const [items,setItems]=useState<Item[]>([]);
 const notify=useCallback((kind:Kind,message:string)=>{const id=++sequence;setItems(old=>[...old.slice(-3),{id,kind,message}]);},[]);
 const remove=useCallback((id:number)=>setItems(old=>old.filter(i=>i.id!==id)),[]);
 return <Context.Provider value={notify}>{children}<div className={styles.stack}>{items.map(item=><Entry key={item.id} item={item} remove={remove}/>)}</div></Context.Provider>;
}
