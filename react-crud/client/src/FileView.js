import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

export default function FileView() {
  const { filename } = useParams();
  const navigate = useNavigate();

  // อ่านข้อมูลจาก localStorage
  const files = JSON.parse(localStorage.getItem("files") || "{}");
  let data = null;
  try {
    data = files[filename] ? JSON.parse(files[filename]) : null;
  } catch {
    data = null;
  }

  function parseArray(val) {
    if (Array.isArray(val)) return val;
    if (typeof val === "string") {
      try {
        const arr = JSON.parse(val);
        return Array.isArray(arr) ? arr : [];
      } catch {
        return [];
      }
    }
    return [];
  }

  const handleBack = () => {
    navigate(-1);
  };

  const handleHome = () => {
    navigate('/');
  };

  // เพิ่ม useEffect สำหรับแสดงแผนที่ (OpenStreetMap/Leaflet)
  useEffect(() => {
    let leafletCss, script;
    // โหลด Leaflet ถ้ายังไม่มี
    if (data && data.lat && data.lng && !window.L) {
      leafletCss = document.createElement("link");
      leafletCss.rel = "stylesheet";
      leafletCss.href = "https://unpkg.com/leaflet/dist/leaflet.css";
      document.head.appendChild(leafletCss);

      script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet/dist/leaflet.js";
      script.async = true;
      script.onload = () => {
        if (document.getElementById("fileview-map")) {
          if (window._fileviewMap) window._fileviewMap.remove();
          window._fileviewMap = window.L.map("fileview-map").setView([data.lat, data.lng], 13);
          window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          }).addTo(window._fileviewMap);
          window.L.marker([data.lat, data.lng]).addTo(window._fileviewMap);
        }
      };
      document.body.appendChild(script);
    } else if (data && data.lat && data.lng && window.L && document.getElementById("fileview-map")) {
      if (window._fileviewMap) window._fileviewMap.remove();
      window._fileviewMap = window.L.map("fileview-map").setView([data.lat, data.lng], 13);
      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(window._fileviewMap);
      window.L.marker([data.lat, data.lng]).addTo(window._fileviewMap);
    }
    // cleanup
    return () => {
      if (window._fileviewMap) {
        window._fileviewMap.remove();
        window._fileviewMap = null;
      }
      if (leafletCss) document.head.removeChild(leafletCss);
      if (script) document.body.removeChild(script);
    };
  }, [data]);

  if (!data) {
    return (
      <div style={{ padding: 20 }}>
        <button onClick={handleHome} style={{ marginLeft: 8, marginBottom: 16 }}>กลับไปหน้าแบบฟอร์ม</button>
        <h1>ดูไฟล์: {filename}</h1>
        <p>ไม่พบข้อมูลหรือข้อมูลผิดรูปแบบ</p>
        <Link to="/files">กลับไปหน้ารายชื่อไฟล์</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, fontFamily: 'Tahoma, sans-serif', fontSize: 18 }}>
      <button onClick={() => navigate("/files")} style={{ marginLeft: 8, marginBottom: 16 }}>กลับไปหน้ารายชื่อไฟล์</button>
      <h1>ดูไฟล์: {filename}</h1>

      {/* ข้อมูลโครงการ */}
      <h2 style={{ marginTop: 32, color: "#1976d2" }}> ข้อมูลโครงการ</h2>
      <table style={{ width: "100%", maxWidth: 700, borderCollapse: "collapse", background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: 32 }}>
        <tbody>
          <tr>
            <th style={thStyleMain}>ชื่อโครงการ</th>
            <td style={tdStyle}>{data.projectName || "-"}</td>
          </tr>
          <tr>
            <th style={thStyle}>ปีงบประมาณ</th>
            <td style={tdStyle}>{data.budgetYear || "-"}</td>
          </tr>
        </tbody>
      </table>

      {/* หัวหน้าโครงการ */}
      <h2 style={{ marginTop: 32, color: "#1976d2" }}> หัวหน้าโครงการ</h2>
      <table style={{ width: "100%", maxWidth: 700, borderCollapse: "collapse", background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: 32 }}>
        <tbody>
          <tr>
            <th style={thStyle}>ชื่อหัวหน้าโครงการ</th>
            <td style={tdStyle}>{data.leaderName || "-"}</td>
          </tr>
          <tr>
            <th style={thStyle}>ตำแหน่ง</th>
            <td style={tdStyle}>{data.leaderPosition || "-"}</td>
          </tr>
          <tr>
            <th style={thStyle}>คณะ/สำนัก/ศูนย์/สถานี</th>
            <td style={tdStyle}>{data.department || "-"}</td>
          </tr>
          <tr>
            <th style={thStyle}>โทรศัพท์</th>
            <td style={tdStyle}>{data.phone || "-"}</td>
          </tr>
          <tr>
            <th style={thStyle}>Email</th>
            <td style={tdStyle}>{data.email || "-"}</td>
          </tr>
        </tbody>
      </table>

      {/* รายละเอียดโครงการ */}
      <h2 style={{ marginTop: 32, color: "#1976d2" }}> รายละเอียดโครงการ</h2>
      <table style={{ width: "100%", maxWidth: 700, borderCollapse: "collapse", background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: 32 }}>
        <tbody>
          <tr>
            <th style={thStyle}>ยุทธศาสตร์ที่</th>
            <td style={tdStyle}>{data.strategy || "-"}</td>
          </tr>
          <tr>
            <th style={thStyle}>หมายเลขโครงการ</th>
            <td style={tdStyle}>{data.projectCode || "-"}</td>
          </tr>
          <tr>
            <th style={thStyle}>ปี พ.ร.บ.</th>
            <td style={tdStyle}>{data.lawYear || "-"}</td>
          </tr>
          <tr>
            <th style={thStyle}>สถานภาพโครงการ</th>
            <td style={tdStyle}>
              {(parseArray(data.projectStatus).length > 0)
                ? parseArray(data.projectStatus).join(", ")
                : "-"}
            </td>
          </tr>
          <tr>
            <th style={thStyle}>เป้าหมาย</th>
            <td style={tdStyle}>{data.goal || "-"}</td>
          </tr>
          <tr>
            <th style={thStyle}>พื้นที่เป้าหมาย</th>
            <td style={tdStyle}>{data.targetArea || "-"}</td>
          </tr>
          <tr>
            <th style={thStyle}>ตัวชี้วัดเชิงปริมาณ</th>
            <td style={tdStyle}>{data.indicatorQuant || "-"}</td>
          </tr>
          <tr>
            <th style={thStyle}>ตัวชี้วัดเชิงคุณภาพ</th>
            <td style={tdStyle}>{data.indicatorQual || "-"}</td>
          </tr>
          <tr>
            <th style={thStyle}>ความสำคัญของโครงการ</th>
            <td style={tdStyle}>{data.importance || "-"}</td>
          </tr>
          <tr>
            <th style={thStyle}>วัตถุประสงค์ของโครงการ</th>
            <td style={tdStyle}>
              <ol style={{ margin: 0, paddingLeft: 20 }}>
                {parseArray(data.objectives).map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ol>
            </td>
          </tr>
          <tr>
            <th style={thStyle}>ผลผลิตโครงการ (Output)</th>
            <td style={tdStyle}>
              <ol style={{ margin: 0, paddingLeft: 20 }}>
                {parseArray(data.outputs).map((out, idx) => (
                  <li key={idx}>{out}</li>
                ))}
              </ol>
            </td>
          </tr>
          <tr>
            <th style={thStyle}>ผลลัพธ์โครงการ (Outcome)</th>
            <td style={tdStyle}>
              <ol style={{ margin: 0, paddingLeft: 20 }}>
                {parseArray(data.outcomes).map((out, idx) => (
                  <li key={idx}>{out}</li>
                ))}
              </ol>
            </td>
          </tr>
        </tbody>
      </table>

      {/* หน่วยงานที่เกี่ยวข้อง */}
      <h2 style={{ marginTop: 32, color: "#1976d2" }}> หน่วยงานที่เกี่ยวข้อง</h2>
      <table style={{ width: "100%", maxWidth: 700, borderCollapse: "collapse", background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: 32 }}>
        <tbody>
          <tr>
            <th style={thStyle}>หน่วยงานที่รับผิดชอบ</th>
            <td style={tdStyle}>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {parseArray(data.internalUnits).map((unit, idx) => (
                  <li key={idx}>{unit}</li>
                ))}
              </ul>
            </td>
          </tr>
          <tr>
            <th style={thStyle}>หน่วยงานร่วม</th>
            <td style={tdStyle}>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {parseArray(data.externalUnits).map((unit, idx) => (
                  <li key={idx}>{unit}</li>
                ))}
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

      {/* ส่วนแสดงแผนที่ดำเนินโครงการ (หลังตารางข้อมูล) */}
      {data.lat && data.lng && (
        <div
          style={{
            margin: "32px 0",
            display: "flex",
            justifyContent: "center"
          }}
        >
          <div
            style={{
              width: 360,
              background: "#f8fafc",
              border: "1px solid #bcd",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(25,118,210,0.06)",
              padding: "18px 18px 8px 18px",
              textAlign: "center"
            }}
          >
            <h2 style={{ color: "#1976d2", marginTop: 0, marginBottom: 12, fontSize: 20 }}>
              พื้นที่ดำเนินโครงการ
            </h2>
            <div
              id="fileview-map"
              style={{
                width: "320px",
                height: "240px",
                margin: "0 auto",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            ></div>
          </div>
        </div>
      )}

      <Link to="/files">กลับไปหน้ารายชื่อไฟล์</Link>
    </div>
  );
}

// สไตล์สำหรับหัวตาราง
const thStyleMain = {
  textAlign: "left",
  background: "#1976d2",
  color: "#fff",
  padding: "10px",
  width: 220,
  border: "1px solid #ccc"
};
const thStyle = {
  textAlign: "left",
  background: "#f0f4f8",
  padding: "10px",
  border: "1px solid #ccc"
};
const tdStyle = {
  padding: "10px",
  border: "1px solid #ccc"
};
