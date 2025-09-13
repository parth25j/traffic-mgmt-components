import React from "react";
import { RiContractLeftLine } from "react-icons/ri";
import { IoIosPerson } from "react-icons/io";

const Sidenavbar = () => {
  return (
    <aside className="h-screen w-52 ">
      <nav className="h-full flex flex-col bg-white shadow-xl  border-r-0">
        <div className="p-4 flex items-center justify-center gap-3 border-b mb-2">
          <div className=" h-[40px] w-[40px]  rounded-2xl flex items-center justify-center bg-[#00d4f5] ">
            <div className="h-[20px] w-[20px] rounded-4xl bg-black"></div>
          </div>
          <h1 className=" font-extrabold text-2xl bg-[#00d4f5] bg-clip-text text-transparent border-black shadow-sm p-2">
            VAAU
          </h1>
          <RiContractLeftLine className="text-2xl text-red-500 cursor-pointer" />
        </div>

        {/* ^^Top section */}

        <div className="flex-1 m-2 rounded-md shadow-md">
            <ul>
                <li></li>
            </ul>
        </div>

        <div className=" border-t p-3 flex justify-center items-center gap-4">
          
          <span>
            <IoIosPerson className="rounded-4xl border-1 w-10 h-10 bg-purple-300 text-gray-600 cursor-pointer"/>
          </span>
          <div className=" flex flex-col bg-pink-200 p-2 rounded-sm">
             <h2 className="font-bold">test admin</h2>
            <h4 className="font-semibold text-gray-500 text-sm">test@amin.com</h4>

          </div>

        </div>

        {/* ^^bottom section */}
      </nav>
    </aside>
  );
};

export default Sidenavbar;
