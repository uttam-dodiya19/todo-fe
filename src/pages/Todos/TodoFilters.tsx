import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import FormDropdown from "@/components/common/FormDropdown/FormDropdown";
import Search from "@/components/Search";

type TodoFiltersProps = {
  search: string;
  onSearchChange: (val: string) => void;
  priority: string;
  onPriorityChange: (val: string) => void;
  completed: boolean | undefined;
  onCompletedChange: (val: boolean | undefined) => void;
};

export default function TodoFilters({
  search,
  onSearchChange,
  priority,
  onPriorityChange,
  completed,
  onCompletedChange,
}: TodoFiltersProps) {
  const status = completed === undefined ? "all" : completed ? "done" : "open";

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-1">
      <ToggleButtonGroup
        exclusive
        fullWidth
        size="small"
        className="col-span-2 md:col-span-1"
        aria-label="Status"
        value={status}
        onChange={(_, value: string | null) => {
          // null means the selected button was clicked again
          if (value) {
            onCompletedChange(value === "all" ? undefined : value === "done");
          }
        }}
      >
        <ToggleButton value="all">All</ToggleButton>
        <ToggleButton value="open">To do</ToggleButton>
        <ToggleButton value="done">Done</ToggleButton>
      </ToggleButtonGroup>
      <FormDropdown
        label="Priority"
        value={priority}
        onChange={(e) => onPriorityChange(e.target.value)}
        options={[
          { label: "All priorities", value: "all" },
          { label: "High", value: "high" },
          { label: "Medium", value: "medium" },
          { label: "Low", value: "low" },
        ]}
      />
      <Search
        onSearch={onSearchChange}
        placeholder="Search"
        initialValue={search}
      />
    </div>
  );
}
