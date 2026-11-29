
import express from "express";

import {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaintStatus
} from "../services/complaintManager.js";

const router = express.Router();

router.post("/", (req, res) => {
  const { category, district, details } = req.body;

  if (
    typeof category !== "string" ||
    typeof district !== "string" ||
    typeof details !== "string" ||
    !category.trim() ||
    !district.trim() ||
    !details.trim() ||
    details.length > 1000
  ) {
    return res.status(400).json({
      success: false,
      error: "Please enter a valid category, district and description."
    });
  }

  const complaint = createComplaint({
    category: category.trim(),
    district: district.trim(),
    details: details.trim()
  });

  res.status(201).json({
    success: true,
    message: "Demo complaint created successfully.",
    complaint
  });
});

router.get("/", (req, res) => {
  res.json({
    success: true,
    complaints: getComplaints()
  });
});

router.get("/:id", (req, res) => {
  const complaint = getComplaintById(req.params.id);

  if (!complaint) {
    return res.status(404).json({
      success: false,
      error: "Complaint not found."
    });
  }

  res.json({
    success: true,
    complaint
  });
});

// Demo-only admin status update. Add authentication before real deployment.
router.patch("/:id", (req, res) => {
  const allowedStatuses = [
    "Received (Demo)",
    "Under Review (Demo)",
    "Resolved (Demo)"
  ];

  if (!allowedStatuses.includes(req.body.status)) {
    return res.status(400).json({
      success: false,
      error: "Invalid demo status."
    });
  }

  const complaint = updateComplaintStatus(
    req.params.id,
    req.body.status
  );

  if (!complaint) {
    return res.status(404).json({
      success: false,
      error: "Complaint not found."
    });
  }

  res.json({
    success: true,
    complaint
  });
});

export default router;
