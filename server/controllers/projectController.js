import Project from "../models/Project.js";

// @desc    Create new project (Admin only)
// @route   POST /api/projects
export const createProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    const project = await Project.create({
      name,
      description,
      createdBy: req.user._id,
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all projects
// @route   GET /api/projects
export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().populate(
      "createdBy",
      "name email"
    );

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
