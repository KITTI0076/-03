import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import Login from "./Login"; // ตรวจสอบเส้นทางว่าถูกต้อง
import MapComponent from "./MapComponent"; // นำเข้า MapComponent

// Define inline styles for the component
const styles = {
  body: {
    fontFamily: '"TH SarabunPSK", "Sarabun", sans-serif',
    fontSize: "24px",
    lineHeight: 1.8,
    margin: "40px",
    color: "#000",
    fontWeight: "900"
  },
  h2: { textAlign: "center", fontWeight: "bold" },
  h3: { textAlign: "center", fontWeight: "bold" },
  bold: { fontWeight: "900" },
  indent: { marginLeft: "40px", fontWeight: "900" },
  input: {
    fontFamily: '"Sarabun", sans-serif',
    fontSize: "24px",
    padding: "2px 6px",
    margin: "3px 0",
    border: "none",
    borderBottom: "1px solid #000",
    width: "300px",
    fontWeight: "normal"
  },
  textarea: {
    width: "100%",
    height: "100px",
    border: "1px solid #000",
    fontWeight: "normal",
    fontSize: "24px"
  },
  select: {
    display: "block",
    marginBottom: "10px",
    width: "320px",
    fontSize: "14px",
    padding: "4px",
    fontWeight: "normal"
  },
  addButton: {
    marginTop: "10px",
    padding: "6px 12px",
    fontSize: "14px",
    cursor: "pointer"
  }
};

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get filename from query string and store in state
  const initialFilename = new URLSearchParams(location.search).get("filename");
  const [filename, setFilename] = useState(initialFilename);

  // States for all form inputs
  const [budgetYear, setBudgetYear] = useState("");
  const [projectName, setProjectName] = useState("");
  const [leaderName, setLeaderName] = useState("");
  const [leaderPosition, setLeaderPosition] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [strategy, setStrategy] = useState("");
  const [projectCode, setProjectCode] = useState("");
  const [lawYear, setLawYear] = useState("");
  const [selectedMissions, setSelectedMissions] = useState(["", "", ""]); // State for select elements
  const [internalUnits, setInternalUnits] = useState([""]);
  const [externalUnits, setExternalUnits] = useState([""]);
  const [internalUnitCount, setInternalUnitCount] = useState("");
  const [externalUnitCount, setExternalUnitCount] = useState("");
  const [goal, setGoal] = useState("");
  const [targetArea, setTargetArea] = useState("");
  const [indicatorQuant, setIndicatorQuant] = useState("");
  const [indicatorQual, setIndicatorQual] = useState("");
  const [projectStatus, setProjectStatus] = useState([]);
  const [importance, setImportance] = useState("");
  const [objectives, setObjectives] = useState(["", "", "", ""]);
  const [outputs, setOutputs] = useState(["", "", "", ""]);
  const [outcomes, setOutcomes] = useState(["", "", "", ""]);

  // เพิ่ม state สำหรับ lat/lng
  const [lat, setLat] = useState(32.1582615544072);
  const [lng, setLng] = useState(34.89155037133181);

  // Function for array inputs (internal units)
  const handleInternalChange = (index, value) => {
    const newUnits = [...internalUnits];
    newUnits[index] = value;
    setInternalUnits(newUnits);
  };
  const addInternalUnit = () => setInternalUnits([...internalUnits, ""]);

  // Function for array inputs (external units)
  const handleExternalChange = (index, value) => {
    const newUnits = [...externalUnits];
    newUnits[index] = value;
    setExternalUnits(newUnits);
  };
  const addExternalUnit = () => setExternalUnits([...externalUnits, ""]);

  // Functions for array inputs (objectives, outputs, outcomes)
  const handleObjectivesChange = (idx, value) => {
    const arr = [...objectives];
    arr[idx] = value;
    setObjectives(arr);
  };
  const handleOutputsChange = (idx, value) => {
    const arr = [...outputs];
    arr[idx] = value;
    setOutputs(arr);
  };
  const handleOutcomesChange = (idx, value) => {
    const arr = [...outcomes];
    arr[idx] = value;
    setOutcomes(arr);
  };

  // Function for select elements
  const handleMissionChange = (index, value) => {
    const newMissions = [...selectedMissions];
    newMissions[index] = value;
    setSelectedMissions(newMissions);
  };

  // Function for project status checkboxes
  const handleProjectStatus = (e) => {
    const { value, checked } = e.target;
    setProjectStatus((prev) =>
      checked ? [...prev, value] : prev.filter((v) => v !== value)
    );
  };

  // Function to save or update data
  const handleSaveOrUpdate = async () => {
    let currentFilename = filename; // Use the filename from state
    if (!currentFilename) {
      // Generate filename automatically if not provided (e.g., for new projects)
      currentFilename = `${projectName || "project"}_${Date.now()}`;
      setFilename(currentFilename); // Update filename state with the newly generated name
    }

    const data = {
      budgetYear,
      projectName,
      leaderName,
      leaderPosition,
      department,
      phone,
      email,
      strategy,
      projectCode,
      lawYear,
      selectedMissions, // Include selected missions in data
      internalUnits,
      externalUnits,
      internalUnitCount,
      externalUnitCount,
      goal,
      targetArea,
      indicatorQuant,
      indicatorQual,
      projectStatus,
      importance,
      objectives,
      outputs,
      outcomes,
      filename: currentFilename, // Use the generated or existing filename
      lat, // บันทึกค่า lat
      lng // บันทึกค่า lng
    };

    // 1. Save to localStorage first
    const files = JSON.parse(localStorage.getItem("files") || "{}");
    files[currentFilename] = JSON.stringify(data);
    localStorage.setItem("files", JSON.stringify(files));

    // 2. Send data to the Database (Backend)
    try {
      const res = await axios.post("http://localhost:3000/api/projects", data);
      if (res.data.success) {
        // TODO: Replace alert() with a custom modal or message box for better UX
        alert("บันทึกข้อมูลลงฐานข้อมูลเรียบร้อยแล้ว");
        navigate("/files", { replace: true });
      } else {
        // TODO: Replace alert() with a custom modal or message box for better UX
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
      }
    } catch (err) {
      console.error("Error connecting to server or saving data:", err);
      // TODO: Replace alert() with a custom modal or message box for better UX
      alert("เกิดข้อผิดพลาดในการเชื่อมต่อกับเซิร์ฟเวอร์");
    }
  };

  // Function to clear all form states (for new project creation)
  const clearForm = () => {
    setBudgetYear("");
    setProjectName("");
    setLeaderName("");
    setLeaderPosition("");
    setDepartment("");
    setPhone("");
    setEmail("");
    setStrategy("");
    setProjectCode("");
    setLawYear("");
    setSelectedMissions(["", "", ""]);
    setInternalUnits([""]);
    setExternalUnits([""]);
    setInternalUnitCount("");
    setExternalUnitCount("");
    setGoal("");
    setTargetArea("");
    setIndicatorQuant("");
    setIndicatorQual("");
    setProjectStatus([]);
    setImportance("");
    setObjectives(["", "", "", ""]);
    setOutputs(["", "", "", ""]);
    setOutcomes(["", "", "", ""]);
    setLat(32.1582615544072); // Reset lat to default
    setLng(34.89155037133181); // Reset lng to default
  };

  // Load existing data if filename is present, or clear form for new entry
  useEffect(() => {
    // Update filename state if location.search (URL query parameters) changes
    const newFilenameFromUrl = new URLSearchParams(location.search).get("filename");
    if (newFilenameFromUrl !== filename) {
        setFilename(newFilenameFromUrl);
    }

    if (filename) {
      const files = JSON.parse(localStorage.getItem("files") || "{}");
      const raw = files[filename];
      if (raw) {
        try {
          const data = JSON.parse(raw);
          setBudgetYear(data.budgetYear || "");
          setProjectName(data.projectName || "");
          setLeaderName(data.leaderName || "");
          setLeaderPosition(data.leaderPosition || "");
          setDepartment(data.department || "");
          setPhone(data.phone || "");
          setEmail(data.email || "");
          setStrategy(data.strategy || "");
          setProjectCode(data.projectCode || "");
          setLawYear(data.lawYear || "");
          setSelectedMissions(data.selectedMissions || ["", "", ""]); // Load select values
          setInternalUnits(data.internalUnits || [""]);
          setExternalUnits(data.externalUnits || [""]);
          setInternalUnitCount(data.internalUnitCount || "");
          setExternalUnitCount(data.externalUnitCount || "");
          setGoal(data.goal || "");
          setTargetArea(data.targetArea || "");
          setIndicatorQuant(data.indicatorQuant || "");
          setIndicatorQual(data.indicatorQual || "");
          setProjectStatus(data.projectStatus || []);
          setImportance(data.importance || "");
          setObjectives(data.objectives || ["", "", "", ""]);
          setOutputs(data.outputs || ["", "", "", ""]);
          setOutcomes(data.outcomes || ["", "", "", ""]);
          setLat(data.lat || 32.1582615544072); // Load lat
          setLng(data.lng || 34.89155037133181); // Load lng
        } catch (e) {
          console.error("Error parsing file data from localStorage:", e);
          // If there's a parsing error, clear the form
          clearForm();
        }
      } else {
        // If file not found in localStorage, clear the form
        clearForm();
      }
    } else {
      // If no filename in URL (new entry), clear the form
      clearForm();
    }
  }, [filename, location.search]); // Re-run effect when filename or URL query changes

  // Check login status
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userType = localStorage.getItem("userType");

  // If not logged in and not a guest, redirect to Login component
  if (!isLoggedIn && userType !== "guest") {
    return <Login />;
  }

  // Get logged-in user's name
  const loginUser = localStorage.getItem("loginUser");

  return (
    <div style={styles.body}>
      {/* Logout button and user info */}
      <div style={{
        position: "fixed",
        top: 20,
        right: 30,
        zIndex: 999,
        display: "flex",
        alignItems: "center",
        gap: 12
      }}>
        <span style={{
          background: "#1976d2",
          color: "#fff",
          padding: "6px 16px",
          borderRadius: "8px",
          fontSize: 16,
          fontWeight: "bold"
        }}>
          👤 {loginUser} {userType === "guest" && "(ผู้เข้าใช้ทั่วไป)"}
        </span>
        <button
          onClick={() => {
            localStorage.removeItem("isLoggedIn");
            localStorage.removeItem("loginUser");
            localStorage.removeItem("userType");
            // Use navigate to change page instead of full reload
            navigate("/login"); // Go to login page or home page
          }}
          style={{
            background: "#f44336",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "8px 18px",
            fontSize: 16,
            cursor: "pointer"
          }}
        >
          ออกจากระบบ
        </button>
      </div>

      {/* Button to navigate to file list page */}
      <button
        onClick={() => {
          if (userType === "guest") {
            // Guests should be redirected to login if they try to access files directly
            navigate("/login"); 
            return;
          }
          navigate("/files");
        }}
        style={{
          marginBottom: 16,
          background: "#1976d2",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          padding: "8px 18px",
          fontSize: 18,
          cursor: "pointer"
        }}
      >
        ไปหน้ารายชื่อไฟล์
      </button>
      <h2 style={styles.h2}>แบบฟอร์มการจัดทำข้อเสนอโครงการ (โครงการหลัก)</h2>

      <h3 style={styles.h3}>
        แผนงานพื้นฐาน : โครงการยุทธศาสตร์มหาวิทยาลัยราชภัฏ<br />
        เพื่อการพัฒนาท้องถิ่น มหาวิทยาลัยราชภัฏเลย ประจำปีงบประมาณ&nbsp;
        <input
          type="text"
          placeholder="พ.ศ."
          style={{ ...styles.input, width: "80px", display: "inline-block" }}
          value={budgetYear}
          onChange={e => setBudgetYear(e.target.value)}
        />
      </h3>
      <hr />

      <p>
        <span style={styles.bold}>1. ชื่อโครงการ :</span>
        <input
          type="text"
          placeholder="ระบุชื่อโครงการ"
          style={styles.input}
          value={projectName}
          onChange={e => setProjectName(e.target.value)}
        />
      </p>

      <div style={styles.indent}>
        หัวหน้าโครงการ ชื่อ-นามสกุล{" "}
        <input
          type="text"
          placeholder="ชื่อ-นามสกุล"
          style={styles.input}
          value={leaderName}
          onChange={e => setLeaderName(e.target.value)}
        />{" "}
        ตำแหน่ง{" "}
        <input
          type="text"
          placeholder="ตำแหน่ง"
          style={styles.input}
          value={leaderPosition}
          onChange={e => setLeaderPosition(e.target.value)}
        />
        <br />
        คณะ/สำนัก/ศูนย์/สถาบัน{" "}
        <input
          type="text"
          placeholder="ชื่อหน่วยงาน"
          style={styles.input}
          value={department}
          onChange={e => setDepartment(e.target.value)}
        />
        <br />
        โทรศัพท์{" "}
        <input
          type="text"
          placeholder="เบอร์โทรศัพท์"
          style={styles.input}
          value={phone}
          onChange={e => setPhone(e.target.value)}
        />{" "}
        E-mail :{" "}
        <input
          type="email"
          placeholder="example@email.com"
          style={styles.input}
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <br />
        ยุทธศาสตร์ที่{" "}
        <input
          type="text"
          placeholder="เช่น 1. การพัฒนาท้องถิ่น"
          style={styles.input}
          value={strategy}
          onChange={e => setStrategy(e.target.value)}
        />
      </div>

      <p>
        <span style={styles.bold}>หมายเลขโครงการ</span>{" "}
        <input
          type="text"
          placeholder="กรอกหมายเลขโครงการ"
          style={styles.input}
          value={projectCode}
          onChange={e => setProjectCode(e.target.value)}
        />
      </p>

      <p>
        ความเชื่อมโยงพันธกิจตามพระราชบัญญัติมหาวิทยาลัยราชภัฏ พ.ศ.
        <input
          type="text"
          placeholder=""
          style={{ ...styles.input, width: "60px" }}
          value={lawYear}
          onChange={e => setLawYear(e.target.value)}
        />{" "}
        มาตรา 7 ในการดำเนินงานเพื่อให้<br />
        บรรลุวัตถุประสงค์ตามมาตรา 7 ให้กำหนดกิจกรรม/กระบวนการของมหาวิทยาลัย ดังต่อไปนี้
      </p>

      <p style={styles.indent}>
        (เลือกตามสอดคล้องกับมาตรา 8 ได้มากกว่า 1 รายการ)
      </p>

      {[...Array(3)].map((_, i) => (
        <select
          key={i}
          style={{ ...styles.select, marginLeft: "40px" }}
          value={selectedMissions[i]} // Bind value to state
          onChange={e => handleMissionChange(i, e.target.value)} // Handle changes
        >
          <option value="">-- กรุณาเลือกรายการที่เกี่ยวข้องกับโครงการ --</option>
          <option value="1">ข้อ 1 ความเป็นเลิศทางวิชาการ</option>
          <option value="2">ข้อ 2 ผลิตบัณฑิต</option>
          <option value="3">ข้อ 3 วัฒนธรรมท้องถิ่น</option>
          <option value="4">ข้อ 4 สร้างความเข้มแข็งของผู้ป่าชุมชน</option>
          <option value="5">ข้อ 5 ผลิตและพัฒนาครู</option>
          <option value="6">ข้อ 6 ประสานความร่วมมือระหว่างชุมชน/ อปท./องค์กรอื่น</option>
          <option value="7">ข้อ 7 พัฒนาเทคโนโลยีที่เหมาะสมกับท้องถิ่น</option>
          <option value="8">ข้อ 8 ศึกษา วิจัย สืบสาน โครงการพระราชดำาริ</option>
        </select>
      ))}

      <p>
        <span style={styles.bold}>
          2. หน่วยงานที่รับผิดชอบ และร่วมบูรณาการ
        </span>
      </p>

      <div style={styles.indent}>
        <p>
          <span style={styles.bold}>
            2.1 หน่วยงานร่วมบูรณาการภายในมหาวิทยาลัยราชภัฏเลย จำนวน{" "}
          </span>
          <input
            type="text"
            placeholder=""
            style={styles.input}
            value={internalUnitCount}
            onChange={e => setInternalUnitCount(e.target.value)}
          />
          หน่วยงาน
        </p>

        <ol style={{ ...styles.indent, listStyleType: "decimal" }}>
          {internalUnits.map((unit, i) => (
            <li key={i}>
              <input
                type="text"
                placeholder={`หน่วยงานภายใน ${i + 1}`}
                style={styles.input}
                value={unit}
                onChange={e => handleInternalChange(i, e.target.value)}
              />
            </li>
          ))}
        </ol>
        <button onClick={addInternalUnit} style={styles.addButton}>
          + เพิ่มหน่วยงานภายใน
        </button>

        <p>
          <span style={styles.bold}>
            2.2 หน่วยงานร่วมบูรณาการภายนอกมหาวิทยาลัยราชภัฏเลย จำนวน{" "}
          </span>
          <input
            type="text"
            placeholder=""
            style={styles.input}
            value={externalUnitCount}
            onChange={e => setExternalUnitCount(e.target.value)}
          />
          หน่วยงาน
        </p>

        <ol style={{ ...styles.indent, listStyleType: "decimal" }}>
          {externalUnits.map((unit, i) => (
            <li key={i}>
              <input
                type="text"
                placeholder={`หน่วยงานภายนอก ${i + 1}`}
                style={styles.input}
                value={unit}
                onChange={e => handleExternalChange(i, e.target.value)}
              />
            </li>
          ))}
        </ol>
        <button onClick={addExternalUnit} style={styles.addButton}>
          + เพิ่มหน่วยงานภายนอก
        </button>
      </div>

      {/* 4. เป้าหมาย */}
      <div
        style={{
          fontSize: "14px",
          lineHeight: "1.5",
          marginTop: "24px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px"
        }}
      >
        <h2 style={{ fontWeight: "bold" }}>4. เป้าหมาย</h2>
        <textarea
          style={{
            width: "100%",
            marginTop: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            padding: "8px",
            fontSize: "14px"
          }}
          rows={4}
          placeholder="ระบุเป้าหมายของโครงการ..."
          value={goal}
          onChange={e => setGoal(e.target.value)}
        ></textarea>
      </div>

      <p>
        <span style={styles.bold}>5. พื้นที่เป้าหมาย /</span>{" "}
        <input
          type="text"
          placeholder="ระบุพื้นที่ดำเนินโครงการ"
          style={styles.input}
          value={targetArea}
          onChange={e => setTargetArea(e.target.value)}
        />
      </p>

      <div
        style={{
          fontSize: "14px",
          lineHeight: "1.5",
          marginTop: "24px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px"
        }}
      >
        <h2 style={{ fontWeight: "bold" }}>6. ตัวชี้วัด</h2>
        <h2 style={{ fontWeight: "bold" }}>- เชิงปริมาณ</h2>
        <textarea
          style={{
            width: "100%",
            marginTop: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            padding: "8px",
            fontSize: "14px"
          }}
          rows={4}
          placeholder="ระบุตัวชี้วัดเชิงปริมาณ..."
          value={indicatorQuant}
          onChange={e => setIndicatorQuant(e.target.value)}
        ></textarea>
        <h2 style={{ fontWeight: "bold" }}>- เชิงคุณภาพ</h2>
        <textarea
          style={{
            width: "100%",
            marginTop: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            padding: "8px",
            fontSize: "14px"
          }}
          rows={4}
          placeholder="ระบุตัวชี้วัดเชิงคุณภาพ..."
          value={indicatorQual}
          onChange={e => setIndicatorQual(e.target.value)}
        ></textarea>
      </div>

      {/* 7. สถานภาพโครงการ */}
      <div
        style={{
          fontSize: "14px",
          lineHeight: "1.5",
          marginTop: "24px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px"
        }}
      >
        <h2 style={{ fontWeight: "bold" }}>7. สถานภาพโครงการ</h2>
        <div style={{ marginTop: "8px" }}>
          <label style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
            <input
              type="checkbox"
              name="projectStatus"
              value="งานยุทธศาสตร์"
              style={{ marginRight: "8px" }}
              checked={projectStatus.includes("งานยุทธศาสตร์")}
              onChange={handleProjectStatus}
            />
            <span>งานยุทธศาสตร์</span>
          </label>
          <label style={{ display: "flex", alignItems: "center" }}>
            <input
              type="checkbox"
              name="projectStatus"
              value="งานพื้นฐาน/งานประจำ/งานตามภารกิจ"
              style={{ marginRight: "8px" }}
              checked={projectStatus.includes("งานพื้นฐาน/งานประจำ/งานตามภารกิจ")}
              onChange={handleProjectStatus}
            />
            <span>งานพื้นฐาน/งานประจำ/งานตามภารกิจ</span>
          </label>
        </div>
      </div>

      {/* 8. ความสำคัญของโครงการ/หลักการและเหตุผล */}
      <div
        style={{
          fontSize: "14px",
          lineHeight: "1.5",
          marginTop: "24px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px"
        }}
      >
        <h2 style={{ fontWeight: "bold" }}>8. ความสำคัญของโครงการ/หลักการและเหตุผล</h2>
        <textarea
          style={{
            width: "100%",
            marginTop: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            padding: "8px",
            fontSize: "14px"
          }}
          rows={4}
          placeholder="ความสำคัญของโครงการ/หลักการและเหตุผล..."
          value={importance}
          onChange={e => setImportance(e.target.value)}
        ></textarea>
      </div>

      {/* 9. วัตถุประสงค์ของโครงการ */}
      <div
        style={{
          fontSize: "14px",
          lineHeight: "1.5",
          marginTop: "24px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px"
        }}
      >
        <h2 style={{ fontWeight: "bold" }}>9. วัตถุประสงค์ของโครงการ</h2>
        <ol>
          {objectives.map((obj, idx) => (
            <li key={idx}>
              <input
                type="text"
                placeholder={`9.${idx + 1} _______________________________`}
                style={styles.input}
                value={obj}
                onChange={e => handleObjectivesChange(idx, e.target.value)}
              />
            </li>
          ))}
        </ol>
      </div>

      {/* 10. ผลผลิตโครงการ (Output) */}
      <div
        style={{
          fontSize: "14px",
          lineHeight: "1.5",
          marginTop: "24px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px"
        }}
      >
        <h2 style={{ fontWeight: "bold" }}>10. ผลผลิตโครงการ (Output) </h2>
        <ol>
          {outputs.map((out, idx) => (
            <li key={idx}>
              <input
                type="text"
                placeholder={`10.${idx + 1} _______________________________`}
                style={styles.input}
                value={out}
                onChange={e => handleOutputsChange(idx, e.target.value)}
              />
            </li>
          ))}
        </ol>
      </div>

      {/* 11. ผลลัพธ์โครงการ (Outcome) */}
      <div
        style={{
          fontSize: "14px",
          lineHeight: "1.5",
          marginTop: "24px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "16px"
        }}
      >
        <h2 style={{ fontWeight: "bold" }}>11. ผลลัพธ์โครงการ (Outcome)</h2>
        <ol>
          {outcomes.map((out, idx) => (
            <li key={idx}>
              <input
                type="text"
                placeholder={`11.${idx + 1} _______________________________`}
                style={styles.input}
                value={out}
                onChange={e => handleOutcomesChange(idx, e.target.value)}
              />
            </li>
          ))}
        </ol>
      </div>

      {/* แสดงแผนที่ Google Map ข้างล่างสุด */}
      <div style={{ margin: "40px 0" }}>
        <MapComponent lat={lat} setLat={setLat} lng={lng} setLng={setLng} />
      </div>

      {/* Edit Data button (only for admin) */}
      {userType === "admin" && (
        <button
          onClick={() => {
            handleSaveOrUpdate();
          }}
          style={{
            position: "fixed",
            left: "30px",
            bottom: "10px",
            background: "#ffb300",
            color: "#000",
            border: "none",
            borderRadius: "14px",
            padding: "6px 16px",
            fontSize: "18px",
            fontWeight: "bold",
            boxShadow: "0 2px 8px rgba(255,179,0,0.2)",
            cursor: "pointer",
            zIndex: 1000
          }}
        >
          แก้ไขข้อมูล
        </button>
      )}

      <SaveButton
        onSave={handleSaveOrUpdate}
        label={filename ? "อัปเดท" : "บันทึก"}
      />
    </div>
  );
}

// Save/Update Button component
function SaveButton({ onSave, label = "บันทึก" }) {
  useEffect(() => {
    // This resize event listener seems unrelated to the button directly.
    // If it's not used, it can be safely removed.
    const handleResize = () => {}; 
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []); // Empty dependency array means it runs once on mount/unmount
  
  return (
    <button
      style={{
        position: "fixed",
        right: "30px",
        bottom: "10px",
        background: "#2196f3",
        color: "#fff",
        border: "none",
        borderRadius: "14px",
        padding: "6px 16px",
        fontSize: "18px",
        fontWeight: "bold",
        boxShadow: "0 2px 8px rgba(33,150,243,0.2)",
        cursor: "pointer",
        zIndex: 1000
      }}
      onClick={onSave}
    >
      💾 {label}
    </button>
  );
}

export default App;
