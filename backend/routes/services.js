
import express from "express";
import { getServices, getServiceById } from "../services/serviceData.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    success: true,
    services: getServices()
  });
});

router.get("/:id", (req, res) => {
  const service = getServiceById(req.params.id);

  if (!service) {
    return res.status(404).json({
      success: false,
      error: "Service not found."
    });
  }

  res.json({
    success: true,
    service
  });
});

export default router;
