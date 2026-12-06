import {
  searchProduct,
  filterProducts,
  checkStock
} from "./productFunctions.js";

console.log("\nTEST 1: EXISTING PRODUCT");
console.log(searchProduct("MacBook Air"));

console.log("\nTEST 2: UNKNOWN PRODUCT");
console.log(searchProduct("HP Pavilion"));

console.log("\nTEST 3: LAPTOPS UNDER ₹60,000");
console.log(
  filterProducts({
    category: "laptop",
    maxPrice: 60000
  })
);

console.log("\nTEST 4: LAPTOPS UNDER ₹60,000 WITH 16GB RAM");
console.log(
  filterProducts({
    category: "laptop",
    maxPrice: 60000,
    minRamGB: 16
  })
);

console.log("\nTEST 5: DELL STOCK");
console.log(checkStock("Dell Inspiron"));

console.log("\nTEST 6: PRICE EQUAL TO BUDGET");
console.log(
  filterProducts({
    category: "laptop",
    maxPrice: 60000
  }).filter(product => product.price === 60000)
);

console.log("\nTEST 7: RAM REQUIREMENT NOT MET");
console.log(
  filterProducts({
    category: "laptop",
    minRamGB: 32
  })
);

console.log("\nTEST 8: CASE-INSENSITIVE LOOKUP");
console.log(searchProduct("asus vivobook"));
