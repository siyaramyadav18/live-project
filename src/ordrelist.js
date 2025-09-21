import React, { useEffect, useState } from 'react';

const Order = () => {
  const [products, setProductData] = useState([]);
  // Fetch product data from JSON server

  const getProduct = () => {
    fetch("http://localhost:1234/orderapi")
      .then((res) => res.json())
      .then((data) => {
        setProductData(data);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      });
  }

  useEffect(() => {
    getProduct();
  }, []);
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Manage Order : {products.length} </h2>

      {
        products.map((info, index) => {
          return (
            <div className="card shadow mb-4" key={index}>
              <div className="card-body">
                <div className="row">

                  <div className="col-md-4">
                    <h5 className="fw-bold">{info.fullname}</h5>
                    <p className="mb-1">Mobile No : {info.mobile}</p>
                    <p className="mb-1">e-Mail id : {info.email}</p>
                    <p className="mb-1">Address : {info.address}</p>
                  </div>


                  <div className="col-md-8">
                    <h6 className="text-danger fw-semibold mb-3 text-end">
                      Total Item : {info.itemlist.length}
                    </h6>

                    <table className="table ">
                      <thead className="table">
                        <tr>
                          <th>Item Name</th>
                          <th>Photo</th>
                          <th>Price</th>
                          <th>Quantity</th>
                          <th>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {
                          info.itemlist.map((item, index) => {
                            return (
                               <tr key={item.id}>
                <td>{item.productname}</td>
                <td>
                  <img src={item.photo} alt={item.productname} width="40" height="40" />
                </td>
                <td>Rs.{item.productprice}</td>
                <td>{item.productprice}</td>
                <td>{item.productprice * item.productprice}</td>
                
              </tr>
                            )
                          })
                        }
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )
        })
      }
    </div>
  );
};

export default Order;

