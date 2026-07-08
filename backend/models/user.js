const { Schema, default: mongoose } = require("mongoose");
const { createHmac, randomBytes } = require("crypto");
const { generateJWTtoken } = require("../services/auth.js")

const userSchema = new Schema({
  username: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },

  salt: {
    type: String,
  },

  password: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    enum: ['superadmin', 'admin', 'manager', 'employee', 'guest'],
    required: true,
  },

  department: {
    type: String,
    enum: ['hr', 'finance', 'legal', 'engineering', 'marketing', 'general'],
    required: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  }

}, { timestamps: true });

userSchema.pre("save", function(next) {

  const user = this;
  if (!user.isModified("password")) return;

  const salt = randomBytes(16).toString();
  const hashedPassword = createHmac("sha256", salt)
    .update(user.password)
    .digest("hex");

  this.salt = salt;
  this.password = hashedPassword;

  next();
})

userSchema.static("matchPassword", async function(email, password) {
  const user = await this.findOne({ email });
  if (!user) {
    throw new Error("User not found");
  }

  const salt = user.salt;
  const userPassword = user.password;
  const userProvidedPassword = createHmac("sha256", salt)
    .update(password)
    .digest("hex");

  if (userPassword !== userProvidedPassword) {
    throw new Error("Wrong password");
  }

  const token = generateJWTtoken(user);
  return { token, user };
})
const User = mongoose.model("User", userSchema);

module.exports = User;
