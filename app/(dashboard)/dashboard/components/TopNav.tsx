import React from 'react'

function TopNav({title}: {title: string}) {
  return (
    <div className="p-4 bg-white flex justify-between items-center">
      <h1 className="text-xl font-bold ">{title}</h1>

      <div>
        <button className="bg-blue-500 text-white p-3 rounded-full font-semibold">
          DF
        </button>
      </div>
    </div>
  );
}

export default TopNav