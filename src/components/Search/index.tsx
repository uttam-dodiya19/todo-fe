import React, { useState, useEffect } from "react";
import { TextField } from "@mui/material";
import { Search as SearchIcon } from "lucide-react";
import { useDebounce } from "@/hooks/useDebounce";

interface SearchProps {
  onSearch: (value: string) => void;
  placeholder?: string;
  initialValue?: string;
}

const Search = ({ onSearch, placeholder, initialValue = "" }: SearchProps) => {
  const [inputValue, setInputValue] = useState(initialValue);
  const debouncedSearch = useDebounce(inputValue, 500);

  useEffect(() => {
    onSearch(debouncedSearch);
  }, [debouncedSearch, onSearch]);

  return (
    <TextField
      fullWidth
      placeholder={placeholder || "Search tasks..."}
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      slotProps={{
        input: {
          startAdornment: (
            <SearchIcon size={18} className="mr-2 text-slate-400" />
          ),
        },
      }}
      size="small"
    />
  );
};

export default Search;
