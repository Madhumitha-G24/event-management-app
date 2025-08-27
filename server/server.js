// Register API
app.post("/api/auth/register", async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    // Validation
    if (!username || !email || !password || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }
    const normalizedRole = String(role).toLowerCase();
    if (!["institution", "student"].includes(normalizedRole)) {
      return res.status(400).json({ message: "Role must be either 'institution' or 'student'" });
    }

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists with this email/username" });
    }

    // Save new user
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, email, password: hashedPassword, role: normalizedRole });
    await user.save();

    res.json({ message: "Registration successful!" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// Login API
app.post("/api/auth/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Incorrect password" });

    const token = jwt.sign({ id: user._id, role: user.role }, "Maddy12345**", { expiresIn: "1h" });
    res.json({ message: "Login successful!", token, role: user.role, username: user.username });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});
