import {getCurrentUser} from '@/lib/auth'; import {json,err} from '@/lib/api';
export const dynamic='force-dynamic';
export async function GET(){const u=await getCurrentUser();return u?json({user:u}):err('Not signed in',401);}
