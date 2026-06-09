exports.register = async (req, res) => {
    const { name, email, password } = req.body;
  
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }
  
    const hashed = await bcrypt.hash(password, 10);
  
    const user = await User.create({
      name,
      email,
      password: hashed,
      role: "student", 
    });
  
    res.json({ message: "Registered successfully" });
  };

// login 
exports.login = async (req, res) => {
    const { email, password } = req.body;
  
    const user = await User.findOne({ email });
  
    if (!user) {
      return res.status(400).json({ message: "Invalid email" });
    }
  
    const match = await bcrypt.compare(password, user.password);
  
    if (!match) {
      return res.status(400).json({ message: "Invalid password" });
    }
  
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
  
    res.json({
      message: "Login successful",
      token,
    });
  };