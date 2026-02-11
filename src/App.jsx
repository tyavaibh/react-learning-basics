import {Route,Routes} from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import ProductList from './Pages/ProductList/ProductList';
import Product from './Pages/Product/Product';
import Users from "./Pages/Users/Users";
import NotFound from "./Pages/NotFound/NotFound";
function App() {
  
  return (
    <>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/product-list" element={<ProductList/>}/>
        <Route path="/product/:id" element={<Product/>}/>
        <Route path="/users" element={<Users/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </>
  )
}

export default App;
