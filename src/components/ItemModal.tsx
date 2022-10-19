// https://github.com/trpc/examples-next-prisma-starter/blob/next/src/pages/index.tsx

import { Dispatch, FC, SetStateAction, useState } from "react";
import { ShoppingItem } from "@prisma/client";
import { trpc } from "../utils/trpc";

interface ItemModalProps {
  setModalOpen: Dispatch<SetStateAction<boolean>>;
  setItems: Dispatch<SetStateAction<ShoppingItem[]>>;
}

const ItemModal: FC<ItemModalProps> = ({ setModalOpen, setItems }) => {
  const [input, setInput] = useState<string>("");

  const addItem = trpc.shoppingItem.addItem.useMutation({
    async onSuccess(newItem) {
      setItems((prev) => [...prev, newItem]);
      console.log(newItem);
    },
  });

  const handleAddItem = () => {
    addItem.mutate({ name: input });
    setModalOpen(false);
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/75">
      <div className="space-y-4 bg-white p-3">
        <h3 className="text-xl font-medium">Add an Item</h3>
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
          }}
          className="w-full rounded-md border-gray-300 bg-gray-200 shadow-sm focus:border-violet-300"
        />
        <div className="grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            className="rounded-md bg-gray-500 p-1 text-sm text-white transition hover:bg-gray-600"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleAddItem}
            disabled={addItem.isLoading}
            className="rounded-md bg-violet-500 p-1 text-sm text-white transition hover:bg-violet-600"
          >
            {addItem.isLoading ? "Adding..." : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemModal;
