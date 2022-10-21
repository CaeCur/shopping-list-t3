import { useState, useEffect } from "react";
import { ShoppingItem } from "@prisma/client";
import type { NextPage } from "next";
import Head from "next/head";
import ItemModal from "../components/ItemModal";
import { trpc } from "../utils/trpc";
import { motion } from "framer-motion";

//icons
import { TrashIcon } from "@heroicons/react/24/outline";

const Home: NextPage = () => {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  const { data: shoppingItems } = trpc.shoppingItem.getAll.useQuery();

  const deleteItem = trpc.shoppingItem.removeItem.useMutation({
    async onSuccess(deletedItem) {
      setItems((prev) => {
        return prev.filter((item) => item.id !== deletedItem.id);
      });
    },
  });

  const checkItem = trpc.shoppingItem.checkItem.useMutation({
    async onSuccess(checkedItem) {
      setItems((prev) => {
        //This wierd piece of code basically toggles the checked status of the object in the state.
        //This procedure could be used generically whenever doing an update with tRPCv10 and you want the update to reflect in state.
        //
        //1) Go through each object in the STATE array.
        const newItemState = prev.map((item) => {
          //2) Look for where the STATE object's ID matches the tRPC item's ID.
          if (item.id === checkedItem.id) {
            //3) When found, replace the STATE object with the tRPC item object.
            return checkedItem;
          }

          //4) Otherwise just return the item as is
          return item;
        });

        return newItemState;
      });
    },
  });

  const handleDeleteItem = (id: string) => {
    deleteItem.mutate({ id });
  };

  const handleCheck = (id: string, checked: boolean) => {
    checkItem.mutate({ id, checked });
  };

  useEffect(() => {
    shoppingItems && setItems(shoppingItems);
  }, [shoppingItems]);

  return (
    <>
      <Head>
        <title>Shopping List</title>
        <meta name="description" content="Caelan is learning tRPCv10!" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {modalOpen && (
        <ItemModal setModalOpen={setModalOpen} setItems={setItems} />
      )}

      <main className="mx-auto my-12 max-w-3xl">
        <div className="flex justify-between">
          <h2 className="text-2xl font-semibold">My Shopping List</h2>
          <button
            className="rounded-md bg-violet-500 p-2 text-sm text-white transition hover:bg-violet-600"
            type="button"
            onClick={() => setModalOpen(true)}
          >
            Add Item
          </button>
        </div>

        <ul className="mt-4">
          {items?.map((item) => (
            <li key={item.id} className="flex w-full justify-between">
              <div className="relative">
                <div className="pointer-events-none absolute inset-0 flex origin-left items-center justify-center">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: item.checked ? "100%" : 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className="h-[2px] w-full translate-y-px bg-red-500"
                  />
                </div>
                <span
                  onClick={() => handleCheck(item.id, !item.checked)}
                  className="cursor-pointer"
                >
                  {item.name}
                </span>
              </div>

              <TrashIcon
                onClick={() => handleDeleteItem(item.id)}
                className="h-6 w-6 cursor-pointer text-gray-500 hover:text-red-500"
              />
            </li>
          ))}
        </ul>
      </main>
    </>
  );
};

export default Home;
