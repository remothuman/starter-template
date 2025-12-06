import { db } from "./db";
import { myTable } from "./schema";

// await db.insert(myTable).values({
//     id: 1,
// });
const result = await db.select().from(myTable);
console.log(result);
