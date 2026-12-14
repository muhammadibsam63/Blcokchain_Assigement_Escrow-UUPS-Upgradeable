import {NextRequest} from 'next/server'; import {z} from 'zod';
import {connectDB} from '@/lib/db'; import {Product} from '@/models/Product';
import {getSession} from '@/lib/auth'; import {json,err,serializeProduct} from '@/lib/api';
export const dynamic='force-dynamic';
export async function GET(req:NextRequest){
 await connectDB(); const q=req.nextUrl.searchParams;
 const filter:any={};
 if(q.get('category')&&q.get('category')!=='All') filter.category=q.get('category');
 if(q.get('featured')) filter.featured=true;
 if(q.get('search')) filter.$or=[{name:{$regex:q.get('search'),$options:'i'}},{brand:{$regex:q.get('search'),$options:'i'}},{category:{$regex:q.get('search'),$options:'i'}}];
 if(q.get('maxPrice')) filter.price={$lte:Number(q.get('maxPrice'))};
 const sort:any=q.get('sort')==='price-asc'?{price:1}:q.get('sort')==='price-desc'?{price:-1}:q.get('sort')==='rating'?{rating:-1}:{createdAt:-1};
 const products=await Product.find(filter).sort(sort).lean();
 return json({products:products.map(serializeProduct)});
}
const schema=z.object({name:z.string().min(2),description:z.string().min(5),price:z.number().positive(),compareAtPrice:z.number().positive().optional(),category:z.string().min(2),brand:z.string().optional(),images:z.array(z.string().url()).min(1),stock:z.number().int().min(0),featured:z.boolean().optional()});
export async function POST(req:NextRequest){
 const s=await getSession(); if(s?.role!=='admin') return err('Admin access required',403);
 const parsed=schema.safeParse(await req.json()); if(!parsed.success) return err(parsed.error.issues[0].message);
 await connectDB();
 const slug=parsed.data.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'-'+Date.now().toString(36);
 const p=await Product.create({...parsed.data,slug});
 return json({product:serializeProduct(p.toObject())},201);
}
