import express from "express";

import {
  createLead,
  deleteLead,
  exportLeadsCSV,
  getLeadById,
  getLeads,
  updateLead,
} from "../controllers/lead.controller";

import {
  protect,
} from "../middleware/auth.middleware";

import {
  authorizeRoles,
} from "../middleware/role.middleware";

import {
  validate,
} from "../middleware/validate.middleware";

import {
  leadSchema,
} from "../validators/lead.validator";

const router =
  express.Router();

/*
  Admin only:
  Create Lead
*/
router.post(
  "/",
  protect,
  authorizeRoles(
    "admin"
  ),
  validate(
    leadSchema
  ),
  createLead
);

/*
  Admin + Sales:
  View all leads
*/
router.get(
  "/",
  protect,
  getLeads
);

/*
  Admin only:
  Export CSV
*/
router.get(
  "/export/csv",
  protect,
  authorizeRoles(
    "admin"
  ),
  exportLeadsCSV
);

/*
  Admin + Sales:
  View single lead
*/
router.get(
  "/:id",
  protect,
  getLeadById
);

/*
  Admin + Sales:
  Update lead
  Sales can update only status
*/
router.put(
  "/:id",
  protect,
  authorizeRoles(
    "admin",
    "sales"
  ),
  updateLead
);

/*
  Admin only:
  Delete lead
*/
router.delete(
  "/:id",
  protect,
  authorizeRoles(
    "admin"
  ),
  deleteLead
);

export default router;