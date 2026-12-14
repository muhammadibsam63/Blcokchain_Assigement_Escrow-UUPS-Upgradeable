import {NextRequest} from 'next/server'; import {z} from 'zod';
import {connectDB} from '@/lib/db'; import {User} from '@/models/User'; import {Product} from '@/models/Product';
import {getSession} from '@/lib/auth'; import {json,err,serializeProduct} from '@/lib/api';
export const dynamic='force-dynamic';
export async function GET(){
 const s=await getSession(); if(!s) return err('Not signed in',401);
 await connectDB(); const u=await User.findById(s.id).lean<any>();
 const products=await Product.find({_id:{$in:u?.wishlist||[]}}).lean();
 return json({products:products.map(serializeProduct)});
}
export async function POST(req:NextRequest){
 const s=await getSession(); if(!s) return err('Sign in to use your wishlist',401);
 const parsed=z.object({productId:z.string()}).safeParse(await req.json()); if(!parsed.success) return err('productId required');
 await connectDB(); const u=await User.findById(s.id); if(!u) return err('User not found',404);
 const id=parsed.data.productId; const has=u.wishlist.map(String).includes(id);
 u.wishlist=has?u.wishlist.filter((x:any)=>String(x)!==id):[...u.wishlist,id];
 await u.save(); return json({wishlist:u.wishlist.map(String),added:!has});
}
