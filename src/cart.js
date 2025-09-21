import React, { useEffect, useState } from 'react';
import swal from "sweetalert";
const Cart = () => {
  const [products, setProductData] = useState([]);
  // Fetch product data from JSON server
  
  const getProduct = () =>{
     fetch("http://localhost:1234/cartapi")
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


  const deleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      fetch(`http://localhost:1234/cartapi/${id}`, {
        method: "DELETE"
      })
        .then((res) => {
          if (res.ok) {
            getProduct();
          }
        })
        .catch((err) => {
          console.error("Delete failed:", err);
        });
    }
  };

  const updateQty = (product, action) => {
    
    if(action==="A") product.qty = product.qty + 1;
    if(action==="B") product.qty = product.qty - 1;

    if(product.qty === 0 ){
      deleteProduct(product.id);
      return;
    }

    fetch("http://localhost:1234/cartapi/"+product.id, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    })
      .then((res) => {
        if (res.ok) {
           getProduct();
        } else {
          throw new Error("Failed to update cart");
        }
      })
      .catch((err) => {
        console.error(err);
        swal("Error", "Failed toupdate cart", "error");
      });
  };

  let total = 0;

  let[userinfo, setInfo] = useState({});
  
  const pickValue = (e) =>{
    userinfo[e.target.name] = e.target.value;
    setInfo(userinfo);
  }

  const placeOrder = () =>{
    let orderData = userinfo["itemlist"] = products;
    setInfo(orderData);
        fetch("http://localhost:1234/orderapi", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userinfo),
    })
      .then((res) => {
        if (res.ok) {
          swal(userinfo.fullname +" Order Received", "Hi, Your order received Successfully!", "success");
        } else {
          throw new Error("Failed to place order");
        }
      })
      .catch((err) => {
        console.error(err);
        swal("Error", "Failed to place order", "error");
      });
  }

  return (
    <>
      <h1 className="text-center">My cart</h1>
      <div className="container my-5">
        <div className="row">
          {/* Customer Form */}
          <div className="col-md-4">
            <div className="shadow p-4 rounded bg-white">
              <h4 className="mb-4">Customer Details</h4>
              <div className="mb-3">
                <label>Customer Name</label>
                <input type="text" className="form-control" name="fullname" onChange={pickValue}/>
              </div>
              <div className="mb-3">
                <label>Mobile No</label>
                <input type="number" className="form-control" name="mobile" onChange={pickValue}/>
              </div>
              <div className="mb-3">
                <label>e-Mail Id</label>
                <input type="email" className="form-control" name="email" onChange={pickValue}/>
              </div>
              <div className="mb-3">
                <label>Delivery Address</label>
                <textarea className="form-control" rows="3" name="address" onChange={pickValue}></textarea>
              </div>
              <div className="text-center">
                <button className="btn btn-primary" onClick={placeOrder}>Place Order</button>
              </div>
            </div>
          </div>

          {/* Cart Table */}
          <div className="col-md-8">
            <h4 className="text-center mb-4">{products.length} - item in My Cart</h4>
            <table className="table  align-middle text-center">
              <thead className="table">
                <tr>
                  <th>Item Name</th>
                  <th>Photo</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {
                  products.map((product, index) => {
                    total = total + product.productprice * product.qty;
                    return(
                    <tr key={product.id}>
                      <td> {product.productname} </td>
                      <td> <img src={product.photo} alt={product.productname} width={40} /> </td>
                      <td> Rs. {product.productprice} </td>
                      <td>
                        <button className="btn btn-warning btn-sm me-1" onClick={()=>updateQty(product, "B") }> - </button>
                          { product.qty }
                        <button className="btn btn-info btn-sm ms-1" onClick={()=>updateQty(product, "A") }> + </button>
                      </td>
                      <td> Rs. {product.productprice * product.qty} </td>
                      <td>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteProduct(product.id)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                    )
                  })
                }

                <tr>
                  <td colSpan="6" className="text-end text-primary fw-bold fs-8">
                    Final Cost Rs. {total}
                  </td>
                </tr>
              </tbody>
            </table>

          </div>
        </div>
      </div>
    </>
  )
}
export default Cart