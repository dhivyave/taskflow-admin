import Task from "../models/Task.js";

/* Create task */
import User from "../models/User.js";

export const createTask = async (req, res) => {
  try {
    const { title, description, assignedTo } = req.body;

    const user = await User.findOne({ name: assignedTo });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const task = await Task.create({
      title,
      description,
      assignedTo: user._id,
      createdBy: req.user._id,
    });

    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/* Get tasks created by admin */
export const getAdminTasks = async (req, res) => {
  const tasks = await Task.find({ createdBy: req.user._id })
    .populate("assignedTo", "name email");

  res.json(tasks);
};

/* Toggle task status */
export const toggleTaskStatus = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) return res.status(404).json({ message: "Task not found" });

  const nextStatus =
    task.status === "pending"
      ? "inprogress"
      : task.status === "inprogress"
      ? "completed"
      : "pending";

  task.status = nextStatus;
  await task.save();

  res.json({ status: task.status });
};
/* Get tasks assigned to logged-in user */
export const getUserTasks = async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.user._id })
    .populate("createdBy", "name email");

  res.json(tasks);
};

/* Delete task */
export const deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
};
