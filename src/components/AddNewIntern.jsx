
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from "react";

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

const AddNewIntern = ({ open, setOpen, onSuccess }) => {
  const [studentdata, setStudentdata] = useState(emptyStudent);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setStudentdata((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const resetForm = () => {
    setStudentdata(emptyStudent);
    setError("");
  };

  const handlesubmitstudent = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("http://localhost:3000/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(studentdata),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to add student");
      }

      const newStudent = await response.json();
      resetForm();
      setOpen(false);
      if (onSuccess) onSuccess(newStudent);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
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
            cursor: "pointer",
            border: "none",
          }}
        >
          + Add new student
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <form onSubmit={handlesubmitstudent} style={{ display: "grid", gap: 20 }}>
          {error && (
            <div style={{
              padding: "12px 16px",
              background: "#fee2e2",
              border: "1px solid #fecaca",
              borderRadius: 8,
              color: "#dc2626",
              fontSize: 14
            }}>
              {error}
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 20 }}>
            <label style={{ display: "grid", gap: 8 }}>
              <span style={{ fontWeight: 600, color: "#111827" }}>First name</span>
              <input
                type="text"
                name="firstname"
                value={studentdata.firstname}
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
                value={studentdata.lastname}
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
                value={studentdata.email}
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
                value={studentdata.phone}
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
                value={studentdata.Age}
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
                value={studentdata.class}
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
                value={studentdata.enrollmentDate}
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
              value={studentdata.address}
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
              onClick={resetForm}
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
              disabled={isSubmitting}
              style={{
                padding: "14px 22px",
                borderRadius: 14,
                border: "none",
                background: isSubmitting ? "#6b7280" : "#4f46e5",
                color: "#ffffff",
                fontWeight: 700,
                cursor: isSubmitting ? "not-allowed" : "pointer",
              }}
            >
              {isSubmitting ? "Saving..." : "Save student"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddNewIntern;
