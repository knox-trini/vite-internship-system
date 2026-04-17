
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    Age: { type: Number, required: true },
    class: { type: String, required: true },
    enrollmentDate: { type: Date, default: Date.now },
    phone: { type: String },
    address: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);