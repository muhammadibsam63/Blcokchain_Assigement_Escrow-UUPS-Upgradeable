import Link from 'next/link';
export default function Footer(){return(<footer className="border-t border-[#262626] bg-[#111111] mt-24">
 <div className="max-w-7xl mx-auto px-5 py-14 grid md:grid-cols-4 gap-10 text-sm">
  <div><p className="font-serif text-xl tracking-[.35em]">LUX<span className="text-[#D6AD55]">O</span>RA</p><p className="text-[#A1A1AA] mt-4 leading-relaxed">Objects of quiet luxury — watches, leather goods, fragrance and jewelry, curated without compromise.</p></div>
  <div><p className="eyebrow mb-4">Shop</p><ul className="space-y-2 text-[#A1A1AA]">{['Watches','Bags','Fragrance','Eyewear','Jewelry','Accessories'].map(c=><li key={c}><Link className="hover:text-[#D6AD55]" href={`/products?category=${c}`}>{c}</Link></li>)}</ul></div>
  <div><p className="eyebrow mb-4">Account</p><ul className="space-y-2 text-[#A1A1AA]"><li><Link className="hover:text-[#D6AD55]" href="/dashboard">Dashboard</Link></li><li><Link className="hover:text-[#D6AD55]" href="/cart">Cart</Link></li><li><Link className="hover:text-[#D6AD55]" href="/login">Sign in</Link></li><li><Link className="hover:text-[#D6AD55]" href="/register">Create account</Link></li></ul></div>
  <div><p className="eyebrow mb-4">House</p><ul className="space-y-2 text-[#A1A1AA]"><li>Authenticity guaranteed</li><li>30-day returns</li><li>Insured global delivery</li><li>Concierge: care@luxora.example</li></ul></div>
 </div>
 <div className="border-t border-[#262626] py-5 text-center text-xs text-[#A1A1AA]">© {new Date().getFullYear()} LUXORA. Crafted with restraint.</div>
</footer>);}
