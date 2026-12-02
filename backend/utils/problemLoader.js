import mongoose from "mongoose";
import Problem from "../models/problem.js";
import { buildDSA300Catalog } from "./dsa300Catalog.js";

const LEGACY_ID_TO_SLUG = {
  array1: "two-sum",
  array2: "best-time-to-buy-and-sell-stock",
  array3: "contains-duplicate",
  array4: "product-of-array-except-self",
  array5: "maximum-subarray",
};

let cachedCatalog = null;
const getCatalog = () => {
  if (!cachedCatalog) {
    cachedCatalog = buildDSA300Catalog();
  }
  return cachedCatalog;
};

const enrichFromCatalog = (problem) => {
  if (!problem) return null;
  const catalog = getCatalog();
  const normTitle = String(problem.title || "").trim().toLowerCase();
  const fallback = catalog.find(
    (c) => c.slug === problem.slug || c.title.trim().toLowerCase() === normTitle
  );
  if (!fallback) return problem;
  return {
    ...fallback,
    ...problem,
    description: problem.description || fallback.description,
    starterCode:
      problem.starterCode && Object.keys(problem.starterCode).length > 0
        ? problem.starterCode
        : fallback.starterCode,
    testCases:
      Array.isArray(problem.testCases) && problem.testCases.length > 0
        ? problem.testCases
        : fallback.testCases,
  };
};

export const loadProblems = async () => {
  const catalog = getCatalog();
  if (mongoose.connection.readyState !== 1) {
    return catalog;
  }
  try {
    const dbProblems = await Problem.find({}).sort({ createdAt: 1 }).lean();
    if (!dbProblems || dbProblems.length === 0) {
      return catalog;
    }

    const dbBySlugOrTitle = new Map();
    for (const p of dbProblems) {
      if (p.slug) dbBySlugOrTitle.set(String(p.slug).toLowerCase(), p);
      if (p.title) dbBySlugOrTitle.set(String(p.title).trim().toLowerCase(), p);
    }

    const merged = catalog.map((catItem) => {
      const dbMatch =
        dbBySlugOrTitle.get(catItem.slug.toLowerCase()) ||
        dbBySlugOrTitle.get(catItem.title.trim().toLowerCase());
      return dbMatch ? enrichFromCatalog(dbMatch) : catItem;
    });

    for (const p of dbProblems) {
      const normTitle = String(p.title || "").trim().toLowerCase();
      const already = merged.some(
        (m) =>
          (p.slug && m.slug === p.slug) ||
          m.title.trim().toLowerCase() === normTitle ||
          (p._id && m._id && String(m._id) === String(p._id))
      );
      if (!already) {
        merged.push(enrichFromCatalog(p));
      }
    }

    return merged;
  } catch (err) {
    console.error("Error loading problems from MongoDB:", err.message);
    return catalog;
  }
};

export const findProblemById = async (idOrSlug) => {
  if (!idOrSlug) return null;
  const raw = String(idOrSlug).trim();
  const mappedSlug = LEGACY_ID_TO_SLUG[raw] || raw;
  const normalized = mappedSlug.toLowerCase();

  if (mongoose.connection.readyState === 1) {
    try {
      if (mongoose.Types.ObjectId.isValid(raw)) {
        const byObjectId = await Problem.findById(raw).lean();
        if (byObjectId) return enrichFromCatalog(byObjectId);
      }
      const bySlugOrTitle = await Problem.findOne({
        $or: [
          { slug: raw },
          { slug: mappedSlug },
          { title: raw },
          { slug: normalized },
        ],
      }).lean();
      if (bySlugOrTitle) return enrichFromCatalog(bySlugOrTitle);
    } catch (err) {
      console.error("Error finding problem in MongoDB:", err.message);
    }
  }

  const catalog = getCatalog();
  return (
    catalog.find(
      (c) =>
        c.slug.toLowerCase() === normalized ||
        c.title.trim().toLowerCase() === normalized ||
        c.title
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-") === normalized
    ) || null
  );
};
