import mongoose from "mongoose";

const contactSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        // required:true,
    },
    phone:{
        type:String,
        //  required:true,
    },
    company:{
        type:String,
           required:true,
    },
    status:{
        type:String,
        enum:["Interested","Follow-up","Closed"],
        default:"Interested"
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})
export default mongoose.model("Contacts",contactSchema)