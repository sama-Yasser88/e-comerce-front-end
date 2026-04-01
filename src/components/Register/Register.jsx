import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const [apiError, setApiError] = useState("");
  const [apiSuccess, setApiSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const password = watch("password");

  const onSubmit = async (data) => {
    setIsLoading(true);
    setApiError("");

    setApiSuccess("");
    
    try {
      // استخدام API تجريبي (JSONPlaceholder)
      const response = await axios.post("https://jsonplaceholder.typicode.com/users", {
        name: data.name,
        email: data.email,
        password: data.password,
      });
      
      
      console.log("Registration successful:", response.data);
      setApiSuccess("Registration successful! Redirecting to login...");
      
      // التوجيه لصفحة login بعد 2 ثانية
      setTimeout(() => {
        navigate("/login");
      }, 2000);
      
    } catch (error) {
      console.error("Registration error:", error);
      setApiError("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100" style={{ backgroundColor: "#f8f9fa" }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-6 col-lg-4">
            <div className="card shadow p-4" style={{ borderRadius: "12px" }}>
              <h3 className="text-center mb-3">Create Account</h3>
              <p className="text-center text-muted" style={{ fontSize: "14px" }}>
                Please fill in your details to create an account.
              </p>

              {apiError && (
                <div className="alert alert-danger" role="alert">
                  {apiError}
                </div>
              )}

              {apiSuccess && (
                <div className="alert alert-success" role="alert">
                  {apiSuccess}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)}>
                {/* Full Name */}
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className={`form-control ${errors.name ? "is-invalid" : ""}`}
                    {...register("name", {
                      required: "Full name is required",
                      minLength: {
                        value: 3,
                        message: "Name must be at least 3 characters",
                      },
                    })}
                  />
                  {errors.name && (
                    <div className="invalid-feedback">{errors.name.message}</div>
                  )}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <input
                    type="email"
                    placeholder="Email Address"
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: "Invalid email format",
                      },
                    })}
                  />
                  {errors.email && (
                    <div className="invalid-feedback">{errors.email.message}</div>
                  )}
                </div>

                {/* Password */}
                <div className="mb-3">
                  <input
                    type="password"
                    placeholder="Password"
                    className={`form-control ${errors.password ? "is-invalid" : ""}`}
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters",
                      },
                    })}
                  />
                  {errors.password && (
                    <div className="invalid-feedback">{errors.password.message}</div>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="mb-3">
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    className={`form-control ${errors.confirmPassword ? "is-invalid" : ""}`}
                    {...register("confirmPassword", {
                      required: "Please confirm your password",
                      validate: value => value === password || "Passwords do not match",
                    })}
                  />
                  {errors.confirmPassword && (
                    <div className="invalid-feedback">{errors.confirmPassword.message}</div>
                  )}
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
                  {isLoading ? "Creating Account..." : "Sign Up"}
                </button>
              </form>

              <p className="text-center mt-3" style={{ fontSize: "13px" }}>
                Already have an account?{" "}
                <Link to="/login" className="text-dark fw-bold">
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;