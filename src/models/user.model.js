const mongoose = require("mongoose");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema({

    email:{
        type:String,
        required:[ true,"Email is required"],
        unique:[ true,"Email must be unique"],
        trim:true,
        match:[ /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,"Please provide a valid email address"]
    },
    
    name:{
        type:String,
        required:[ true,"Name is required"],
        trim:true,
        minlength:[ 3,"Name must be at least 3 characters long"],
        maxlength:[ 50,"Name must be less than 50 characters long"]
    },

    password:{
        type:String,
        required:[ true,"Password is required"],
        minlength:[ 6,"Password must be at least 6 characters long"],
        select:false
    },


},{    timestamps:true
});


userSchema.pre("save",async function(){
    if(!this.isModified("password")){
        return ;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password,salt);
    return ;
});


userSchema.methods.comparePassword = async function(candidatePassword){
    const isMatch = await bcrypt.compare(candidatePassword,this.password);
    return isMatch;
}

userSchema.methods.generateAuthToken = function(){
    const token = jwt.sign({ id:this._id },process.env.JWT_SECRET,{ expiresIn:"1h" });
    return token;
}


const User = mongoose.model("User",userSchema);

module.exports = User;