import { HashRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from './dashboard';
import Productlist from './product';
import Newproduct from './productlist';
import Order from './ordrelist';

function SellerHome() {
  return (
    <HashRouter>
      <header>
        <div className="brand">MyBrand</div>
        <nav className="navLinks">
          <Link className="topNav" to="/">Dashboard</Link>
          <Link className="topNav" to="/product">Products</Link>
          <Link className="topNav" to="/productlist">Product List</Link>
          <Link className="topNav" to="/orderlist">Order List</Link>
          <Link className="topNav" onClick={logout}>
           Hi, {localStorage.getItem("name")} - Log Out
          </Link>
        </nav>
      </header>

      <Routes>
        <Route exact path="/" element={<Dashboard />} />
        <Route exact path="/product" element={<Productlist />} />
        <Route exact path="/productlist" element={<Newproduct />} />
        <Route exact path="/orderlist" element={<Order />} />
      </Routes>
    </HashRouter>
  );
}

export default SellerHome;

const logout = () =>{
  localStorage.clear();
  window.location.href="#/login";
  window.location.reload();
}