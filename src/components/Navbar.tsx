"use client";
import { Bell, Menu, User } from "lucide-react";

 interface NavbarProps {
   onMenuClick: () => void;
 }

export default function Navbar({ onMenuClick }: NavbarProps) {

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white shadow-sm sticky top-0 z-20">
      {/* Menu button (visible only on mobile) */}
      <button
        className="md:hidden p-2 rounded-lg hover:bg-gray-100"
        onClick={onMenuClick}
      >
        <Menu className="text-gray-700" size={22} />
      </button>

      <h1 className="text-lg font-semibold text-gray-700 hidden md:block">
        Welcome to Dashboard
      </h1>

      <div className="flex items-center gap-4">
        <Bell className="text-gray-500 hover:text-indigo-600 cursor-pointer" />
        <div className="flex items-center gap-2">
          <User className="text-gray-500" />
          <span className="font-medium text-gray-700 hidden sm:block">
            Admin
          </span>
        </div>
      </div>
    </header>
  );
}
