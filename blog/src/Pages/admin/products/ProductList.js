import {Link} from "react-router-dom"
import { useState } from "react"


export default function ProductList(){
  
    const [products,setProducts] = useState([])

    function getProducts() {
        fetch("")
        .then((response) =>{
                if(response.ok) {
                    return response.json
                }
                
                throw Error()
             })
             .then((data) => {
                setProducts(data)
             })
             .catch((error) =>{
                alert("unable to get data")
             })
    }

    return(
        <div className="container my-4">
            <h2 className="text-center mb-4">
                products
            </h2>
            <div className="row mb-3">
                <div className="col">
                    <Link to="/admin/products/create" className="btn btn-primary me-1" role="button">create button</Link>
                    <button type="button" className="btn btn-outline-primary">Refresh</button>
                </div>
                <div className="col">

                </div>
            </div>

            <table className="table">
               <thead>
                <tr>
                    <th>ID </th>
                    <th>Name </th>
                    <th>Brand</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Image</th>
                    <th>Created At</th>
                    <th>Action</th>
                </tr>
               </thead>
               <tbody>
                   {
                     products.map((product,index) => {
                        return(
                        <tr key={index}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.brand}</td>
                            <td>{product.category}</td>
                            <td>{product.price}$</td>
                            <td>{product.id}</td>
                            <td style={{width: "10px", whiteSpace: "nowrap"}}>
                                <Link className="btn btn-primary btn-sm me-1" to="/admin/products/edit">
                                 Edit
                                </Link>
                                <button type="button" className="btn btn-danger btn-sm">
                                Delete
                            </button> 
                            </td>
                             </tr>
                             )

                     })
                   }
               </tbody>
            </table>
        </div>
    )
}