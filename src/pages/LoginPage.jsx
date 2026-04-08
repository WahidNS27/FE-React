import { useState } from "react";
import { Form, Button } from "react-bootstrap";
import AuthCard from "../components/AuthCard";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role_id: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrors({});

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login", formData);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.data));

      Swal.fire({
        icon: "success",
        title: "Login Success",
        text: res.data?.message || "Welcome",
        timer: 2000,
        showConfirmButton: false,
      });

      navigate("/dashboard");
    } catch (error) {
      if (error.response && error.response.status === 422) {
        setErrors(error.response.data);
      } else if (error.response && error.response.status === 401) {
        Swal.fire({
          icon: "warning",
          title: "Login Failed",
          text: error.response.data?.message || "Please check your email or password!",
        });
      }
    }
  };

  return (
    <AuthCard title="Login Form">
      <Form onSubmit={handleLogin}>
        <Form.Group className="mb-3">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" placeholder="Enter your email" name="email" onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Enter your password" name="password" onChange={handleChange} />
        </Form.Group>

        <Button variant="primary" className="w-100" type="submit">
          Login
        </Button>

        <div className="text-center mt-3">
          <small>
            Don't have an account? <Link to="/register">Register</Link>
          </small>
        </div>
      </Form>
    </AuthCard>
  );
}

export default LoginPage;
