import React from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  placeholder?: string;
  onChange?: (value: string) => void;
  value?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search by location, N°, service ...",
  onChange,
  value,
}) => {
  return (
    <div className="relative w-full max-w-3xl">
      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 z-20"
        size={18}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-2 rounded-xl shadow-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 relative bg-neutral-100 z-10"
      />
    </div>
  );
};

export default SearchBar;
