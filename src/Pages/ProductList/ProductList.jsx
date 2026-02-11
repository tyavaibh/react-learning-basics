import {Link} from "react-router-dom"
import {useState, useEffect} from "react";

import "./ProductList.css";

const ProductList = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] =useState(1);
    const productsPerPage=5;
    const startIndex = (currentPage-1)*productsPerPage;
    const endIndex = startIndex + productsPerPage;

    const currentProducts = products.slice(startIndex, endIndex);
    const totalPages = Math.ceil(products.length/productsPerPage);

    const pageButtons=[];
    for(let i=1; i<=totalPages;i++){
        pageButtons.push(
            <button key={i} onClick={()=>setCurrentPage(i)}>
                {i}
            </button>
        )
    }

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
            <div>
                <div className="productList">
                    {currentProducts.map((product)=>{
                        return (
                            <div className="productCard" key={product.id}>
                                <p>{product.title}</p>
                                <Link to={`/product/${product.id}`} >View More!</Link>
                            </div>
                        )
                    })}
                </div>
                <div>
                    {pageButtons}
                </div>
            </div>
            }
        </>
    )
}

export default ProductList;