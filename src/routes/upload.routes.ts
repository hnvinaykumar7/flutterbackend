import express from "express";
import upload from "../middlewares/upload";

const router = express.Router();

router.post(
  "/upload",
  upload.single("image"),
  (req: any, res) => {
    res.json({
      success: true,
      imageUrl: req.file.location,
    });
  }
);

export default router;