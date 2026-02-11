import {Link} from "react-router-dom"
import {useState, useEffect} from "react";

import "./ProductList.css";

const ProductList = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const fetchProducts = async () => {
            try {
                const response = await fetch("https://dummyjson.com/products");
                const data = await response.json();
                setProducts(data.products);
            }
            catch(error){
                console.log("error fetching products",error)
            }
            finally{
                setLoading(false);
            }
        }
        fetchProducts()
    },[])

    return (
        <>
            <h1>ProductList</h1>
            {loading ? 
            <p>Page loading...</p> : 
            <div className="productList">
                {products.slice(0,5).map((product)=>{
                    return (
                        <div className="productCard" key={product.id}>
                            <p>{product.title}</p>
                            <Link to={`/product/${product.id}`} >View More!</Link>
                        </div>
                    )
                })}
            </div>
            }
        </>
    )
}

export default ProductList;