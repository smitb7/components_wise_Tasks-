import Admin from "../models/Admin.js";

// Create Admin
export const createAdmin = async (req, res) => {
  try {
    const admin = await Admin.create(req.body);

    res.status(201).json(admin);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Admins
export const getAdmins = async (req, res) => {
  try {
    const admins = await Admin.find();

    res.json(admins);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Permissions
export const updateAdminPermissions = async (req, res) => {
  try {
    const admin = await Admin.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(admin);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Admin
export const deleteAdmin = async (req, res) => {
  try {
    await Admin.findByIdAndDelete(req.params.id);

    res.json({
      message: "Admin Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};