import { router, publicProcedure } from "../trpc";
import { z } from "zod";

export const itemRouter = router({
  addItem: publicProcedure
    .input(z.object({ name: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const { name } = input;

      const item = await ctx.prisma.shoppingItem.create({
        data: {
          name,
        },
      });

      return item;
    }),

  getAll: publicProcedure.query(async ({ ctx }) => {
    const items = await ctx.prisma.shoppingItem.findMany();

    return items;
  }),

  removeItem: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const { id } = input;

      const item = await ctx.prisma.shoppingItem.delete({
        where: {
          id,
        },
      });

      return item;
    }),

  checkItem: publicProcedure
    .input(z.object({ id: z.string(), checked: z.boolean() }))
    .mutation(async ({ input, ctx }) => {
      const { id, checked } = input;

      const item = await ctx.prisma.shoppingItem.update({
        where: {
          id,
        },
        data: {
          checked,
        },
      });

      return item;
    }),
});
