import {connectDB} from '@/lib/db'; import {Order} from '@/models/Order'; import {Product} from '@/models/Product'; import {User} from '@/models/User';
import {getSession} from '@/lib/auth'; import {json,err,serializeOrder} from '@/lib/api';
export const dynamic='force-dynamic';
export async function GET(){
 const s=await getSession(); if(s?.role!=='admin') return err('Admin access required',403);
 await connectDB();
 const [orders,productCount,userCount,lowStock,users]=await Promise.all([Order.find().sort({createdAt:-1}).lean(),Product.countDocuments(),User.countDocuments(),Product.find({stock:{$lte:10}}).select('name stock').lean(),User.find().select('name email role createdAt').sort({createdAt:-1}).lean()]);
 const paid=orders.filter((o:any)=>o.paymentStatus==='paid'&&o.status!=='cancelled');
 const revenue=paid.reduce((sum:number,o:any)=>sum+o.total,0);
 const byStatus:Record<string,number>={}; orders.forEach((o:any)=>byStatus[o.status]=(byStatus[o.status]||0)+1);
 return json({stats:{revenue,orderCount:orders.length,productCount,userCount,avgOrderValue:paid.length?Math.round(revenue/paid.length):0,byStatus},recentOrders:orders.slice(0,8).map(serializeOrder),lowStock:lowStock.map((p:any)=>({_id:String(p._id),name:p.name,stock:p.stock})),users:users.map((u:any)=>({_id:String(u._id),name:u.name,email:u.email,role:u.role,createdAt:new Date(u.createdAt).toISOString()}))});
}
