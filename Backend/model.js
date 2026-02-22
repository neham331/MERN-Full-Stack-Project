var mongoose= require('mongoose')

const userSchema=mongoose.Schema({
    firstname:String,
    lastname:String,
    username: String,
    password: String,
    confirmPassword:String,
    response:String,
    loadSubmit:String

    


})

const users= mongoose.model("users",userSchema);

module.exports= {users}



