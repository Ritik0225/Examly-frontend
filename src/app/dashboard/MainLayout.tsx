import Sidebar from "@/components/shared/Sidebar";
import "../globals.css";
import Topbar from "@/components/shared/Topbar";
import React from "react";

export default function Mainlayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Topbar />
          <main className="bg-gray-100 flex-1 p-6">{children}</main>
        </div>
      </div>
    </>
  );
}
