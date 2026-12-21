import { Skeleton } from "@mui/material";

const widths = ["62%", "78%", "55%", "70%", "48%"];

export default function TodoListSkeleton() {
  return (
    <div aria-label="Loading tasks" role="status">
      {widths.map((width) => (
        <div key={width} className="ruled">
          <div className="gutter items-center py-3">
            <Skeleton variant="rounded" width={16} height={16} />
          </div>
          <div className="flex-1 px-4 py-3">
            <Skeleton variant="text" width={width} />
          </div>
        </div>
      ))}
    </div>
  );
}
