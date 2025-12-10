import jwt from "jsonwebtoken";

export const authenticate = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "No token" });

  const token = header.split(" ")[1];
  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = user;
    next();
  } catch (err) {
    return res.status(403).json({ error: "Invalid token" });
  }
};
