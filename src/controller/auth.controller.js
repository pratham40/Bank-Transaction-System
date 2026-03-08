const User = require("../models/user.model");
const { sendRegistrationEmail } = require("../services/email.services");

/**
 * - User Registration
 * - POST /api/auth/register
 * - Body: { email, name, password }
 * - Response: { message: "User registered successfully" }
 */
async function register(req, res) {
  const { email, name, password } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(422).json({ message: "Email already in use" });
    }

    const user = new User({ email, name, password });

    await user.save();

    sendRegistrationEmail(user);

    console.log(user);

    const token = user.generateAuthToken();

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 3600000, // 1 hour
    });

    return res
      .status(201)
      .json({
        message: "User registered successfully",
        user: { id: user._id, email: user.email, name: user.name },
        token,
      });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: error.message });
  }
}

/**
 * - User Login
 * - POST /api/auth/login
 * - Body: { email, password }
 * - Response: { message: "Login successful", token }
 */
async function login(req, res) {

    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email }).select("+password");

        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }
        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = user.generateAuthToken();

        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "strict",
            maxAge: 3600000, // 1 hour
        });


        return res.status(200).json({
            message: "Login successful",
            user: { id: user._id, email: user.email, name: user.name },
            token,
        });

    }
        catch (error) {
            console.error(error);
            return res.status(500).json({ message: error.message });
        }
        
}


module.exports = {
  register,login
};
