import {NextRequest} from 'next/server'; import {z} from 'zod'; import bcrypt from 'bcryptjs';
import {connectDB} from '@/lib/db'; import {User} from '@/models/User';
import {createSession} from '@/lib/auth'; import {json,err} from '@/lib/api';
const schema=z.object({name:z.string().min(2),email:z.string().email(),password:z.string().min(8)});
export async function POST(req:NextRequest){
 const parsed=schema.safeParse(await req.json()); if(!parsed.success) return err(parsed.error.issues[0].message);
 await connectDB(); const {name,email,password}=parsed.data;
 if(await User.findOne({email:email.toLowerCase()})) return err('An account with this email already exists',409);
 const u=await User.create({name,email:email.toLowerCase(),passwordHash:await bcrypt.hash(password,10),role:'customer'});
 await createSession({id:String(u._id),name:u.name,email:u.email,role:'customer'});
 return json({user:{id:String(u._id),name:u.name,email:u.email,role:u.role}},201);
}
