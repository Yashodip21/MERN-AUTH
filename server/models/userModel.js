import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    //name of the user
    name:{
        type:String,
        required:true,

    },
    //email of the user
    email:{
        type:String,
        required:true,
        unique:true,    
    },
    //password of the user
    password:{
        type:String,
        required:true,
            
    },
    //that schema help to verfiy the user login credential:
    verifyOtp:{
        type:String,
        default:"", 
    },
    verifyOtpExpireAt:{
        type:Number,
        default:0, 
    },
    isAccountVerified:{
       type:Boolean,
       default:false,
    },
     resetOtp:{
       type:String,
       default:'',
    },
     resetOtpExpireAt:{
       type:Number,
       default:0,
    },
})

const userModel = mongoose.models.user || mongoose.model('user',userSchema);

export default userModel;