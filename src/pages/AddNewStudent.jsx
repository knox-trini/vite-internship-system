import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

const emptyStudent = {
  firstname: "",
  lastname: "",
  email: "",
  Age: "",
  class: "",
  phone: "",
  address: "",
  enrollmentDate: "",
};



function AddNewStudent() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  
  const [student, setStudent] = useState(() => {
    if (!id) return emptyStudent;
    return emptyStudent;
  });
  
  const [editingId, setEditingId] = useState(id || null);

  useEffect(() => {
    if (!id) return;

    fetch(`http://localhost:3000/api/students/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setStudent(data);
          setEditingId(data._id);
        }
      })
      .catch(() => {
        setEditingId(null);
      });
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setStudent((prev) => ({ ...prev, [name]: value }));
    setFormError("");
  };

  const resetForm = () => {
    setStudent(emptyStudent);
    setFormError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const url = editingId
      ? `http://localhost:3000/api/students/${editingId}`
      : "http://localhost:3000/api/students";
    const method = editingId ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student),
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || data.message || `HTTP error! status: ${res.status}`);
        }
        return data;
      })
      .then((data) => {
        console.log("Student saved:", data);
        resetForm();
        navigate("/student");
      })
      .catch((error) => {
        console.error("Error saving student:", error);
        setFormError(error.message);
        alert(`Failed to save student: ${error.message}`);
      });
  };

  return (
    <div style={{ minHeight: "100vh", padding: "32px 24px", background: "#f3f6fb" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", display: "grid", gap: 24 }}>
        <section
          style={{
            padding: 28,
            borderRadius: 24,
            background: "#ffffff",
            boxShadow: "0 28px 60px rgba(15, 23, 42, 0.08)",
          }}
        >
          <div style={{ marginBottom: 24 }}>
            <p
              style={{
                margin: 0,
                color: "#4f46e5",
                fontSize: 14,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Student registration
            </p>
            <h1 style={{ margin: "12px 0 0", fontSize: 34, lineHeight: 1.05, color: "#111827" }}>
              {editingId ? "Update Student" : "Add New Student"}
            </h1>
            <p style={{ margin: "14px 0 0", color: "#4b5563", lineHeight: 1.75 }}>
              {editingId
                ? "Update the student’s details below and save the record."
                : "Enter the student’s details below to create a new record. This form includes the most important fields for enrollment and contact."}
            </p>
            <Link
              to="/student"
              style={{
                display: "inline-block",
                marginTop: 18,
                color: "#4f46e5",
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              ← Back to student list
            </Link>
          </div>

          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 20 }}>
              <label style={{ display: "grid", gap: 8 }}>
                <span style={{ fontWeight: 600, color: "#111827" }}>First name</span>
                <input
                  type="text"
                  name="firstname"
                  value={student.firstname}
                  onChange={handleChange}
                  placeholder="Jane"
                  required
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    borderRadius: 14,
                    border: "1px solid #d1d5db",
                    fontSize: 16,
                    color: "#111827",
                    background: "#f9fafb",
                  }}
                />
              </label>

              <label style={{ display: "grid", gap: 8 }}>
                <span style={{ fontWeight: 600, color: "#111827" }}>Last name</span>
                <input
                  type="text"
                  name="lastname"
                  value={student.lastname}
                  onChange={handleChange}
                  placeholder="Doe"
                  required
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    borderRadius: 14,
                    border: "1px solid #d1d5db",
                    fontSize: 16,
                    color: "#111827",
                    background: "#f9fafb",
                  }}
                />
              </label>

              <label style={{ display: "grid", gap: 8 }}>
                <span style={{ fontWeight: 600, color: "#111827" }}>Email</span>
                <input
                  type="email"
                  name="email"
                  value={student.email}
                  onChange={handleChange}
                  placeholder="jane.doe@example.com"
                  required
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    borderRadius: 14,
                    border: "1px solid #d1d5db",
                    fontSize: 16,
                    color: "#111827",
                    background: "#f9fafb",
                  }}
                />
              </label>

              <label style={{ display: "grid", gap: 8 }}>
                <span style={{ fontWeight: 600, color: "#111827" }}>Phone</span>
                <input
                  type="tel"
                  name="phone"
                  value={student.phone}
                  onChange={handleChange}
                  placeholder="(555) 123-4567"
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    borderRadius: 14,
                    border: "1px solid #d1d5db",
                    fontSize: 16,
                    color: "#111827",
                    background: "#f9fafb",
                  }}
                />
              </label>

              <label style={{ display: "grid", gap: 8 }}>
                <span style={{ fontWeight: 600, color: "#111827" }}>Age</span>
                <input
                  type="number"
                  name="Age"
                  min="4"
                  value={student.Age}
                  onChange={handleChange}
                  placeholder="17"
                  required
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    borderRadius: 14,
                    border: "1px solid #d1d5db",
                    fontSize: 16,
                    color: "#111827",
                    background: "#f9fafb",
                  }}
                />
              </label>

              <label style={{ display: "grid", gap: 8 }}>
                <span style={{ fontWeight: 600, color: "#111827" }}>Class / Grade</span>
                <input
                  type="text"
                  name="class"
                  value={student.class}
                  onChange={handleChange}
                  placeholder="Grade 10"
                  required
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    borderRadius: 14,
                    border: "1px solid #d1d5db",
                    fontSize: 16,
                    color: "#111827",
                    background: "#f9fafb",
                  }}
                />
              </label>

              <label style={{ display: "grid", gap: 8 }}>
                <span style={{ fontWeight: 600, color: "#111827" }}>Enrollment date</span>
                <input
                  type="date"
                  name="enrollmentDate"
                  value={student.enrollmentDate}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    borderRadius: 14,
                    border: "1px solid #d1d5db",
                    fontSize: 16,
                    color: "#111827",
                    background: "#f9fafb",
                  }}
                />
              </label>
            </div>

            <label style={{ display: "grid", gap: 8 }}>
              <span style={{ fontWeight: 600, color: "#111827" }}>Address</span>
              <textarea
                name="address"
                value={student.address}
                onChange={handleChange}
                placeholder="123 Maple Street, City, State"
                rows="4"
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  borderRadius: 14,
                  border: "1px solid #d1d5db",
                  fontSize: 16,
                  color: "#111827",
                  background: "#f9fafb",
                  resize: "vertical",
                }}
              />
            </label>

            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <button
                type="button"
                onClick={() =>
                  setStudent({
                    firstname: "",
                    lastname: "",
                    email: "",
                    Age: "",
                    class: "",
                    phone: "",
                    address: "",
                    enrollmentDate: "",
                  })
                }
                style={{
                  padding: "14px 22px",
                  borderRadius: 14,
                  border: "1px solid #d1d5db",
                  background: "#ffffff",
                  color: "#374151",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Clear form
              </button>

              <button
                type="submit"
                style={{
                  padding: "14px 22px",
                  borderRadius: 14,
                  border: "none",
                  background: "#4f46e5",
                  color: "#ffffff",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {editingId ? "Update student" : "Save student"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

export default AddNewStudent;