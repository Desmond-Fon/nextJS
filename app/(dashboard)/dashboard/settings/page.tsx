'use client'
import { useEffect, useState } from 'react'
import TopNav from '../components/TopNav'

type Data = {
  name: string
  address: string
  gender: string
  age: number
  isRich: boolean
}

function Settings() {
  const [data, setData] = useState<Data | null>(null)

  useEffect(() => {
    fetch('https://dummyjson.com/c/d955-c694-4f8c-b54b')
      .then(response => response.json())
      .then(data => setData(data))
  }, [])

  return (
    <div>
      <TopNav title="Settings" />

      {data &&<div className="p-4">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-gray-500">Name: {data.name}</p>
        <p className="text-sm text-gray-500">Address: {data.address}</p>
        <p className="text-sm text-gray-500">Gender: {data.gender}</p>
        <p className="text-sm text-gray-500">Age: {data.age}</p>
        <p className="text-sm text-gray-500">
          Is Rich: {data.isRich ? "Yes" : "No"}
        </p>
      </div>}
    </div>
  );
}

export default Settings