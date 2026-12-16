// Please don't change the pre-written code
// Import the necessary modules here

import jwt from "jsonwebtoken";
const jwtAuth = (req, res, next) => {
  // Write your code here
  const token = req.cookies?.jwtToken;
  if (!token) {
    return res.status(401).json({ success: false, msg: "Token missing" });
  }
  try {
    req.user = jwt.verify(token, "YOUR_SECRET");
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ success: false, msg: "Invalid or expired token" });
  }
}

export default jwtAuth;
