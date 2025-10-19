import Student from "../models/Student.js";

const generateRegNo = async () => {
  const prefix = "WD";
  let regNo;
  let isUnique = false;
  while (!isUnique) {
    const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
    regNo = prefix + randomPart;
    const existingStudent = await Student.findOne({ regNo });
    if (!existingStudent) {
      isUnique = true;
    }
  }
  return regNo;
};

export const addStudent = async (req, res) => {
  try {
    const { name } = req.body;
    const regNo = await generateRegNo();
    const classLevel = "Web Development";
    const student = new Student({ name, regNo, classLevel });
    await student.save();
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({ message: "Error adding student", error });
  }
};

export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Error fetching students", error });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    await Student.findByIdAndDelete(id);
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting student", error });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { name },
      { new: true }
    );
    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student updated successfully", student: updatedStudent });
  } catch (error) {
    res.status(500).json({ message: "Error updating student", error });
  }
};
