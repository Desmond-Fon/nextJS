import React from 'react'

function Dashboard() {
  return (
    <div>
      <div className="p-4 bg-white flex justify-between items-center">
        <h1 className="text-xl font-bold ">
          Dashboard
        </h1>

        <div>
          <button className="bg-blue-500 text-white p-3 rounded-full font-semibold">
            DF
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard