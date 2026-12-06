import {
  searchProductTool,
  filterProductsTool,
  checkStockTool
} from "./productTools.js";

async function runTests() {

  console.log("\nTEST 1: SEARCH PRODUCT");

  const searchResult = await searchProductTool.invoke({
    productName: "MacBook Air"
  });

  console.log(searchResult);


  console.log("\nTEST 2: FILTER PRODUCTS");

  const filterResult = await filterProductsTool.invoke({
    category: "laptop",
    maxPrice: 60000,
    minRamGB: 16
  });

  console.log(filterResult);


  console.log("\nTEST 3: CHECK STOCK");

  const stockResult = await checkStockTool.invoke({
    productName: "Dell Inspiron"
  });

  console.log(stockResult);


  console.log("\nTEST 4: UNKNOWN PRODUCT");

  const unknownResult = await searchProductTool.invoke({
    productName: "HP Pavilion"
  });

  console.log(unknownResult);


  console.log("\nTEST 5: INVALID PRICE");

  try {
    await filterProductsTool.invoke({
      category: "laptop",
      maxPrice: -5000
    });
  } catch (error) {
    console.log("Validation correctly rejected negative price.");
    console.log(error.message);
  }


  console.log("\nTEST 6: INVALID RAM");

  try {
    await filterProductsTool.invoke({
      category: "laptop",
      minRamGB: 0
    });
  } catch (error) {
    console.log("Validation correctly rejected zero RAM.");
    console.log(error.message);
  }
}

runTests().catch(console.error);
