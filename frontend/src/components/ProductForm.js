import React,{useState} from 'react';
import axios from 'axios';

const ProductForm=({onProductAdded})=>{
    const [name,setName]=useState('');
    const [description,setDescription]=useState('');
    const [price,setPrice]=useState('');
    const [message,setMessage]=useState('');

    const handleSubmit=async (e)=>{
        e.preventDefault();

        if(!name || !price){
            return setMessage('please fillout name and price');
        }


        const newProduct={
            name,
            description,
            price:Number(price)
        };

        try{
            await axios.post('http://localhost:5000/api/products',newProduct);
            setMessage('Product added successfully');
            setName('');
            setDescription('');
            setPrice('');
            onProductAdded(newProduct);
        }
        catch(error){
            // setMessage('error in adding product',error.response.data);
            setMessage('error:can not add product');
        }
    };
    return(
        <div>
            <h2>Add Product</h2>
            {message && <p>{message}</p>}
            <form onSubmit={handleSubmit}>
                <input type='text' placeholder='Name' value={name} onChange={(e)=>setName(e.target.value)}/>
                <input type='text' placeholder='Description' value={description} onChange={(e)=>setDescription(e.target.value)}/>
                <input type='number' placeholder='Price' value={price} onChange={(e)=>setPrice(e.target.value)}/>
                <button type='submit'>Add</button>
            </form>
        </div>
    );

};
export default ProductForm;