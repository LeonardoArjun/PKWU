"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (!query) return;
    router.push(`/search?q=${query}`);
  };

  return (
    <div className="flex justify-center w-2/3">
      <div className="flex border rounded-lg overflow-hidden shadow-md w-full bg-[#E5E5E5] ">
        <input
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="px-4 py-2 w-64 outline-none text-black"
        />
      </div>
    </div>
  );
}
