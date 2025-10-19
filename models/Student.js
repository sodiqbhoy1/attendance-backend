import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  regNo: { type: String, required: true, unique: true },
  classLevel: { type: String },
});

export default mongoose.model("Student", studentSchema);
