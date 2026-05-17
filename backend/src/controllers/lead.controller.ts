import {
  Request,
  Response,
} from "express";

import Lead from "../models/lead.model";
import { Parser } from "json2csv";

export const createLead =
  async (
    req: Request,
    res: Response
  ): Promise<void> => {
    try {
      const lead =
        await Lead.create(
          req.body
        );

      res.status(201).json({
        success: true,
        message:
          "Lead created successfully",
        data: lead,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          "Failed to create lead",
      });
    }
  };

export const getLeads =
  async (
    req: Request,
    res: Response
  ): Promise<void> => {
    try {
      const {
        status,
        source,
        search,
        sort,
        page = 1,
      } = req.query;

      const limit = 10;

      const skip =
        (Number(page) - 1) *
        limit;

      const filters: Record<
        string,
        any
      > = {};

      // Status filter
      if (status) {
        filters.status =
          status;
      }

      // Source filter
      if (source) {
        filters.source =
          source;
      }

      // Search name/email
      if (search) {
        filters.$or = [
          {
            name: {
              $regex: search,
              $options: "i",
            },
          },
          {
            email: {
              $regex: search,
              $options: "i",
            },
          },
        ];
      }

      let query =
        Lead.find(filters);

      // Sorting
      if (
        sort === "latest"
      ) {
        query =
          query.sort({
            createdAt: -1,
          });
      }

      if (
        sort === "oldest"
      ) {
        query =
          query.sort({
            createdAt: 1,
          });
      }

      // Pagination
      query =
        query
          .skip(skip)
          .limit(limit);

      const leads =
        await query;

      const totalLeads =
        await Lead.countDocuments(
          filters
        );

      res.status(200).json({
        success: true,
        pagination: {
          currentPage:
            Number(page),
          totalPages:
            Math.ceil(
              totalLeads /
                limit
            ),
          totalLeads,
          limit,
        },
        data: leads,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          "Failed to fetch leads",
      });
    }
  };

export const exportLeadsCSV =
  async (
    req: Request,
    res: Response
  ): Promise<void> => {
    try {
      const leads =
        await Lead.find();

      const fields = [
        "name",
        "email",
        "status",
        "source",
        "createdAt",
      ];

      const parser =
        new Parser({
          fields,
        });

      const csv =
        parser.parse(
          leads
        );

      res.header(
        "Content-Type",
        "text/csv"
      );

      res.attachment(
        "leads.csv"
      );

      res.send(csv);
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          "CSV export failed",
      });
    }
  };

export const getLeadById =
  async (
    req: Request,
    res: Response
  ): Promise<void> => {
    try {
      const lead =
        await Lead.findById(
          req.params.id
        );

      if (!lead) {
        res.status(404).json({
          success: false,
          message:
            "Lead not found",
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: lead,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          "Failed to fetch lead",
      });
    }
  };

export const updateLead =
  async (
    req: any,
    res: Response
  ): Promise<void> => {
    try {
      const lead =
        await Lead.findById(
          req.params.id
        );

      if (!lead) {
        res.status(404).json({
          success: false,
          message:
            "Lead not found",
        });
        return;
      }

      // Sales can update only status
      if (
        req.user.role ===
        "sales"
      ) {
        if (
          req.body.status
        ) {
          lead.status =
            req.body.status;
        }

        await lead.save();

        res.status(200).json({
          success: true,
          message:
            "Lead status updated",
          data: lead,
        });

        return;
      }

      // Admin can update everything
      const updatedLead =
        await Lead.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            new: true,
          }
        );

      res.status(200).json({
        success: true,
        message:
          "Lead updated successfully",
        data:
          updatedLead,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          "Update failed",
      });
    }
  };

export const deleteLead =
  async (
    req: Request,
    res: Response
  ): Promise<void> => {
    try {
      const lead =
        await Lead.findByIdAndDelete(
          req.params.id
        );

      if (!lead) {
        res.status(404).json({
          success: false,
          message:
            "Lead not found",
        });
        return;
      }

      res.status(200).json({
        success: true,
        message:
          "Lead deleted successfully",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message:
          "Delete failed",
      });
    }
  };