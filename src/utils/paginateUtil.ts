import { Request } from "express";
import { sanitizeSortField } from "./sortConfig";

export const getPaginationAndSortingParams = (req: Request) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const sortField = sanitizeSortField((req.query.sortField as string) || "id");
  const sortOrderParam = (req.query.sortOrder as string)?.toLowerCase();
  const sortOrder: "asc" | "desc" = sortOrderParam === "asc" ? "asc" : "desc";

  return { page, limit, sortField, sortOrder };
};

export const getFiltersFromQuery = (req: Request) => {
  const { page, limit, sortField, sortOrder, ...filters } = req.query;

  return filters as Record<string, any>;
};

export const buildFilterWhere = (
  filters: Record<string, any>,
  allowedFields: string[]
) => {
  const where: any = { deletedAt: null };

  for (const key in filters) {
    if (allowedFields.includes(key)) {
      const value = filters[key];

      if (Array.isArray(value)) {
        where[key] = { in: value };
      } else if (value !== undefined && value !== null) {
        where[key] = {
          contains: value,
          mode: "insensitive",
        };
      }
    }
  }

  return where;
};
