'use client';
import Link from 'next/link'; import {usePathname,useRouter} from 'next/navigation';
import {LayoutDashboard,Package,ShoppingBag,Users,Store,LogOut} from 'lucide-react';
export default function AdminNav(){
 const path=usePathname(); const router=useRouter();
 const links=[['Overview','/admin',LayoutDashboard],['Products','/admin/products',Package],['Orders','/admin/orders',ShoppingBag],['Customers','/admin/users',Users]] as const;
 return(<div className="flex flex-wrap items-center justify-between gap-4 mb-10">
  <nav className="flex flex-wrap gap-2">{links.map(([label,href,Icon])=>(
   <Link key={href} href={href} className={`flex items-center gap-2 px-4 py-2.5 text-sm border ${path===href?'border-[#D6AD55] text-[#D6AD55] bg-[#171717]':'border-[#262626] text-[#A1A1AA] hover:border-[#555]'}`}><Icon size={15}/>{label}</Link>))}</nav>
  <div className="flex gap-2"><Link href="/" className="btn-outline !py-2.5"><Store size={15}/> Storefront</Link>
  <button onClick={async()=>{await fetch('/api/auth/logout',{method:'POST'});router.push('/login');}} className="btn-outline !py-2.5"><LogOut size={15}/> Sign out</button></div>
 </div>);
}
