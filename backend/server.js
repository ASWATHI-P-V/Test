const express =require('express');
const cors=require('cors');
const mongoose=require('mongoose');
require('dotenv').config();

const app=express();
const PORT=process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log('MongoDB connected successfully');
})
.catch((error)=>{
    console.log('error in connecting mongodb',error);
});

app.get('/',(req,res)=>{
    res.send('product manager running');
});

const productRouter=require('./routes/productRoutes');
app.use('/api/products',productRouter);

app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);
});
