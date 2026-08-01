import { Bell, Search } from "lucide-react";

export default function Header() {

  return (

    <header className="h-20 bg-white border-b px-8 flex items-center justify-between">

      <div>

        <h2 className="text-2xl font-bold">

          Dashboard

        </h2>

      </div>

      <div className="flex items-center gap-4">

        <div className="flex items-center gap-2 rounded-lg border px-4 py-2">

          <Search size={18} />

          <input
            placeholder="Search..."
            className="outline-none"
          />

        </div>

        <button className="rounded-full p-3 hover:bg-slate-100">

          <Bell />

        </button>

        <img
          src="https://ui-avatars.com/api/?name=Manvitha"
          className="w-10 h-10 rounded-full"
        />

      </div>

    </header>

  );

}