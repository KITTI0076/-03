import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function FileList() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [filesData, setFilesData] = useState({});

  useEffect(() => {
    const storedFiles = JSON.parse(localStorage.getItem('files') || '{}');
    setFilesData(storedFiles);
  }, []);

  const fileNames = Object.keys(filesData);

  const filteredFileNames = fileNames.filter(name =>
    name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (fileName) => {
    if (window.confirm(`ต้องการลบไฟล์ "${fileName}" หรือไม่?`)) {
      const updatedFiles = { ...filesData };
      delete updatedFiles[fileName];
      
      localStorage.setItem('files', JSON.stringify(updatedFiles));
      setFilesData(updatedFiles);
    }
  };

  const loginUser = localStorage.getItem("loginUser") || "";
  const userType = localStorage.getItem("userType") || "";

  const handleGuestLogin = () => {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("loginUser", "guest");
    localStorage.setItem("userType", "guest");
    navigate("/files");
    setMenuOpen(false); 
    console.log("Guest login successful, navigating to /files"); // เพิ่ม console.log
  };

  const handleLoginOrLogout = () => {
    console.log("handleLoginOrLogout called."); // เพิ่ม console.log
    console.log("Current path:", location.pathname); // เพิ่ม console.log

    if (location.pathname === "/user") {
      console.log("Logging out from /user page."); // เพิ่ม console.log
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("loginUser");
      localStorage.removeItem("userType");
      navigate("/login");
    } else {
      console.log("Navigating to /login page."); // เพิ่ม console.log
      navigate("/login");
    }
    setMenuOpen(false); 
  };

  return (
    <div style={{ padding: 20 }}>
      {/* ปุ่มขีดสามขีด (เมนู) */}
      <div style={{ position: "fixed", top: 16, right: 24, zIndex: 999 }}>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "#1976d2",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "8px 12px",
            fontSize: 24,
            cursor: "pointer"
          }}
          aria-label="เมนู"
        >
          &#9776;
        </button>
        {menuOpen && (
          <div style={{
            position: "absolute",
            top: 44,
            right: 0,
            background: "#fff",
            boxShadow: "0 2px 8px #ccc",
            borderRadius: "8px",
            padding: "16px",
            minWidth: "220px"
          }}>
            <div style={{ marginBottom: 12, fontWeight: "bold", color: "#1976d2" }}>
              👤 {loginUser} {userType === "guest" && "(ผู้เข้าใช้ทั่วไป)"}
            </div>
            {userType !== "guest" && (
              <button
                onClick={handleGuestLogin}
                style={{
                  width: "100%",
                  marginBottom: 8,
                  padding: "10px",
                  fontSize: 16,
                  background: "#4caf50",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer"
                }}
              >
                เข้าสู่ระบบผู้เข้าใช้ทั่วไป
              </button>
            )}
            <button
              onClick={handleLoginOrLogout}
              style={{
                width: "100%",
                marginBottom: 8, // ให้มี margin-bottom เพื่อไม่ให้ปุ่มปิดเมนูทับ
                padding: "10px",
                fontSize: 16,
                background: "#1976d2",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                cursor: "pointer"
              }}
            >
              {location.pathname === "/user" ? "ออกจากระบบ" : "เข้าสู่ระบบ"}
            </button>
            <button
              onClick={() => setMenuOpen(false)}
              style={{
                width: "100%",
                padding: "10px",
                fontSize: 16,
                background: "#eee",
                color: "#333",
                border: "none",
                borderRadius: 8,
                cursor: "pointer"
              }}
            >
              ปิดเมนู
            </button>
          </div>
        )}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button
          onClick={() => navigate("/user")}
          style={{
            marginBottom: 0,
            marginTop: 20,
            background: "#1976d2",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "8px 18px",
            fontSize: 18,
            cursor: "pointer"
          }}
        >
          รายชื่อผู้ดำเนินโครงการ
        </button>
      </div>
      <h1>รายชื่อไฟล์ที่บันทึก</h1>
      <input
        type="text"
        placeholder="ค้นหาชื่อไฟล์..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          marginBottom: 20,
          padding: "8px 12px",
          fontSize: 18,
          borderRadius: 8,
          border: "1px solid #bbb",
          width: 320,
          maxWidth: "100%"
        }}
      />
      {filteredFileNames.length === 0 ? (
        <p>ไม่พบไฟล์ที่ตรงกับคำค้นหา</p>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "20px"
        }}>
          {filteredFileNames.map((fileName) => {
            let content = filesData[fileName];
            try {
              const obj = JSON.parse(content);
              content = obj.projectName || JSON.stringify(obj);
            } catch {
              content = content.slice(0, 100);
            }
            return (
              <div
                key={fileName}
                style={{
                  background: "#fff",
                  border: "1px solid #ddd",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  padding: "18px 20px",
                  display: "flex",
                  flexDirection: "column",
                  minHeight: 120,
                  position: "relative"
                }}
              >
                <div style={{ fontWeight: "bold", fontSize: 20, marginBottom: 8 }}>
                  <span
                    style={{ color: "#1976d2", cursor: "pointer", textDecoration: "underline" }}
                    onClick={() => navigate(`/files/${encodeURIComponent(fileName)}`)}
                  >
                    {fileName}
                  </span>
                </div>
                <div style={{ color: "#555", fontSize: 16, marginBottom: 16 }}>
                  {content}
                </div>
                <div style={{ marginTop: "auto", display: "flex", gap: 8 }}>
                  {userType === "admin" && (
                    <>
                      <button
                        onClick={() => navigate(`/?filename=${encodeURIComponent(fileName)}`)}
                        style={{
                          background: "#ffb300",
                          color: "#000",
                          border: "none",
                          borderRadius: "6px",
                          padding: "4px 14px",
                          cursor: "pointer"
                        }}
                      >
                        แก้ไข
                      </button>
                      <button
                        onClick={() => handleDelete(fileName)}
                        style={{
                          background: "#e53935",
                          color: "#fff",
                          border: "none",
                          borderRadius: "6px",
                          padding: "4px 14px",
                          cursor: "pointer"
                        }}
                      >
                        ลบ
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
      {userType === "admin" && (
        <button
          onClick={() => navigate("/")}
          style={{
            position: "fixed",
            left: 32,
            bottom: 32,
            background: "#4caf50",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "12px 28px",
            fontSize: 20,
            boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
            cursor: "pointer",
            zIndex: 1000
          }}
        >
          + เพิ่มข้อมูลโครงการ
        </button>
      )}
    </div>
  );
}