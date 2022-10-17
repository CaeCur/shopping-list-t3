// src/server/router/_app.ts
import { router } from "../trpc";

import { exampleRouter } from "./example";
import { itemRouter } from "./itemRouter";

export const appRouter = router({
  example: exampleRouter,
  shoppingItem: itemRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;
