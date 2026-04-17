
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,
    image: String,
    provider: String,
    role: { 
      type: String, 
      enum: ["student", "instructor", "admin"], 
      default: "student" 
    },
    permissions: [{
      type: String,
      enum: [
        "create_assessment",
        "edit_assessment",
        "delete_assessment",
        "grade_assessment",
        "view_all_submissions",
        "set_max_score",
        "publish_assessment",
        "view_assessments",
        "take_assessment"
      ]
    }],
  },
  { timestamps: true }
);

// Helper method to check if user has permission
userSchema.methods.hasPermission = function(permission) {
  return this.permissions.includes(permission) || this.role === "admin";
};

// Helper method to check if user is instructor or admin
userSchema.methods.isInstructor = function() {
  return this.role === "instructor" || this.role === "admin";
};

export default mongoose.model("User", userSchema);