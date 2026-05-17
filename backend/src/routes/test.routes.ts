import express from "express";
import {
  protect,
} from "../middleware/auth.middleware";
import {
  authorizeRoles,
} from "../middleware/role.middleware";

const router =
  express.Router();

router.get(
  "/admin",
  protect,
  authorizeRoles("admin"),
  (req, res) => {
    res.json({
      message:
        "Welcome Admin",
    });
  }
);

router.get(
  "/sales",
  protect,
  authorizeRoles(
    "sales",
    "admin"
  ),
  (req, res) => {
    res.json({
      message:
        "Welcome Sales User",
    });
  }
);

export default router;
