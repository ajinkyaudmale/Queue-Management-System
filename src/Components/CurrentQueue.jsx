import React from "react";

function CurrentQueue({ data, onUpdate, onRemove }) {
  return (
    <>
      <div className="box bg-gray-700 w-[60%] h-85 p-4 overflow-y-scroll scrollbar-hide">
        <h2 className="text-4xl font-semibold text-blue-200 tracking-tighter mb-2">
          Current Queue
        </h2>
        {data.length === 0 ? (
          <p className="text-6xl text-center mt-20 tracking-wide font-extrabold text-blue-400">
            No data Found
          </p>
        ) : (
          <div className="box">
            {data.map((cust) => (
              <div
                className="queue-items mb-3 p-3 bg-gray-600 rounded"
                key={cust.id}
              >
                <div className="cust-info flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold">{cust.input}</h3>
                    <p className="text-sm text-gray-300">{cust.service}</p>
                    <p className="text-xs text-blue-300">
                      Status: {cust.status}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => onUpdate(cust.id, "Processing")}
                      className="px-3 py-1 bg-blue-500 rounded text-sm"
                    >
                      Process
                    </button>
                    <button
                      onClick={() => onUpdate(cust.id, "Completed")}
                      className="px-3 py-1 bg-green-500 rounded text-sm"
                    >
                      Complete
                    </button>
                    <button
                      onClick={() => onRemove(cust.id)}
                      className="px-3 py-1 bg-red-500 rounded text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default CurrentQueue;
