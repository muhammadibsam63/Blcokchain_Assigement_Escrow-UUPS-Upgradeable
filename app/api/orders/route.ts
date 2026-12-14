import {NextRequest} from 'next/server'; import {z} from 'zod';
import {connectDB} from '@/lib/db'; import {Order} from '@/models/Order'; import {Product} from '@/models/Product';
import {getSession} from '@/lib/auth'; import {json,err,serializeOrder} from '@/lib/api';
import {chargeCard} from '@/services/payment'; import {sendEmail,orderConfirmationEmail} from '@/services/email';
export const dynamic='force-dynamic';
export async function GET(req:NextRequest){
 const s=await getSession(); if(!s) return err('Not signed in',401);
 await connectDB();
 const mine=req.nextUrl.searchParams.get('mine');
 if(!mine&&s.role!=='admin') return err('Admin access required',403);
 const filter=mine?{user:s.id}:{};
 const orders=await Order.find(filter).sort({createdAt:-1}).lean();
 return json({orders:orders.map(serializeOrder)});
}
const schema=z.object({customerName:z.string().min(2),email:z.string().email(),items:z.array(z.object({productId:z.string(),quantity:z.number().int().min(1).max(10)})).min(1),shippingAddress:z.object({line1:z.string().min(3),city:z.string().min(2),country:z.string().min(2),postalCode:z.string().optional()}),cardNumber:z.string().min(15),cardExpiry:z.string().min(4),cardCvc:z.string().min(3)});
export async function POST(req:NextRequest){
 const parsed=schema.safeParse(await req.json()); if(!parsed.success) return err(parsed.error.issues[0].message);
 await connectDB(); const d=parsed.data;
 // Prices and stock always come from the database, never the client.
 const items:any[]=[]; let subtotal=0;
 for(const line of d.items){
  const p=await Product.findById(line.productId);
  if(!p) return err('A product in your cart no longer exists',404);
  if(p.stock<line.quantity) return err(`Only ${p.stock} left of ${p.name}`,409);
  items.push({product:p._id,name:p.name,image:p.images[0],price:p.price,quantity:line.quantity});
  subtotal+=p.price*line.quantity;
 }
 const shipping=subtotal>500?0:25; const tax=Math.round(subtotal*0.05); const total=subtotal+shipping+tax;
 const charge=await chargeCard({amount:total,currency:'USD',cardNumber:d.cardNumber,email:d.email});
 if(charge.status!=='paid') return err('Your card was declined. Try the sandbox test card 4242 4242 4242 4242.',402);
 const s=await getSession();
 const order=await Order.create({orderNumber:`LX-${Date.now().toString().slice(-6)}`,user:s?.id||null,customerName:d.customerName,email:d.email,items,subtotal,shipping,tax,total,status:'processing',paymentStatus:'paid',paymentMethod:'sandbox-card',paymentId:charge.id,shippingAddress:d.shippingAddress});
 for(const line of d.items) await Product.findByIdAndUpdate(line.productId,{$inc:{stock:-line.quantity}});
 sendEmail(d.email,`LUXORA order ${order.orderNumber} confirmed`,orderConfirmationEmail(d.customerName,order.orderNumber,total)).catch(()=>{});
 return json({order:serializeOrder(order.toObject())},201);
}
