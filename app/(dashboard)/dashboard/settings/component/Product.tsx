"use client";
import { useEffect, useState } from "react";
import Loading from "../loading";
import { useSearchParams } from "next/navigation";

type Data = {
  name: string;
  address: string;
  gender: string;
  age: number;
  isRich: boolean;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

function Product() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name");

  const [data, setData] = useState<Data | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${apiUrl}/c/d955-c694-4f8c-b54b`).then((response) => {
      response.json().then((data) => {
        setData(data);
        setLoading(false);
      });
    });
  }, []);

  return (
    <div>
      {loading ? (
        <Loading />
      ) : (
        data && (
          <div className="p-4">
            <p className="text-sm text-gray-500">Name: {name}</p>
            <h1 className="text-2xl font-bold">Settings</h1>
            <p className="text-sm text-gray-500">Name: {data.name}</p>
            <p className="text-sm text-gray-500">Address: {data.address}</p>
            <p className="text-sm text-gray-500">Gender: {data.gender}</p>
            <p className="text-sm text-gray-500">Age: {data.age}</p>
            <p className="text-sm text-gray-500">
              Is Rich: {data.isRich ? "Yes" : "No"}
            </p>
          </div>
        )
      )}
    </div>
  );
}

export default Product;
