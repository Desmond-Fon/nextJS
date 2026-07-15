import React from "react";
import TopNav from "../components/TopNav";
import Link from "next/link";

export const subscriptionPlans = [
  {
    id: 1,
    name: "Basic",
    price: 10,
    features: ["1000 messages", "10000 characters", "10000 characters"],
    description: "For small businesses and personal use",
  },
  {
    id: 2,
    name: "Pro",
    price: 20,
    features: ["10000 messages", "100000 characters", "100000 characters"],
    description: "For medium businesses and personal use",
  },
  {
    id: 3,
    name: "Enterprise",
    price: 30,
    features: ["100000 messages", "1000000 characters", "1000000 characters"],
    description: "For large businesses and personal use",
  },
];

function Subscription() {
  return (
    <div className="">
      <TopNav title="Subscription" />

      <div className="grid grid-cols-3 gap-4 mt-4 p-4">
        {subscriptionPlans.map((plan) => (
          <Link href={`/dashboard/subscription/${plan.id}`} key={plan.id} className="border border-gray-200 rounded-lg p-4 shadow-md bg-white hover:bg-gray-100 transition-all duration-300 cursor-pointer">
            <h2 className="text-lg font-bold">{plan.name}</h2>
            <p className="text-sm text-gray-500">{plan.price}</p>
            <p className="text-sm text-gray-500">{plan.description}</p>
            <ul className="list-disc list-inside">
              {plan.features.map((feature) => (
                <li key={feature} className="text-sm text-gray-500">
                  {feature}
                </li>
              ))}
            </ul>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Subscription;
