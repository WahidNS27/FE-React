import React from "react";
import {Form, Button} from "react-bootstrap";
import AuthCard from "../components/AuthCard";
import { Link } from "react-router-dom";

function LoginPage() {
    return (
        <AuthCard title="Login Form">
            <Form >
                <Form.Group className="mb-3">
                    <Form.Label className="form-label">Email address</Form.Label>
                    <Form.Control type="email" placeholder="Enter your email"></Form.Control>
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label className="form-label">Password</Form.Label>
                    <Form.Control type="password" placeholder="Enter your password"></Form.Control>
                </Form.Group>
                <Button variant="primary" className="w-100" type="submit">
                    Login
                </Button>

                <div className="text-center">
                    <small>
                        Dont have an account?{""}
                    <Link to="/register">Register</Link>
                    </small>
                </div>
            </Form>
        </AuthCard>
    );
};

export default LoginPage