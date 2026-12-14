import {NextRequest,NextResponse} from 'next/server';
import {jwtVerify} from 'jose';
const secret=new TextEncoder().encode(process.env.JWT_SECRET||'luxora-dev-secret-change-in-production');
export async function middleware(req:NextRequest){
 const token=req.cookies.get('luxora_session')?.value;
 const login=()=>NextResponse.redirect(new URL(`/login?next=${encodeURIComponent(req.nextUrl.pathname)}`,req.url));
 if(!token) return login();
 try{
  const {payload}=await jwtVerify(token,secret);
  if(req.nextUrl.pathname.startsWith('/admin')&&payload.role!=='admin') return NextResponse.redirect(new URL('/dashboard',req.url));
  return NextResponse.next();
 }catch{return login();}
}
export const config={matcher:['/admin/:path*','/dashboard/:path*']};
