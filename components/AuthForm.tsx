'use client';
import {useState,Suspense} from 'react'; import {useRouter,useSearchParams} from 'next/navigation'; import Link from 'next/link';
function Form({mode}:{mode:'login'|'register'}){
 const router=useRouter(); const params=useSearchParams();
 const [f,setF]=useState({name:'',email:'',password:''}); const [error,setError]=useState(''); const [busy,setBusy]=useState(false);
 const submit=async(e:any)=>{e.preventDefault();setBusy(true);setError('');
  const r=await fetch(`/api/auth/${mode}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(mode==='login'?{email:f.email,password:f.password}:f)});
  const d=await r.json(); setBusy(false);
  if(!r.ok){setError(d.error||'Something went wrong');return;}
  router.push(params.get('next')||(d.user.role==='admin'?'/admin':'/dashboard')); router.refresh();
 };
 return(<div className="max-w-md mx-auto px-5 py-20">
  <p className="eyebrow text-center">LUXORA Private</p>
  <h1 className="font-serif text-4xl text-center mt-3">{mode==='login'?'Welcome back':'Create your account'}</h1>
  <form onSubmit={submit} className="bg-[#171717] border border-[#262626] p-8 mt-10 space-y-4">
   {mode==='register'&&<input required className="input" placeholder="Full name" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/>}
   <input required type="email" className="input" placeholder="Email" value={f.email} onChange={e=>setF({...f,email:e.target.value})}/>
   <input required type="password" className="input" placeholder={mode==='register'?'Password (min. 8 characters)':'Password'} value={f.password} onChange={e=>setF({...f,password:e.target.value})}/>
   {error&&<p className="text-red-300 text-sm border border-red-900 bg-red-950/40 p-3">{error}</p>}
   <button disabled={busy} className="btn-gold w-full justify-center">{busy?'Please wait…':mode==='login'?'Sign in':'Create account'}</button>
   <p className="text-sm text-[#A1A1AA] text-center">{mode==='login'?<>New to LUXORA? <Link href="/register" className="text-[#D6AD55]">Create an account</Link></>:<>Already a client? <Link href="/login" className="text-[#D6AD55]">Sign in</Link></>}</p>
  </form>
  {mode==='login'&&<div className="border border-[#262626] bg-[#111] p-5 mt-5 text-sm text-[#A1A1AA]"><p className="eyebrow mb-2">Demo accounts</p><p>Admin — admin@luxora.com / Admin@123</p><p>Customer — customer@luxora.com / Customer@123</p></div>}
 </div>);
}
export default function AuthForm({mode}:{mode:'login'|'register'}){return <Suspense><Form mode={mode}/></Suspense>;}
