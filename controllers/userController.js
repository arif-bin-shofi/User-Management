let users = [];

// CREATE USER
export const createUser = (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      message: false,
      text: "Please provide all required fields"
    });
  }

  const id = users.length + 1;
  const newUser = { id, name, email, password, role: "user", blocked: false };
  users.push(newUser);

  res.status(201).json({
    message: true,
    text: "User created successfully",
    user: newUser
  });
};

// READ USERS
export const readUser = (req, res) => {
  res.json({
    message: true,
    text: "Users fetched successfully",
    users
  });
};

// GET ALL USERS
export const getAllUsers = (req, res) => {
  res.json({
    message: true,
    text: "All users fetched successfully",
    users
  });
};

// GET USER BY ID
export const getUserById = (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({
      message: false,
      text: "User not found"
    });
  }

  res.json({
    message: true,
    text: "User fetched by ID",
    user
  });
};

// UPDATE USER
export const updateUser = (req, res) => {
  const user = users.find(u => u.id === parseInt(req.body.id));
  if (!user) {
    return res.status(404).json({
      message: false,
      text: "User not found"
    });
  }

  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;

  res.json({
    message: true,
    text: "User updated successfully",
    user
  });
};

// DELETE USER
export const deleteUser = (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.body.id));
  if (index === -1) {
    return res.status(404).json({
      message: false,
      text: "User not found"
    });
  }

  const deletedUser = users.splice(index, 1);

  res.json({
    message: true,
    text: "User deleted successfully",
    user: deletedUser[0]
  });
};

// LOGIN
export const loginUser = (req, res) => {
  const user = users.find(
    u => u.email === req.body.email && u.password === req.body.password
  );

  if (!user) {
    return res.status(401).json({
      message: false,
      text: "Invalid credentials"
    });
  }

  res.json({
    message: true,
    text: "User login successful",
    user
  });
};

// LOGOUT
export const logoutUser = (req, res) => {
  res.json({
    message: true,
    text: "User logout successful"
  });
};

// CHANGE PASSWORD
export const changePassword = (req, res) => {
  const user = users.find(u => u.id === parseInt(req.body.userId));

  if (!user) {
    return res.status(404).json({
      message: false,
      text: "User not found"
    });
  }

  if (user.password !== req.body.oldPassword) {
    return res.status(400).json({
      message: false,
      text: "Old password incorrect"
    });
  }

  user.password = req.body.newPassword;

  res.json({
    message: true,
    text: "Password changed successfully",
    user
  });
};

// UPDATE PROFILE
export const updateProfile = (req, res) => {
  const user = users.find(u => u.id === parseInt(req.body.userId));

  if (!user) {
    return res.status(404).json({
      message: false,
      text: "User not found"
    });
  }

  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;

  res.json({
    message: true,
    text: "User profile updated successfully",
    user
  });
};

// MAKE ADMIN
export const makeAdmin = (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({
      message: false,
      text: "User not found"
    });
  }

  user.role = "admin";

  res.json({
    message: true,
    text: "User made admin successfully",
    user
  });
};

// REMOVE ADMIN
export const removeAdmin = (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({
      message: false,
      text: "User not found"
    });
  }

  user.role = "user";

  res.json({
    message: true,
    text: "Admin role removed successfully",
    user
  });
};

// SEARCH USERS
export const searchUsers = (req, res) => {
  const { name } = req.query;

  if (!name || name.trim() === "") {
    return res.status(400).json({
      message: false,
      text: "Please provide a valid name to search"
    });
  }

  const results = users.filter(u =>
    u.name.toLowerCase().includes(name.toLowerCase())
  );

  if (results.length === 0) {
    return res.json({
      message: false,
      text: "No users found with this name",
      results: []
    });
  }

  res.json({
    message: true,
    text: "Matching users found",
    results
  });
};


// FILTER USERS
export const filterUsers = (req, res) => {
  const { role } = req.query;

  // If role missing
  if (!role || role.trim() === "") {
    return res.status(400).json({
      message: false,
      text: "Please provide a valid role (user/admin)"
    });
  }

  const results = users.filter(u => u.role.toLowerCase() === role.toLowerCase());

  // If no user found with given role
  if (results.length === 0) {
    return res.json({
      message: false,
      text: "No users found for the selected role",
      results: []
    });
  }

  // Success
  return res.json({
    message: true,
    text: "Users filtered successfully",
    results
  });
};


// BLOCK USER
export const blockUser = (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));

  if (!user) {
    return res.status(404).json({
      message: false,
      text: "User not found"
    });
  }

  user.blocked = true;

  res.json({
    message: true,
    text: "User blocked successfully",
    user
  });
};

// UNBLOCK USER
export const unblockUser = (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));

  if (!user) {
    return res.status(404).json({
      message: false,
      text: "User not found"
    });
  }

  user.blocked = false;

  res.json({
    message: true,
    text: "User unblocked successfully",
    user
  });
};

// VERIFY EMAIL
export const verifyEmail = (req, res) => {
  res.json({
    message: true,
    text: "Email verified successfully"
  });
};

// RESEND VERIFICATION
export const resendVerification = (req, res) => {
  res.json({
    message: true,
    text: "Verification email resent"
  });
};

// UPLOAD PROFILE PICTURE
export const uploadProfilePicture = (req, res) => {
  res.json({
    message: true,
    text: "Profile picture uploaded successfully"
  });
};

// DELETE ACCOUNT
export const deleteAccount = (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.body.userId));

  if (index === -1) {
    return res.status(404).json({
      message: false,
      text: "User not found"
    });
  }

  const deletedUser = users.splice(index, 1);

  res.json({
    message: true,
    text: "Account deleted successfully",
    user: deletedUser[0]
  });
};
