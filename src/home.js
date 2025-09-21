import React, { useEffect, useState } from 'react';
import swal from "sweetalert";
const Home = () => {
    const [products, setProductData] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;
  
    // Fetch product data from JSON server
    useEffect(() => {
      fetch("http://localhost:1234/productapi")
        .then((res) => res.json())
        .then((data) => {
          setProductData(data);
        })
        .catch((err) => {
          console.error("Error fetching data:", err);
        });
    }, []);
  
    // Reset to first page when search term changes
    useEffect(() => {
      setCurrentPage(1);
    }, [searchTerm]);

const addtoCart = (productData) => {
  productData["qty"] = 1;
    fetch("http://localhost:1234/cartapi", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(productData),
    })
      .then((res) => {
        if (res.ok) {
          swal(productData.productname +" Added in Cart", "Item Added in Cart Successfully!", "success");
        } else {
          throw new Error("Failed to add to cart");
        }
      })
      .catch((err) => {
        console.error(err);
        swal("Error", "Failed to add to cart", "error");
      });
  };

  return (
    <>
      <div className="container my-4">
        {/* Search and Sort */}
        <div className="row mb-4">
          <div className="col-md-6">
            <input type="text" className="form-control" placeholder="Search..." />
          </div>
          <div className="col-md-3 offset-md-3">
            <select className="form-select">
              <option>Price Low to High</option>
              <option>Price High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="row">
          {
          products.map((product, index) => (
            <div className="col-md-3 mb-4" key={index}>
              <div className="card h-100 shadow">
                <div className="card-body ">
                  <h5 className="text-primary">{product.productname}</h5>
                  <img
                    src={product.photo}
                    alt={product.productname}
                    className="img-fluid my-2"
                    style={{ height: '150px', width: '100%' }}
                  />
                  <p><strong className="text-primary me-1">Rs.</strong>  
                  <span className="text-danger">{product.productprice}</span></p>
                  <p>{product.productdetails}</p>
                    <div className="text-center">
                    <button className="btn btn-warning btn-sm" 
                    onClick={() => addtoCart(product)}>
                 <i className="bi bi-cart-fill me-1"></i> Add to Cart
                   </button>
                    </div>
                    
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
