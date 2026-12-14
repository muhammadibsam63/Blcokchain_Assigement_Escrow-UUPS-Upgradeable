import type {Metadata} from 'next';
import './globals.css';
import Navbar from '@/components/Navbar'; import Footer from '@/components/Footer';
import {CartProvider} from '@/context/CartContext';
export const metadata:Metadata={title:'LUXORA — Quiet Luxury',description:'Premium watches, leather goods, fragrance and jewelry.'};
export default function RootLayout({children}:{children:React.ReactNode}){
 return(<html lang="en"><body><CartProvider><Navbar/><main className="min-h-[70vh]">{children}</main><Footer/></CartProvider></body></html>);
}
