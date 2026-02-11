import {Link} from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
    return (
        <nav className="navbar">
            <Link to="/" className="navItems">Home</Link>
            <Link to="/product-list" className="navItems">Product List</Link>
        </nav>
    )
}

export default Navbar;