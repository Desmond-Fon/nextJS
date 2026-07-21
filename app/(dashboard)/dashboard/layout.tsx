"use client";
import React, { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Loading from "./profile/loading";

function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  console.log(pathname);
  return (
    <Suspense fallback={<Loading />}>
      <div className="bg-gray-100 grid grid-cols-12 h-screen overflow-y-hidden">
        <div className="col-span-2 bg-white p-4 flex flex-col justify-between">
          <div className="flex flex-col gap-32">
            <Image src="/next.svg" alt="logo" width={100} height={50} />
            <div className="flex flex-col gap-16">
              <div className="flex flex-col gap-4">
                <h1 className="text-sm text-gray-400 font-semibold">
                  Dashboard
                </h1>
                <Link
                  className={
                    pathname === "/dashboard"
                      ? "bg-blue-400 rounded-md text-white px-4 py-2 font-semibold"
                      : "text-black px-4 hover:bg-gray-100 rounded-md py-2"
                  }
                  href="/dashboard"
                >
                  Dashboard
                </Link>
                <Link
                  className={
                    pathname === "/dashboard/profile"
                      ? "bg-blue-400 rounded-md text-white px-4 py-2 font-semibold"
                      : "text-black px-4 hover:bg-gray-100 rounded-md py-2"
                  }
                  href="/dashboard/profile"
                >
                  Profile
                </Link>
                <Link
                  className={
                    pathname === "/dashboard/settings"
                      ? "bg-blue-400 rounded-md text-white px-4 py-2 font-semibold"
                      : "text-black px-4 hover:bg-gray-100 rounded-md py-2"
                  }
                  href="/dashboard/settings?name=John"
                >
                  Settings
                </Link>
                <Link
                  className={
                    pathname === "/dashboard/subscription"
                      ? "bg-blue-400 rounded-md text-white px-4 py-2 font-semibold"
                      : "text-black px-4 hover:bg-gray-100 rounded-md py-2"
                  }
                  href="/dashboard/subscription"
                >
                  Subscription
                </Link>
              </div>
              <div className="flex flex-col gap-4">
                <h1 className="text-sm text-gray-400 font-semibold">Profile</h1>
                <Link
                  className={
                    pathname === "/dashboard/menu"
                      ? "bg-blue-400 rounded-md text-white px-4 py-2 font-semibold"
                      : "text-black px-4 hover:bg-gray-100 rounded-md py-2"
                  }
                  href="/dashboard/menu"
                >
                  Menu
                </Link>
                <Link
                  className={
                    pathname === "/dashboard/pricing"
                      ? "bg-blue-400 rounded-md text-white px-4 py-2 font-semibold"
                      : "text-black px-4 hover:bg-gray-100 rounded-md py-2"
                  }
                  href="/dashboard/pricing"
                >
                  Pricing
                </Link>
              </div>
            </div>
          </div>
          <button className="bg-blue-500 text-white p-2 rounded-md">
            Logout
          </button>
        </div>
        <div className="col-span-10 overflow-y-auto min-h-screen pb-10">{children}</div>
      </div>
    </Suspense>
  );
}

export default Layout;
