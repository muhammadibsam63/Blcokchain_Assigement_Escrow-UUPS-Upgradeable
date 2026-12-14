import {NextRequest} from 'next/server'; import {z} from 'zod';
import {connectDB} from '@/lib/db'; import {Order} from '@/models/Order';
import {getSession} from '@/lib/auth'; import {json,err,serializeOrder} from '@/lib/api';
export const dynamic='force-dynamic';
export async function GET(_req:NextRequest,{params}:{params:Promise<{id:string}>}){
 await connectDB(); const {id}=await params;
 const o=await Order.findById(id).lean<any>(); if(!o) return err('Order not found',404);
 const s=await getSession();
 // Guest orders are viewable by confirmation link; account orders require owner/admin.
 if(o.user&&s?.role!=='admin'&&String(o.user)!==s?.id) return err('Not your order',403);
 return json({order:serializeOrder(o)});
}
export async function PATCH(req:NextRequest,{params}:{params:Promise<{id:string}>}){
 const s=await getSession(); if(s?.role!=='admin') return err('Admin access required',403);
 const parsed=z.object({status:z.enum(['pending','processing','shipped','delivered','cancelled'])}).safeParse(await req.json());
 if(!parsed.success) return err('Invalid status');
 await connectDB(); const {id}=await params;
 const o=await Order.findByIdAndUpdate(id,{status:parsed.data.status},{new:true}).lean();
 return o?json({order:serializeOrder(o)}):err('Order not found',404);
}
