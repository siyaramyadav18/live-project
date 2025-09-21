import { HashRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./login";
import Home from "./home";
import Cart from "./cart";

function App() {
  return (
    <HashRouter>
      <header>
        <div className="brand">MyBrand</div>
        <nav className="navLinks">
          <Link className="topNav" to="/"> Home </Link>
          <Link className="topNav" to="/cart"> My Cart </Link>
          <Link className="topNav" to="/login"> Login </Link>
        </nav>
      </header>

      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route exact path="/cart" element={<Cart />} />
        <Route exact path="/login" element={<Login />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
