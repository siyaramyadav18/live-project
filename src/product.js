import swal from "sweetalert";

const Productlist = () => {
  const saveProduct = (e) => {
    e.preventDefault();

    const productname = document.getElementById("productname").value;
    const productprice = document.getElementById("productprice").value;
    const photo = document.getElementById("photo").value;
    const productdetails = document.getElementById("productdetails").value;

    const productData = {
      productname,
      productprice,
      productdetails,
      photo,
    };

    fetch("http://localhost:1234/productapi", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(productData),
    })
      .then((res) => {
        if (res.ok) {
          swal("Success", "Product saved successfully!", "success");

          // Clear inputs
          document.getElementById("productname").value = "";
          document.getElementById("productprice").value = "";
          document.getElementById("photo").value = "";
          document.getElementById("productdetails").value = "";
        } else {
          throw new Error("Failed to save product");
        }
      })
      .catch((err) => {
        console.error(err);
        swal("Error", "Failed to save product", "error");
      });
  };

  const clearForm = () => {
    document.getElementById("productname").value = "";
    document.getElementById("productprice").value = "";
    document.getElementById("photo").value = "";
    document.getElementById("productdetails").value = "";
  };

  return (
    <div className="container mt-4">
      <h3 className="text-center text-info">Enter Product Details</h3>
      <p className="text-center text-danger">
        The * Marked fields are mandatory
      </p>

      <form onSubmit={saveProduct}>
        <div className="row mb-3">
          <div className="col-md-4">
            <label className="form-label">
              Product Name <span style={{ color: "red" }}>*</span>
            </label>
            <input
              type="text"
              id="productname"
              className="form-control"
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">
              Product Price <span style={{ color: "red" }}>*</span>
            </label>
            <input
              type="number"
              id="productprice"
              className="form-control"
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">
              Product Photo URL <span style={{ color: "red" }}>*</span>
            </label>
            <input
              type="url"
              id="photo"
              className="form-control"
              required
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">
            Product Description <span style={{ color: "red" }}>*</span>
          </label>
          <textarea
            id="productdetails"
            className="form-control"
            rows="2"
            required
          ></textarea>
        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-success me-2">
            Save Product
          </button>
          <button type="button" className="btn btn-warning" onClick={clearForm}>
            Clear All
          </button>
        </div>
      </form>
    </div>
  );
};

export default Productlist;
