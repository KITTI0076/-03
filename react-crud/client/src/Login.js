import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // เพิ่ม state สำหรับข้อผิดพลาด
  const navigate = useNavigate();

  const handleLogin = e => {
    e.preventDefault();
    setError(""); // ล้างข้อผิดพลาดเก่าก่อนลอง Login ใหม่

    // **คำเตือน:** การตรวจสอบชื่อผู้ใช้และรหัสผ่านแบบ Hardcoded นี้ไม่ปลอดภัยสำหรับ Production
    // คุณควรเชื่อมต่อกับ Backend Server สำหรับการยืนยันตัวตนที่ปลอดภัยกว่า
    if (username === "admin" && password === "1234") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userType", "admin");
      localStorage.setItem("loginUser", username);
      navigate("/files");
    } else {
      setError("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง"); // แสดงข้อผิดพลาดใน UI
    }
  };

  const handleGuestLogin = () => {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("loginUser", "guest");
    localStorage.setItem("userType", "guest");
    navigate("/files");
  };

  return (
    <div style={{ maxWidth: 400, margin: "80px auto", padding: 32, boxShadow: "0 2px 8px #ccc", borderRadius: 12 }}>
      <h2>เข้าสู่ระบบ</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="ชื่อผู้ใช้"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{ width: "100%", marginBottom: 12, padding: 8, fontSize: 18, borderRadius: 4, border: "1px solid #ccc" }}
          required // เพิ่ม required เพื่อให้เบราว์เซอร์ช่วยตรวจสอบ
        />
        <input
          type="password"
          placeholder="รหัสผ่าน"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ width: "100%", marginBottom: 12, padding: 8, fontSize: 18, borderRadius: 4, border: "1px solid #ccc" }}
          required // เพิ่ม required เพื่อให้เบราว์เซอร์ช่วยตรวจสอบ
        />
        {error && <p style={{ color: "red", marginBottom: 12 }}>{error}</p>} {/* แสดงข้อผิดพลาดที่นี่ */}
        <button 
          type="submit" 
          style={{ width: "100%", padding: 10, fontSize: 18, background: "#d21919", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}
        >
          เข้าสู่ระบบ
        </button>
      </form>
      <button
        onClick={handleGuestLogin}
        style={{
          width: "100%",
          marginTop: 16,
          padding: 10,
          fontSize: 18,
          background: "#1976d2",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          cursor: "pointer"
        }}
      >
        เข้าสู่ระบบผู้เข้าใช้ทั่วไป
      </button>
    </div>
  );
}