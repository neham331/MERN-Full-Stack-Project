//we are working with these frameworks
const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const {users} = require('./model');

//use the express
const app = express();

//define the server port
const PORT = 5000;


//bodyparser to be used for sending and receiving data
app.use(bodyParser.urlencoded({extended:true}));
app.use(bodyParser.json());

//create one uri for connecting database
const URI = 'mongodb://localhost:27017/users';
mongoose.connect(URI).then(
   () => console.log("db connected") 
).catch(err => console.log(err))



//define the routes for user registration using post method

app.post('/userregistration', async (req, res)=>{
  const {username, password, email} = req.body;

  try{
    const userexist=  await users.findOne({email: email})
    console.log("Trying to create new user:", email);
    if(userexist){
        return res.json({error: "User Already Exist..."});
    }
    else{
        const newuser= await new users({username, password, email})
        await newuser.save();
        return res.json({message: "User Registered Successfully...."})

    }


  }
  catch(error){
    return res.json({error: "Failed to respond to ur request"})
  }

})


app.listen(PORT,()=> {
    console.log(`Server is running port ${PORT}`);
});