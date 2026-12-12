// Final version of the book's try-node example (step 8): ES module
// import from fs/promises with top-level await. Earlier steps used
// console.log("hello world"), then require("fs") with callbacks.
import fs from "fs/promises";

await fs.writeFile("test-promise.txt", "Hello Promises");
const readTxt = await fs.readFile("test-promise.txt", "utf-8");
console.log(readTxt);
