import mongoose,{Schema,models,model} from 'mongoose';
const UserSchema=new Schema({name:{type:String,required:true,trim:true},email:{type:String,required:true,unique:true,lowercase:true,trim:true,index:true},passwordHash:{type:String,required:true},role:{type:String,enum:['customer','admin'],default:'customer'},wishlist:[{type:Schema.Types.ObjectId,ref:'Product'}],addresses:[{label:String,line1:String,city:String,country:String}]},{timestamps:true});
export const User=models.User||model('User',UserSchema);
