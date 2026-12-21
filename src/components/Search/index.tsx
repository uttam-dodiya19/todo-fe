import { useState, useEffect } from "react";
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
        htmlInput: { "aria-label": "Search tasks" },
        input: {
          startAdornment: (
            <SearchIcon size={16} strokeWidth={1.5} className="mr-2 text-muted" />
          ),
        },
      }}
      size="small"
    />
  );
};

export default Search;
