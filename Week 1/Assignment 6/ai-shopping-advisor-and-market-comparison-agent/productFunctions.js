import { products } from "./productData.js";

// Normalize names and categories
function normalize(value) {
  return value.trim().toLowerCase();
}

// Extract numeric RAM capacity
function getRamGB(ram) {
  if (typeof ram !== "string") {
    return null;
  }

  const match = ram.match(/^(\d+)\s*GB$/i);

  return match ? Number(match[1]) : null;
}

// 1. Search for a product by name
export function searchProduct(productName) {
  const normalizedName = normalize(productName);

  const product = products.find(
    item => normalize(item.name) === normalizedName
  );

  if (!product) {
    return {
      found: false,
      message: `Product "${productName}" was not found in our store.`
    };
  }

  return {
    found: true,
    product,
    available: product.stock > 0
  };
}

// 2. Filter products by category, budget and RAM
export function filterProducts({ category, maxPrice, minRamGB }) {
  let normalizedCategory = normalize(category);

  // Handle singular and plural category names
  if (normalizedCategory === "laptops") {
    normalizedCategory = "laptop";
  }

  return products.filter(product => {
    if (normalize(product.category) !== normalizedCategory) {
      return false;
    }

    // Maximum price filter (inclusive)
    if (maxPrice !== undefined && product.price > maxPrice) {
      return false;
    }

    // Minimum RAM filter
    if (minRamGB !== undefined) {
      const ram = getRamGB(product.ram);

      if (ram === null || ram < minRamGB) {
        return false;
      }
    }

    return true;
  });
}

// 3. Check product stock
export function checkStock(productName) {
  const result = searchProduct(productName);

  if (!result.found) {
    return result;
  }

  return {
    found: true,
    productName: result.product.name,
    stock: result.product.stock,
    available: result.product.stock > 0,
    message: result.product.stock > 0
      ? `${result.product.name} is available in stock.`
      : `${result.product.name} is currently out of stock.`
  };
}
