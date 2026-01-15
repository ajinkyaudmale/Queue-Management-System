import React, { useState } from "react";

function AddToQueue({ add }) {
  let [input, setInput] = useState("");
  let [service, setService] = useState("Consultant");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && service.trim()) {
      add({ input, service });
      setInput("");
      setService("Consultant");
    }
  };
  return (
    <form action="" onSubmit={handleSubmit}>
      <div className="container bg-zinc-700 w-md flex flex-col gap-5 p-10">
        <h1 className="text-4xl tracking-tight font-extrabold text-white ">
          Add to Queue
        </h1>
        <input
          className="px-12 py-3 border-2 border-white text-white placeholder-[#ffffff]"
          type="text"
          name="Name"
          id="Name"
          placeholder="Name"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
          }}
        />

        <select
          className="px-12 py-3 border-2 border-white text-white placeholder-[#ffffff]"
          name="Select-service"
          id="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option className="text-black" value="Consultant">
            Consultant
          </option>
          <option className="text-black" value="Payment">
            Payment
          </option>
          <option className="text-black" value="Support">
            Support
          </option>
        </select>

        <button
          className="px-12 py-3 border-2 border-white text-white bg-blue-400"
          type="Submit"
        >
          Submit
        </button>
      </div>
    </form>
  );
}

export default AddToQueue;
