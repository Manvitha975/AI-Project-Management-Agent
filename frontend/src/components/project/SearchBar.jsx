import { Search } from "lucide-react";

export default function SearchBar({
  value,
  onChange,
}) {

  return (

    <div className="flex items-center border rounded-lg px-4 py-2 bg-white">

      <Search size={18} />

      <input
        className="ml-3 outline-none w-full"
        placeholder="Search Projects..."
        value={value}
        onChange={(e)=>onChange(e.target.value)}
      />

    </div>

  );

}