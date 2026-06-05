import { useState } from "react";

const ItemCounter = ({name, quantity = 1}) => {
  const [item, setItem] = useState(quantity);

  const handleAdd = () => {
    setItem(item + 1)
  }
  const handleSubtract = () => {
    if(item === 1) return;
     setItem(item - 1)
  }
  return (
    <>
      <section className="flex items-center gap-4 py-2">
        <p className="flex items-start w-32">{name}</p>
        <button
          className="bg-gray-200 border border-gray-900 cursor-pointer px-4 py-2 rounded-lg"
          onClick={() => handleSubtract()}
        >
          -1
        </button>
        <span className={`text-center w-20 ${item === 1 ? "text-red-600" : "text-green-600"}`}>{item}</span>
        <button onClick={() => handleAdd()} className="bg-gray-200 border border-gray-900 cursor-pointer px-4 py-2 rounded-lg">
          +1
        </button>
      </section>
    </>
  );
};

export default ItemCounter;
