import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  const token = req.cookies.token; // ✅ token cookies se aayega

  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;  // ab tum req.user.email ya req.user.id access kar sakte ho
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token is not valid" });
  }
};
