// import React from "react";
// import axios from "axios";

// const ProductList = ({products,fetchProducts}) => {
//     const handleDelete = async (id) => {
//         try {
//             await axios.delete(`http://localhost:5000/api/products/${id}`);
//             alert('Product deleted!');
//             fetchProducts();
//         } catch (error) {
//             // console.error('Error deleting product:', error.response.data);
//             alert('Could not delete product');
//         }
//     };
//     return (
//         <div>
//             <h2>Product List</h2>
//             <ul>
//                 {products.map((product) => (
//                     <li key={product._id}>
//                         {product.name} - ${product.price}
//                         <button onClick={() => handleDelete(product._id)}>Delete</button>
//                     </li>
//                 ))}
//             </ul>
//         </div>
//     );
// };

// export default ProductList;



import React from 'react';
import axios from 'axios';


const ProductList= ({products,fetchProducts})=>{
    const handleDelete=async (id)=>{
        try{
            await axios.delete(`http://localhost:5000/api/products/${id}`);
            alert('product deleted');
            fetchProducts();
        }catch(error){
            alert('could not delete product');
        }
    };
    return(
        <div>
            <ul>
                {products.map((p)=>(
                    <li key={p._id}>
                        {p.name}-{p.price}
                        <button onClick={()=>handleDelete(p._id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};
export default ProductList;