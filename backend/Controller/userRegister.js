import { User } from "../model/UserModel.js";
import { catchAsyncError } from "../middleware/catchAsyncError.js";
import ErrorHandler from "../middleware/errorMiddlware.js";
import jwt from "jsonwebtoken"
// import { generateToken } from "../Token/jwt.js";

export const userRegister = catchAsyncError(async (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return next(new ErrorHandler("Please fill all inputs in register form", 400))
  }
  let user = await User.findOne({ email })
  if (user) {
    return next(new ErrorHandler("Email Already Register", 400))
  }

  user = await User.create({ name, email, password })

  const payload = { user: { id: user._id, role: user.role } }
  jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: "7d" }, (err, token) => {
    if (err) throw err

    res.status(200).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      token
    })
  })
  // generateToken(user, "User Register Successfully", 200, res)
})

export const login = catchAsyncError(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ErrorHandler("please fill all inputs", 400))
  }

  // if (password !== confirmPassword) {
  //   return next(new ErrorHandler("Password and Confirm Password doen'nt match", 400))
  // }

  const user = await User.findOne({ email }).select("+password")
  if (!user) {
    return next(new ErrorHandler("Invalid email or password"))
  }

  const isPasswordMatched = await user.comparePassword(password)
  if (!isPasswordMatched) {
    return next(new ErrorHandler("Invalid Password or Email", 400))
  }
  const payload = { user: { id: user._id, role: user.role } }
  jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: "7d" }, (err, token) => {
    if (err) throw err
    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      token
    })
  })
  // generateToken(user, "User Login Successfully", 200, res)
})

export const getProfile = (req, res) => {
  res.json(req.user)
}


