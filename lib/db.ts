import mongoose from 'mongoose';
declare global{var __luxoraConn:Promise<typeof mongoose>|undefined}
export async function connectDB(){
 if(mongoose.connection.readyState===1) return mongoose;
 if(global.__luxoraConn) return global.__luxoraConn;
 global.__luxoraConn=(async()=>{
  let uri=process.env.MONGODB_URI;
  if(!uri){
   const {MongoMemoryServer}=await import('mongodb-memory-server');
   const fs=await import('fs'); const path=await import('path');
   const dbPath=path.join(process.cwd(),'.luxora-db'); fs.mkdirSync(dbPath,{recursive:true});
   const mem=await MongoMemoryServer.create({instance:{dbPath,storageEngine:'wiredTiger'}});
   uri=mem.getUri('luxora');
   console.warn('[luxora] MONGODB_URI not set — using seeded local MongoDB in .luxora-db (delete that folder to reset). Set MONGODB_URI to MongoDB Atlas for production.');
  }
  const conn=await mongoose.connect(uri);
  const {seedIfEmpty}=await import('./seed');
  await seedIfEmpty();
  return conn;
 })().catch(e=>{global.__luxoraConn=undefined;throw e;});
 return global.__luxoraConn;
}
