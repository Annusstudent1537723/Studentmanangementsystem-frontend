import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ name: "", age: "", course: "" });
  const [search, setSearch] = useState("");

  const API_URL = "http://localhost:5000/students";

  // Data Fetch Karna
  const fetchStudents = async () => {
    try {
      const res = await axios.get(`${API_URL}?search=${search}`);
      setStudents(res.data);
    } catch (err) {
      console.error("Backend error!");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [search]); // Search change hote hi list update hogi

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.age || !formData.course) return;
    
    try {
      await axios.post(API_URL, formData);
      setFormData({ name: "", age: "", course: "" }); // Reset form
      fetchStudents();
      alert("Student Registered!");
    } catch (err) {
      alert("Error saving data");
    }
  };

  const deleteStudent = async (id) => {
    if(window.confirm("Delete this student?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchStudents();
    }
  };

  return (
    <div style={styles.container}>
      {/* SECTION 1: REGISTRATION FORM (Login Type) */}
      <div style={styles.loginCard}>
        <h2 style={styles.header}>🎓 Student Entry</h2>
        <form onSubmit={handleSubmit}>
          <input 
            style={styles.input} 
            placeholder="Student Full Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
          <input 
            style={styles.input} 
            type="number" 
            placeholder="Student Age"
            value={formData.age}
            onChange={(e) => setFormData({...formData, age: e.target.value})}
          />
          <select 
            style={styles.input}
            value={formData.course}
            onChange={(e) => setFormData({...formData, course: e.target.value})}
          >
            <option value="">Select Course</option>
            <option value="MERN Stack">MERN Stack</option>
            <option value="Python Data Science">Python Data Science</option>
            <option value="Cyber Security">Cyber Security</option>
          </select>
          <button style={styles.submitBtn} type="submit">Register Student</button>
        </form>
      </div>

      {/* SECTION 2: SEARCH & LIST */}
      <div style={styles.listCard}>
        <div style={styles.listHeader}>
          <h3>Student Database</h3>
          <input 
            style={styles.searchBar} 
            placeholder="🔍 Search name or course..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <table style={styles.table}>
          <thead>
            <tr style={styles.thRow}>
              <th>Name</th>
              <th>Age</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id} style={styles.tr}>
                <td>{s.name}</td>
                <td>{s.age}</td>
                <td><span style={styles.badge}>{s.course}</span></td>
                <td>
                  <button onClick={() => deleteStudent(s._id)} style={styles.delBtn}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {students.length === 0 && <p style={{textAlign:'center', padding:'20px'}}>No records found.</p>}
      </div>
    </div>
  );
}

const styles = {
  container: { backgroundColor: "#f0f2f5", minHeight: "100vh", padding: "40px", fontFamily: 'Arial' },
  loginCard: { backgroundColor: "white", padding: "30px", borderRadius: "12px", maxWidth: "400px", margin: "0 auto 40px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" },
  header: { textAlign: "center", color: "#1a73e8", marginBottom: "20px" },
  input: { width: "100%", padding: "12px", marginBottom: "15px", borderRadius: "6px", border: "1px solid #ddd", boxSizing: "border-box" },
  submitBtn: { width: "100%", padding: "12px", backgroundColor: "#1a73e8", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" },
  
  listCard: { backgroundColor: "white", padding: "20px", borderRadius: "12px", maxWidth: "900px", margin: "0 auto", boxShadow: "0 5px 15px rgba(0,0,0,0.05)" },
  listHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" },
  searchBar: { padding: "10px", width: "250px", borderRadius: "20px", border: "1px solid #ccc", outline: "none" },
  
  table: { width: "100%", borderCollapse: "collapse" },
  thRow: { textAlign: "left", borderBottom: "2px solid #eee", color: "#666" },
  tr: { borderBottom: "1px solid #fafafa" },
  badge: { backgroundColor: "#e8f0fe", color: "#1a73e8", padding: "4px 10px", borderRadius: "12px", fontSize: "12px" },
  delBtn: { backgroundColor: "#ff4d4d", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }
};

export default App;