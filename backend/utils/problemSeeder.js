import Problem from "../models/problem.js";
import { buildDSA300Catalog } from "./dsa300Catalog.js";

export const seedDatabaseIfEmpty = async () => {
  try {
    const catalog = buildDSA300Catalog();
    const ops = catalog.map((item) => ({
      updateOne: {
        filter: { slug: item.slug },
        update: {
          $set: {
            slug: item.slug,
            title: item.title,
            category: item.category,
            pattern: item.pattern,
            difficulty: item.difficulty,
            sheets: item.sheets,
            platform: item.platform,
            externalUrl: item.externalUrl,
            companies: item.companies,
            description: item.description,
            optimalTime: item.optimalTime,
            optimalSpace: item.optimalSpace,
            starterCode: item.starterCode,
            testCases: item.testCases,
          },
        },
        upsert: true,
      },
    }));
    await Problem.bulkWrite(ops, { ordered: false });
    console.log(`Synced ${catalog.length} DSA Sheet problems into MongoDB.`);
  } catch (err) {
    console.error("Database seed error:", err.message);
  }
};
