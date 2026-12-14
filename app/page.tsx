import Link from 'next/link'; import Image from 'next/image';
import {ArrowRight,ShieldCheck,Truck,RotateCcw,Star} from 'lucide-react';
import {connectDB} from '@/lib/db'; import {Product} from '@/models/Product';
import {serializeProduct} from '@/lib/api'; import ProductCard from '@/components/ProductCard';
import {CATEGORIES} from '@/lib/seed-data';
import HeroFX from '@/components/HeroFX';
export const dynamic='force-dynamic';
const CAT_IMG:Record<string,string>={Watches:'1523170335258-f5ed11844a49',Bags:'1584917865442-de89df76afd3',Fragrance:'1541643600914-78b084683601',Eyewear:'1572635196237-14b3f281503f',Jewelry:'1515562141207-7a88fb7ce338',Accessories:'1505740420928-5e560c06d30e'};
export default async function Home(){
 await connectDB();
 const featured=(await Product.find({featured:true}).limit(8).lean()).map(serializeProduct);
 const best=(await Product.find().sort({reviewsCount:-1}).limit(4).lean()).map(serializeProduct);
 return(<div>
  <section className="relative">
   <div className="absolute inset-0"><Image src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop" alt="LUXORA boutique" fill priority className="object-cover opacity-40"/><div className="absolute inset-0 bg-black/45"/></div>
   <HeroFX><div className="relative max-w-7xl mx-auto px-5 py-32 md:py-44">
    <p className="eyebrow hero-anim">The Autumn Edit · Now Live</p>
    <h1 className="hero-anim font-serif text-5xl md:text-7xl leading-[1.05] mt-6 max-w-3xl">Quiet luxury,<br/><span className="text-[#D6AD55] italic">worn loudly</span> by<br/>those who know.</h1>
    <p className="hero-anim text-[#A1A1AA] mt-6 max-w-xl text-lg">Swiss watches, Tuscan leather, Grasse parfum and atelier jewelry — a tightly curated house, delivered insured to your door.</p>
    <div className="hero-anim flex flex-wrap gap-4 mt-10"><Link href="/products" className="btn-gold">Shop the collection <ArrowRight size={16}/></Link><Link href="/products?category=Watches" className="btn-outline">Explore watches</Link></div>
    <div className="flex gap-10 mt-16 text-sm"><div><p className="font-serif text-2xl text-[#D6AD55]">40k+</p><p className="text-[#A1A1AA]">Private clients</p></div><div><p className="font-serif text-2xl text-[#D6AD55] flex items-center gap-1">4.9 <Star size={16} fill="currentColor"/></p><p className="text-[#A1A1AA]">Average rating</p></div><div><p className="font-serif text-2xl text-[#D6AD55]">72h</p><p className="text-[#A1A1AA]">Insured delivery</p></div></div>
   </div></HeroFX>
  </section>
  <section className="border-y border-[#262626] bg-[#111]"><div className="max-w-7xl mx-auto px-5 py-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-[#A1A1AA]">
   <span className="flex items-center gap-3"><ShieldCheck className="text-[#D6AD55]"/> Authenticity verified on every piece</span>
   <span className="flex items-center gap-3"><Truck className="text-[#D6AD55]"/> Free insured shipping over $500</span>
   <span className="flex items-center gap-3"><RotateCcw className="text-[#D6AD55]"/> 30-day effortless returns</span></div></section>
  <section className="max-w-7xl mx-auto px-5 py-20">
   <p className="eyebrow">Departments</p><h2 className="font-serif text-4xl mt-3 mb-10">Shop by category</h2>
   <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">{CATEGORIES.map(c=>(
    <Link key={c} href={`/products?category=${c}`} className="group relative aspect-[3/4] overflow-hidden bg-[#171717] border border-[#262626]">
     <Image src={`https://images.unsplash.com/photo-${CAT_IMG[c]}?q=80&w=700&auto=format&fit=crop`} alt={c} fill sizes="200px" className="object-cover opacity-70 group-hover:scale-105 group-hover:opacity-90 transition duration-700"/>
     <span className="absolute bottom-4 left-4 font-serif text-lg">{c}</span></Link>))}</div>
  </section>
  <section className="max-w-7xl mx-auto px-5 pb-20">
   <div className="flex items-end justify-between mb-10"><div><p className="eyebrow">Curated</p><h2 className="font-serif text-4xl mt-3">Featured pieces</h2></div><Link href="/products" className="text-[#D6AD55] text-sm tracking-widest uppercase hidden sm:flex items-center gap-2">View all <ArrowRight size={15}/></Link></div>
   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{featured.map((p:any)=><ProductCard key={p._id} p={p}/>)}</div>
  </section>
  <section className="bg-[#111] border-y border-[#262626]"><div className="max-w-7xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-12 items-center">
   <div className="relative aspect-[4/3]"><Image src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1400&auto=format&fit=crop" alt="Editorial" fill className="object-cover"/></div>
   <div><p className="eyebrow">The House</p><h2 className="font-serif text-4xl mt-3 leading-snug">Fewer, better things.</h2>
   <p className="text-[#A1A1AA] mt-5 leading-relaxed">We release small collections, made by workshops we know by name. No logos shouting, no seasonal noise — materials, proportion and finish, done properly.</p>
   <Link href="/products" className="btn-outline mt-8">Discover the edit</Link></div>
  </div></section>
  <section className="max-w-7xl mx-auto px-5 py-20">
   <p className="eyebrow">Most loved</p><h2 className="font-serif text-4xl mt-3 mb-10">Client favourites</h2>
   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{best.map((p:any)=><ProductCard key={p._id} p={p}/>)}</div>
  </section>
 </div>);
}
