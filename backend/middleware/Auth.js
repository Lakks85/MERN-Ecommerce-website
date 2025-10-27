import jwt from "jsonwebtoken";
import { User } from "../model/UserModel.js";


// Protect routes - only for logged-in users
export const protect = async (req, res, next) => {
  let token;

  try {
    // Check for token in Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

      // Find user by ID from token payload (exclude password)
      req.user = await User.findById(decoded.user.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "User not found" });
      }

      next(); // Proceed to next middleware or controller
    } else {
      return res.status(401).json({ message: "Not authorized, no token" });
    }
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};

export const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next()
  } else {
    res.status(403).json({
      message: "Not Authurized as an admin"
    })
  }
}










// import { User } from "../model/UserModel.js"
// import ErrorHandler from "../middleware/errorMiddlware.js"
// import { catchAsyncError } from "../middleware/catchAsyncError.js";
// import jwt from "jsonwebtoken"

// export const isAdminAuthenticated = catchAsyncError(async (req, res, next) => {
//   const token = req.cookies.adminToken;
//   if (!token) {
//     return next(new ErrorHandler("Admin Not Authenticated", 401))
//   }

//   const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)
//   req.user = await User.findById(decoded.id)

//   if (req.user.role !== "Admin") {
//     return next(new ErrorHandler(`${req.user.role} not authurize for this resources`, 401))
//   }
//   next()
// })

// export const isUserAuthenticated = catchAsyncError(async (req, res, next) => {
//   const token = req.cookies.userToken;
//   if (!token) {
//     return next(new ErrorHandler("User Not Authenticated", 401))
//   }

//   const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY)
//   req.user = await User.findById(decoded.id)

//   if (req.user.role !== "User") {
//     return next(new ErrorHandler(`${req.user.role} not authurize for this resources`, 401))
//   }
//   next()
// })