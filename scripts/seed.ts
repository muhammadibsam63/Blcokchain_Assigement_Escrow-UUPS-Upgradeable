import {connectDB} from '../lib/db';
import {Product} from '../models/Product'; import {User} from '../models/User'; import {Order} from '../models/Order';
async function main(){
 await connectDB(); // seeds automatically when empty
 console.log(`Products: ${await Product.countDocuments()} | Users: ${await User.countDocuments()} | Orders: ${await Order.countDocuments()}`);
 console.log('Demo accounts: admin@luxora.com / Admin@123 · customer@luxora.com / Customer@123');
 if(!process.env.MONGODB_URI) console.log('NOTE: no MONGODB_URI set — seeded an ephemeral in-memory DB. Set MONGODB_URI (Atlas) to seed a persistent database.');
 process.exit(0);
}
main().catch(e=>{console.error(e);process.exit(1);});
