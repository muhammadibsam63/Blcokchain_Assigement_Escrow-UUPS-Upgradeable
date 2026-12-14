import {NextRequest} from 'next/server'; import {z} from 'zod';
import {connectDB} from '@/lib/db'; import {Product} from '@/models/Product';
import {getSession} from '@/lib/auth'; import {json,err,serializeProduct} from '@/lib/api';
export const dynamic='force-dynamic';
const schema=z.object({name:z.string().min(2).optional(),description:z.string().optional(),price:z.number().positive().optional(),category:z.string().optional(),brand:z.string().optional(),images:z.array(z.string()).optional(),stock:z.number().int().min(0).optional(),featured:z.boolean().optional()});
export async function PUT(req:NextRequest,{params}:{params:Promise<{id:string}>}){
 const s=await getSession(); if(s?.role!=='admin') return err('Admin access required',403);
 const parsed=schema.safeParse(await req.json()); if(!parsed.success) return err(parsed.error.issues[0].message);
 await connectDB(); const {id}=await params;
 const p=await Product.findByIdAndUpdate(id,parsed.data,{new:true}).lean();
 return p?json({product:serializeProduct(p)}):err('Product not found',404);
}
export async function DELETE(_req:NextRequest,{params}:{params:Promise<{id:string}>}){
 const s=await getSession(); if(s?.role!=='admin') return err('Admin access required',403);
 await connectDB(); const {id}=await params; await Product.findByIdAndDelete(id);
 return json({ok:true});
}
