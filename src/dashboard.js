import React, { useEffect, useState } from 'react';

const Dashboard = () => {
    const [productData, setProductData] = useState([]);
    const [orderData, setorderData] = useState([]);

     const getProduct = () => {
    fetch("http://localhost:1234/orderapi")
      .then((res) => res.json())
      .then((data) => {
        setorderData(data);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      });
  }

    useEffect(() => {
      getProduct();
      fetch("http://localhost:1234/productapi")
        .then((res) => res.json())
        .then((data) => {
          setProductData(data);
        })
        .catch((err) => {
          console.error("Error fetching data:", err);
        });
    }, []);

  return (
    <div>
      {/* Dashboard Title */}
      <div className="text-center mt-4">
        <h2>Seller Dashboard</h2>
      </div>

      {/* Dashboard Cards */}
      <div className="container mt-5">
        <div className="row justify-content-center text-center ">
          
          {/* Total Products */}
          <div className="col-md-3 mb-4 ">
            <div className="card border-0 ">
              <div className="card-body">
                <i className="bi bi-bag-fill" style={{ fontSize: "2.5rem", color: "#007bff" }}></i>
                <h5 className="card-title text-primary mt-4">Total Product ( {productData.length} )</h5>
              </div>
            </div>
          </div>

          {/* Orders Received */}
          <div className="col-md-3 mb-4 ">
            <div className="card border-0 ">
              <div className="card-body">
                <i className="bi bi-headset" style={{ fontSize: "2.5rem", color: "#ffc107" }}></i>
                <h5 className="card-title text-warning mt-3">Order Received ( {orderData.length} )</h5>
              </div>
            </div>
          </div>

          {/* Add Product */}
          <div className="col-md-3 mb-4 ">
            <div className="card border-0  ">
              <div className="card-body">
                <i className="bi bi-plus-circle" style={{ fontSize: "2.5rem", color: "#28a745" }}></i>
                <h5 className="card-title text-success mt-3">Add Product</h5>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
