import {NextRequest} from 'next/server'; import {z} from 'zod'; import bcrypt from 'bcryptjs';
import {connectDB} from '@/lib/db'; import {User} from '@/models/User';
import {createSession} from '@/lib/auth'; import {json,err} from '@/lib/api';
const schema=z.object({email:z.string().email(),password:z.string().min(1)});
export async function POST(req:NextRequest){
 const parsed=schema.safeParse(await req.json()); if(!parsed.success) return err('Enter a valid email and password');
 await connectDB();
 const u=await User.findOne({email:parsed.data.email.toLowerCase()});
 if(!u||!(await bcrypt.compare(parsed.data.password,u.passwordHash))) return err('Invalid email or password',401);
 await createSession({id:String(u._id),name:u.name,email:u.email,role:u.role});
 return json({user:{id:String(u._id),name:u.name,email:u.email,role:u.role}});
}
