import { Bell, Search, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white border-b px-8 py-4 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <Search size={20} className="text-gray-500" />
        <input
          placeholder="Search..."
          className="outline-none"
        />
      </div>

      <div className="flex items-center gap-5">
        <Bell size={20} />

        <UserCircle size={32} />
      </div>
    </header>
  );
}