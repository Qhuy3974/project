import React, { useState } from "react";
import "../../public/assets/style/register.css";
import "animate.css";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [phoneNum, setPhoneNum] = useState("");
  const [role, setRole] = useState("customer"); // mặc định customer
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/customers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: fullName,
          email,
          password,
          address,
          phone_number: phoneNum,
          role,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("🎉 Đăng ký thành công!");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setMessage(data.message || "❌ Đăng ký thất bại!");
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("⚠️ Có lỗi xảy ra, vui lòng thử lại!");
    }
  };

  return (
    <div className="register-form">
      <form
        className="form-container container animate__animated animate__fadeIn"
        onSubmit={handleRegister}
      >
        <h2 className="register-title">Register</h2>

        <div className="register-content">
          <input
            placeholder="Full name"
            value={fullName}
            required
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>

        <div className="register-content">
          <input
            placeholder="Email"
            type="email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="register-content">
          <input
            placeholder="Password"
            type="password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="register-content">
          <input
            placeholder="Address"
            value={address}
            required
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <div className="register-content">
          <input
            placeholder="Phone number"
            value={phoneNum}
            required
            onChange={(e) => setPhoneNum(e.target.value)}
          />
        </div>

        {/* Radio chọn role - tách riêng, không dùng register-content */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "20px",
            gap: "60px",
          }}
        >
          <label style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
            <input
              type="radio"
              name="role"
              value="customer"
              checked={role === "customer"}
              onChange={(e) => setRole(e.target.value)}
              style={{
                width: "18px",
                height: "18px",
                marginRight: "8px",
                transform: "scale(1.2)",
              }}
            />
            Customer
          </label>
          <label style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
            <input
              type="radio"
              name="role"
              value="lawyer"
              checked={role === "lawyer"}
              onChange={(e) => setRole(e.target.value)}
              style={{
                width: "18px",
                height: "18px",
                marginRight: "8px",
                transform: "scale(1.2)",
              }}
            />
            Lawyer
          </label>
        </div>

        <div className="sub-btn d-flex justify-content-center align-items-center">
          <button
            className="button1 mx-2"
            type="button"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
          <button className="button2 mx-2" type="submit">
            Register
          </button>
        </div>

        {message && (
          <p style={{ marginTop: "15px", textAlign: "center", color: "red" }}>
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
