import express from "express";
import { loginAdmin } from "../controllers/auth.controller.js";

const router = express.Router();
router.post("/login", loginAdmin);
console.log("Auth routes loaded!");
router.get("/test", (req, res) => {
    res.json({ message: "Auth route OK" });
  });
  

export default router;
