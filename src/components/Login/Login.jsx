import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [apiError, setApiError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate(); //route

  const onSubmit = async (data) => {
    setIsLoading(true);
    setApiError("");

    try {
      const response = await axios.post("https://dummyjson.com/auth/login", {
        username: data.username,
        password: data.password,
      });

      console.log("Login successful:", response.data);

      // تخزين التوكن وبيانات اليوزر
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data));

      // تحويل للهوم
      navigate("/home");
    } catch (error) {
      console.error("Login error:", error);

      if (error.response) {
        setApiError(error.response.data.message || "Login failed");
      } else {
        setApiError("Network error");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ backgroundColor: "#f8f9fa" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-6 col-lg-4">
            <div className="card shadow p-4" style={{ borderRadius: "12px" }}>
              <h3 className="text-center mb-3">Login</h3>
              <p
                className="text-center text-muted"
                style={{ fontSize: "14px" }}
              >
                Please login using your account details below.
              </p>

              {apiError && (
                <div className="alert alert-danger" role="alert">
                  {apiError}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)}>
                {/* Email */}
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="username Address"
                    className={`form-control ${errors.username ? "is-invalid" : ""}`}
                    {...register("username", {
                      required: "username is required",
                    })}
                  />
                  {errors.username && (
                    <div className="invalid-feedback">
                      {errors.username.message}
                    </div>
                  )}
                </div>

                {/* Password */}
                <div className="mb-2">
                  <input
                    type="password"
                    placeholder="Password"
                    className={`form-control ${errors.password ? "is-invalid" : ""}`}
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Minimum 6 characters",
                      },
                    })}
                  />
                  {errors.password && (
                    <div className="invalid-feedback">
                      {errors.password.message}
                    </div>
                  )}
                </div>

                <div className="mb-3 text-end">
                  <a
                    href="#"
                    className="text-muted"
                    style={{ fontSize: "13px" }}
                  >
                    Forgot your password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="btn w-100 text-white"
                  style={{
                    backgroundColor: "#FB2E86",
                    borderRadius: "8px",
                    padding: "10px",
                    fontWeight: "bold",
                  }}
                  disabled={isLoading}
                >
                  {isLoading ? "Signing In..." : "Sign In"}
                </button>
              </form>

              <p className="text-center mt-3" style={{ fontSize: "13px" }}>
                Don't have an account?{" "}
                <Link to="/register" className="text-dark fw-bold">
                  Create one
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
