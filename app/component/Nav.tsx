"use client"
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Nav() {
    const pathname = usePathname();

  return (
    <div className="py-4 bg-gray-100">
        <div className="flex justify-between items-center text-black w-[70vw] mx-auto">
          <div>
            <Image src="/next.svg" alt="logo" width={100} height={50} quality={100} />
            {/* <img src="/next.svg" alt="" /> */}
          </div>
          <div className="flex gap-6 items-center">
            <Link className={pathname === "/" ? "font-semibold text-black" : "font-medium text-grey-700"} href='/' >Home</Link>
            <Link className={pathname === "/about" ? "font-semibold text-black" : "font-medium text-grey-700"} href='/about'>About</Link>
            <Link className={pathname === "/services" ? "font-semibold text-black" : "font-medium text-grey-700"} href='/services'>Services</Link>
            <Link className={pathname === "/contact" ? "font-semibold text-black" : "font-medium text-grey-700"} href='/contact'>Contact</Link>
            
          </div>
          <div>
            <button className="bg-black text-white px-4 py-2 rounded-full">Login</button>
          </div>
        </div>
    </div>
  );
}

export default Nav;
