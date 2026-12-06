
import { universityInformationTool } from "./universityTool.js";

// Test 1: Valid topic
console.log("\nTEST 1: Valid attendance topic");

const attendanceResult = await universityInformationTool.invoke({
  topic: "attendance"
});

console.log("Returned result:", attendanceResult);

// Test 2: Unknown topic
console.log("\nTEST 2: Unknown hostel topic");

const hostelResult = await universityInformationTool.invoke({
  topic: "hostel"
});

console.log("Returned result:", hostelResult);

// Test 3: Invalid input type
console.log("\nTEST 3: Invalid input type");

try {
  await universityInformationTool.invoke({
    topic: 123
  });
} catch (error) {
  console.log("Validation error:", error.message);
}
