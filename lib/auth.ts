import {SignJWT,jwtVerify} from 'jose';
import {cookies} from 'next/headers';
import {connectDB} from './db'; import {User} from '@/models/User';
const secret=new TextEncoder().encode(process.env.JWT_SECRET||'luxora-dev-secret-change-in-production');
export interface SessionUser{id:string;name:string;email:string;role:'customer'|'admin'}
export async function createSession(user:SessionUser){
 const token=await new SignJWT({...user}).setProtectedHeader({alg:'HS256'}).setIssuedAt().setExpirationTime('7d').sign(secret);
 (await cookies()).set('luxora_session',token,{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/',maxAge:60*60*24*7});
}
export async function destroySession(){(await cookies()).delete('luxora_session');}
export async function getSession():Promise<SessionUser|null>{
 const token=(await cookies()).get('luxora_session')?.value; if(!token) return null;
 try{const {payload}=await jwtVerify(token,secret);return{id:String(payload.id),name:String(payload.name),email:String(payload.email),role:payload.role as any};}catch{return null;}
}
export async function getCurrentUser(){
 const s=await getSession(); if(!s) return null;
 await connectDB(); const u=await User.findById(s.id).lean<any>(); if(!u) return null;
 return{_id:String(u._id),name:u.name,email:u.email,role:u.role,wishlist:(u.wishlist||[]).map(String),addresses:u.addresses||[]};
}
