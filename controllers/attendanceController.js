import Attendance from "../models/Attendance.js";

export const markAttendance = async (req, res) => {
  try {
    const { date, records } = req.body;

    const existing = await Attendance.findOne({ date });
    if (existing) {
      existing.records = records;
      await existing.save();
      return res.json({ message: "Attendance updated", attendance: existing });
    }

    const attendance = new Attendance({ date, records });
    await attendance.save();
    res.status(201).json({ message: "Attendance recorded", attendance });
  } catch (error) {
    res.status(500).json({ message: "Error marking attendance", error });
  }
};

export const getAttendance = async (req, res) => {
  try {
    const { date } = req.params;
    const attendance = await Attendance.findOne({ date }).populate("records.student");
    res.json(attendance || { message: "No attendance for this date" });
  } catch (error) {
    res.status(500).json({ message: "Error fetching attendance", error });
  }
};
