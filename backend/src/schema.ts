import { sqliteTable, integer } from "drizzle-orm/sqlite-core"

export const myTable = sqliteTable('myTable', {
    id: integer().primaryKey(),
});