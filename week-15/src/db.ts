import mongoose, {model,mongo,Schema} from "mongoose";
mongoose.connect("mongdb://localhost27017/brainly");/* start mongo db locally cloud.mongodb.com somethin*/ 

const UserSchema = new Schema({
    username:{type: String,unique:true},
    password: String
})

export const UserModel=model("User",UserSchema);

const ContentSchema= new Schema({
    title:String,
    link:String,
    tags:[{type:mongoose.Types.ObjectId,ref:'Tag'}],
    userId:{type:mongoose.Types.ObjectId,ref:'Tag',required:true}
})


export const ContentModel=model("content")