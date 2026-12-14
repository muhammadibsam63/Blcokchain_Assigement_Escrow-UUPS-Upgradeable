import Link from 'next/link';
export default function NotFound(){return(<div className="max-w-3xl mx-auto px-5 py-32 text-center"><p className="eyebrow">404</p><h1 className="font-serif text-5xl mt-4">This piece has left the salon.</h1><Link href="/products" className="btn-gold mt-10">Return to the collection</Link></div>);}
