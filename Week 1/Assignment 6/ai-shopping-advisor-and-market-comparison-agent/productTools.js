import { tool } from "@langchain/core/tools";
import { z } from "zod";

import {
  searchProduct,
  filterProducts,
  checkStock
} from "./productFunctions.js";

// Helper to log tool execution
function logToolExecution(name, input, result) {
  console.log("\n--- SHOPPING TOOL EXECUTED ---");
  console.log("Tool:", name);
  console.log("Input:", input);
  console.log("Result:", result);
  console.log("--- END TOOL EXECUTION ---\n");
}

// TOOL 1: Search for a product
export const searchProductTool = tool(
  async ({ productName }) => {
    const result = searchProduct(productName);

    logToolExecution(
      "search_product",
      { productName },
      result
    );

    return JSON.stringify({
      currency: "INR",
      ...result
    });
  },
  {
    name: "search_product",
    description:
      "Find an exact product by its name in the internal store catalogue. Use this for questions about a particular product's store price, specifications, and stock. Do not use external web search for internal catalogue facts.",
    schema: z.object({
      productName: z.string().trim().min(1)
    })
  }
);

// TOOL 2: Filter products
export const filterProductsTool = tool(
  async ({ category, maxPrice, minRamGB }) => {
    const result = filterProducts({
      category,
      maxPrice,
      minRamGB
    });

    const output = {
      currency: "INR",
      filters: {
        category,
        maxPrice: maxPrice ?? null,
        minRamGB: minRamGB ?? null
      },
      count: result.length,
      products: result
    };

    logToolExecution(
      "filter_products",
      { category, maxPrice, minRamGB },
      output
    );

    return JSON.stringify(output);
  },
  {
    name: "filter_products",
    description:
      "Find products in the internal store catalogue using category, optional maximum price and optional minimum RAM in GB. The maximum price is inclusive. Return matching products with their stock quantities, including out-of-stock products. Use this for product recommendations based on requirements.",
    schema: z.object({
      category: z.string().trim().min(1),
      maxPrice: z.number().finite().nonnegative().optional(),
      minRamGB: z.number().finite().int().positive().optional()
    })
  }
);

// TOOL 3: Check stock availability
export const checkStockTool = tool(
  async ({ productName }) => {
    const result = checkStock(productName);

    logToolExecution(
      "check_stock",
      { productName },
      result
    );

    return JSON.stringify({
      currency: "INR",
      ...result
    });
  },
  {
    name: "check_stock",
    description:
      "Check whether a particular product exists in the internal store and whether it is currently available. A stock quantity of zero means the product is out of stock and cannot be recommended as immediately purchasable.",
    schema: z.object({
      productName: z.string().trim().min(1)
    })
  }
);
