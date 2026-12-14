import bcrypt from 'bcryptjs';
import {User} from '@/models/User'; import {Product} from '@/models/Product'; import {Order} from '@/models/Order';
import {SEED_PRODUCTS,DEMO_USERS} from './seed-data';
export async function seedIfEmpty(){
 if(await Product.countDocuments()>0) return;
 const products=await Product.insertMany(SEED_PRODUCTS);
 const users:any[]=[];
 for(const u of DEMO_USERS){users.push(await User.create({name:u.name,email:u.email,role:u.role,passwordHash:await bcrypt.hash(u.password,10),wishlist:[products[0]._id,products[4]._id],addresses:[{label:'Home',line1:'12 Palm Avenue',city:'Karachi',country:'Pakistan'}]}));}
 const customer=users[1];
 const mk=(i:number,idx:number[],status:string,daysAgo:number)=>{const items=idx.map(j=>({product:products[j]._id,name:products[j].name,image:products[j].images[0],price:products[j].price,quantity:1}));const subtotal=items.reduce((s,x)=>s+x.price,0);const shipping=subtotal>500?0:25;const tax=Math.round(subtotal*0.05);return{orderNumber:`LX-${1001+i}`,user:customer._id,customerName:customer.name,email:customer.email,items,subtotal,shipping,tax,total:subtotal+shipping+tax,status,paymentStatus:'paid',paymentMethod:'sandbox-card',paymentId:`sandbox_seed_${i}`,shippingAddress:{line1:'12 Palm Avenue',city:'Karachi',country:'Pakistan'},createdAt:new Date(Date.now()-daysAgo*864e5)};};
 await Order.insertMany([mk(0,[0,4],'delivered',21),mk(1,[2],'shipped',6),mk(2,[8,10],'processing',2),mk(3,[5],'delivered',34)]);
 console.log('[luxora] seeded demo catalog, users and orders');
}
