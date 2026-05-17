const exp=require('express')
const app=exp()
const mongoose=require('mongoose')
require('dotenv').config()
const cors=require('cors')
app.use(cors())
const port=process.env.PORT;
const authorApp = require('./APIs/authorApi')
const userApp = require('./APIs/userApi')
const adminApp = require('./APIs/adminApi')

mongoose.connect(process.env.DB_URL)
.then(()=>{
    app.listen(port,console.log(`Server started and listening on port ${port}`))
    console.log("Connected to DB successfully")
})
.catch(err=>console.log("Facing issue in DB connections :",err))


app.use('/author-api',authorApp)
app.use('/user-api',userApp)
app.use('/admin-api',adminApp)


app.use((err,req,res,next)=>{
    console.log("err object in express error handler :",err)
    // if (err.message === 'Unauthorized') {
    //     return res.status(401).json({ message: 'Unauthorized' });
    //   }
    
    //   console.error(err.stack);
    //   res.status(500).json({ message: 'Internal server error' });
    res.send({message:err.message})
})


