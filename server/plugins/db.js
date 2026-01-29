import { connectDB } from "#server/db/sqlite";

export default defineNitroPlugin(() => {
  connectDB();
});
