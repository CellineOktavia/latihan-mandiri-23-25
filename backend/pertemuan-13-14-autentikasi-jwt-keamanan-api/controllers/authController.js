const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

exports.register = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    throw { status: 400, message: "Username dan password wajib diisi" };
  }

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, password: hash });

  res.status(201).json({
    message: "Registrasi Berhasil Dibuat",
    id: user._id,
    username: user.username,
  });
};

exports.login = async (req, res) => {
  const { username, password } = req.body;

  // Cegah error bcrypt jika username atau password tidak dikirim
  if (!username || !password) {
    throw { status: 400, message: "Username dan password wajib diisi" };
  }

  const user = await User.findOne({ username });
  if (!user || !user.password) {
    throw { status: 401, message: "Username/password salah" };
  }

  const isPass = await bcrypt.compare(password, user.password);
  if (!isPass) {
    throw { status: 401, message: "Username/password salah" };
  }

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
};