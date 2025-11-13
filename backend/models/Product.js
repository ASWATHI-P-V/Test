const mongoose=require('mongoose');

const productSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        min:0,
        required:true
    },
    description:{
        type:String,
        required:false
    }
});
module.exports=mongoose.model('Product',productSchema);