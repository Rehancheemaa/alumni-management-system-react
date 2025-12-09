import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { register } from "../../services/authService";
import { validateEmail, validatePassword } from "../../utils/validators";
import "../../styles/Register.css";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    category: "",
    role: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const adminRoles = [
    { value: "faculty", label: "Faculty Member" },
    { value: "admin", label: "Administrator" },
  ];
  const studentRoles = [
    { value: "alumni", label: "Alumni" },
    { value: "student", label: "Current Student" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    // if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    // if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!validateEmail(formData.email)) newErrors.email = "Invalid email";
    if (!formData.password) newErrors.password = "Password is required";
    else if (!validatePassword(formData.password))
      newErrors.password = "Password does not meet requirements";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    if (!formData.category) newErrors.category = "Select a category";
    if (!formData.role) newErrors.role = "Select a role";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    try {
      const { confirmPassword, category, ...userData } = formData;
      await register(userData);

      toast.success("🎉 Registration successful!");

      if (userData.role === "admin" || userData.role === "faculty") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }
    } catch (error) {
      toast.error("❌ Registration failed! Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-wrapper">
      {/* Left panel */}
<div className="register-hero">
  <h1>Welcome to <span>AlumniConnect</span></h1>
  <p>Join our growing network of students, alumni, faculty, and administrators.</p>
</div>


      {/* Right panel */}
      <div className="register-content">
        <div className="form-box">
          {/* <h2>Create Account</h2>
          <p className="subtitle">
            Already have an account? <Link to="/login">Sign in</Link>
          </p> */}

          <form onSubmit={handleSubmit}>
            {/* <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Enter first name"
                  className={errors.firstName ? "input-error" : ""}
                />
                {errors.firstName && <span className="error">{errors.firstName}</span>}
              </div>

              <div className="form-group">
                <label>Last Name</label>
                <input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Enter last name"
                  className={errors.lastName ? "input-error" : ""}
                />
                {errors.lastName && <span className="error">{errors.lastName}</span>}
              </div>
            </div> */}

            <div className="form-group">
              <label>Email Address</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={errors.email ? "input-error" : ""}
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>

            {/* Category Selection */}
            <div className="form-group">
              <label>Choose Category</label>
              <div className="category-toggle">
                <button
                  type="button"
                  className={`cat-btn ${formData.category === "admin" ? "active" : ""}`}
                  onClick={() => setFormData((p) => ({ ...p, category: "admin", role: "" }))}
                >
                  Admin
                </button>
                <button
                  type="button"
                  className={`cat-btn ${formData.category === "student" ? "active" : ""}`}
                  onClick={() => setFormData((p) => ({ ...p, category: "student", role: "" }))}
                >
                  Student / Other
                </button>
              </div>
              {errors.category && <span className="error">{errors.category}</span>}
            </div>

            {formData.category && (
              <div className="form-group">
                <label>Select Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className={errors.role ? "input-error" : ""}
                >
                  <option value="">-- Select Role --</option>
                  {(formData.category === "admin" ? adminRoles : studentRoles).map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
                {errors.role && <span className="error">{errors.role}</span>}
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label>Password</label>
                <input
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  className={errors.password ? "input-error" : ""}
                />
              </div>

              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  className={errors.confirmPassword ? "input-error" : ""}
                />
              </div>
            </div>

            <button type="submit" disabled={isLoading} className="btn-submit">
              {isLoading ? "Creating Account..." : "Create Account"}
            </button>

            <p className="terms">
              By signing up, you agree to our{" "}
              <Link to="/terms">Terms</Link> and{" "}
              <Link to="/privacy">Privacy Policy</Link>.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
