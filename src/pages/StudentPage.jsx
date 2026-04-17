import AddNewIntern from "@/components/AddNewIntern";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function StudentPage() {
  const [open, setOpen]= useState(false)
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const refreshStudents = () => {
    fetch("http://localhost:3000/api/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((error) => console.error("Error fetching students:", error));
  };

  useEffect(() => {
    refreshStudents();
  }, []);

  useEffect(() => {
    if (open === false) {
      refreshStudents();
    }
  }, [open]);

  const handleDelete = (id) => {
    fetch(`http://localhost:3000/api/students/${id}`, { method: "DELETE" })
      .then(() => {
        setStudents((prev) => prev.filter((student) => student._id !== id));
      })
      .catch((error) => console.error("Error deleting student:", error));
  };

  const filteredStudents = students.filter((student) => {
    const term = searchTerm.toLowerCase();
    return (
      student.firstname.toLowerCase().includes(term) ||
      student.lastname.toLowerCase().includes(term) ||
      student.email.toLowerCase().includes(term) ||
      student.class.toLowerCase().includes(term) ||
      (student.phone && student.phone.toLowerCase().includes(term))
    );
  });

  return (
    <div style={{ minHeight: "100vh", padding: "32px 24px", background: "#f3f6fb", fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", display: "grid", gap: 24 }}>
        <header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16, alignItems: "flex-start" }}>
          <div>
            <p style={{ margin: 0, fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase", color: "#4f46e5" }}>
              Student records
            </p>
            <h1 style={{ margin: "12px 0 0", fontSize: 34, color: "#111827" }}>
              Student list
            </h1>
            
              
            <p style={{ margin: "12px 0 0", color: "#4b5563", maxWidth: 680, lineHeight: 1.7 }}>
              Add new student records from the Add Student page, then review them here.
            </p>
          </div>

          {/* <Link
            to="/add-student"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "14px 22px",
              borderRadius: 14,
              background: "#4f46e5",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 700,
              boxShadow: "0 16px 30px rgba(79, 70, 229, 0.2)",
            }}
          >
            + Add new student
          </Link> */}
          <AddNewIntern open={open} setOpen={setOpen}/>
        </header>

        <section style={{ padding: 24, borderRadius: 24, background: "#ffffff", boxShadow: "0 28px 60px rgba(15, 23, 42, 0.08)" }}>
          <div style={{ marginBottom: 24 }}>
            <input
              type="text"
              placeholder="Search/filter students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: 12,
                border: "1px solid #d1d5db",
                fontSize: 16,
                color: "#111827",
                background: "#f9fafb",
              }}
            />
          </div>
          {filteredStudents.length === 0 ? (
            <div style={{ padding: "48px 24px", textAlign: "center", color: "#6b7280" }}>
              <p style={{ margin: 0, fontSize: 20, fontWeight: 600, color: "#111827" }}>
                {searchTerm ? "No students match your search" : "No student records yet"}
              </p>
              <p style={{ margin: "16px auto 0", maxWidth: 560, lineHeight: 1.7 }}>
                {searchTerm
                  ? "Try adjusting your search terms."
                  : "Use the button above to add a new student. Records are saved locally so they appear here after submission."}
              </p>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 720 }}>
                <thead>
                  <tr style={{ background: "#f8fafc", color: "#374151", textAlign: "left", borderBottom: "2px solid #e5e7eb" }}>
                    <th style={{ padding: "16px 12px" }}>Name</th>
                    <th style={{ padding: "16px 12px" }}>Email</th>
                    <th style={{ padding: "16px 12px" }}>Age</th>
                    <th style={{ padding: "16px 12px" }}>Class</th>
                    <th style={{ padding: "16px 12px" }}>Enrollment</th>
                    <th style={{ padding: "16px 12px" }}>Phone</th>
                    <th style={{ padding: "16px 12px" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student._id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                      <td style={{ padding: "16px 12px", color: "#111827" }}>{`${student.firstname} ${student.lastname}`}</td>
                      <td style={{ padding: "16px 12px", color: "#4b5563" }}>{student.email}</td>
                      <td style={{ padding: "16px 12px", color: "#4b5563" }}>{student.Age}</td>
                      <td style={{ padding: "16px 12px", color: "#4b5563" }}>{student.class}</td>
                      <td style={{ padding: "16px 12px", color: "#4b5563" }}>{student.enrollmentDate ? new Date(student.enrollmentDate).toLocaleDateString() : "—"}</td>
                      <td style={{ padding: "16px 12px", color: "#4b5563" }}>{student.phone || "—"}</td>
                      <td style={{ padding: "16px 12px", display: "flex", gap: 8 }}>
                        <Link
                          to={`/add-student?id=${student._id}`}
                          style={{
                            padding: "10px 14px",
                            borderRadius: 12,
                            background: "#2563eb",
                            color: "#fff",
                            textDecoration: "none",
                            fontWeight: 600,
                          }}
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(student._id)}
                          style={{
                            padding: "10px 14px",
                            borderRadius: 12,
                            border: "none",
                            background: "#ef4444",
                            color: "#fff",
                            cursor: "pointer",
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}