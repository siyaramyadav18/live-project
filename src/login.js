import { useState } from "react";
import swal from "sweetalert";

const Login = () =>{
    let[email, pickEmail] = useState("");
    let[password, pickPassword] = useState("");

    const loginCheck = () =>{
        if( (email === "admin@gmail.com") && (password === "123") ){
            localStorage.setItem("id", 123456);
            localStorage.setItem("name", "Admin");
            window.location.href="#/";
            window.location.reload(); // refresh the page
        }else{
            swal("Login Fail !", "Invalid email or password", "error");
        }
    }

    return(
        <div className="container mt-5">
            <div className="row">
                <div className="col-xl-4"></div>
                <div className="col-xl-4 bg-light p-4 rounded shadow-lg">
                    <h3 className="text-center"> Login </h3>
                    <div className="mb-4">
                        <p> e-Mail Id </p>
                        <input type="email" className="form-control" onChange={obj=>pickEmail(obj.target.value)}/>
                    </div>
                    <div className="mb-4">
                        <p> Password </p>
                        <input type="password" className="form-control" onChange={obj=>pickPassword(obj.target.value)}/>
                    </div>
                    <div className="text-center">
                        <button className="btn btn-danger" onClick={loginCheck}> Login </button>
                    </div>
                </div>
                <div className="col-xl-4"></div>
            </div>
        </div>
    )
}
export default Login;