/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { subscriptionPlans } from "../page";
import TopNav from "../../components/TopNav";
import { useParams, useRouter } from "next/navigation";
import NotFound from "./not-found";
import { useState } from "react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function Details() {
  const { id } = useParams();
  const router = useRouter();
  const [plan, setPlan] = useState<any>(null);
  // const plan = subscriptionPlans.find((plan) => plan.id === Number(id));

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`).then((response) => {
      response.json().then((data) => {
        setPlan(data);
      });
    });
  }, [id]);

  console.log(plan)

  
  if(plan === undefined) {
    return NotFound();
  }

  const handleBack = () => {
    router.back();
  };
  
  return (
    <div>
      <TopNav title="Subscription Details" />

      <div className="p-4">
        <Button size={"icon"} variant={"link"} onClick={handleBack}>Back</Button>
        <button
          className="bg-blue-500 text-white p-2 rounded-md"
          onClick={handleBack}
        >
          Back
        </button>

        <Input placeholder="Search" className="" />
      </div>

      <div className="p-4 mt-4">
        <div className="border border-gray-200 rounded-lg p-4 shadow-md bg-white w-[500px]">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">{plan?.name}</h1>
            <p className="text-sm text-gray-500">{plan?.price}</p>
          </div>
          <p className="text-sm text-gray-500">{plan?.description}</p>
          <ul className="list-disc list-inside">
            {/* {plan?.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))} */}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Details;
