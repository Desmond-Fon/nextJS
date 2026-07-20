'use client';
function NotFound() {
    console.log('not found page')
    return (
        <div className="flex flex-col items-center justify-center h-screen">
      <h2 className="text-2xl font-bold">Not Found</h2>
      <p className="text-gray-500">
        The subscription you are looking for does not exist.
      </p>
    </div>
  );
}

export default NotFound;