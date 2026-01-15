import React, { useState } from "react";
import AddToQueue from "./Components/AddToQueue";
import CurrentQueue from "./Components/CurrentQueue";

const App = () => {
  const [Queue, setQueue] = useState([]);

  const addToQueue = (data) => {
    setQueue([...Queue, { ...data, id: Date.now(), status: "Waiting" }]);
  };

  const updateStatus = (id, newStatus) => {
    setQueue(
      Queue.map((cust) => {
        if (cust.id === id) return { ...cust, status: newStatus };
        return cust;
      })
    );
  };

  const removeCust = (id) => {
    setQueue(Queue.filter((cust) => cust.id !== id));
  };

  return (
    <div className="main h-screen w-full bg-zinc-900 text-white ">
      <div className="pt-26">
        <h1 className="text-center text-5xl font-semibold tracking-tighter text-blue-400">
          Queue Management Application
        </h1>
        <div className="div mt-10 flex gap-5 justify-evenly">
          <AddToQueue add={addToQueue} />
          <CurrentQueue
            data={Queue}
            onUpdate={updateStatus}
            onRemove={removeCust}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
