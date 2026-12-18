import { pgTable, uuid, text, timestamp,pgEnum } from "drizzle-orm/pg-core";

export const jobStateEnum = pgEnum("job_state", ["pending", "running", "completed", "failed"]);



export const jobTable = pgTable("job", {
  id: uuid("id").primaryKey().defaultRandom(),

  state: text("state").notNull().default("pending"),

  image: text("image").notNull(),

  cmd: text("cmd"),

  createdAt: timestamp("created_at").notNull().defaultNow(),

  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
