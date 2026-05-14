import { Box, Skeleton } from "@mui/material";

export default function TodoListSkeleton() {
  // Create 6 skeleton items to fill the grid
  const skeletonItems = Array.from({ length: 6 });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {skeletonItems.map((_, index) => (
        <Box
          key={index}
          className="glass-card p-4 flex items-center justify-between gap-4"
          sx={{ background: "rgba(255, 255, 255, 0.03)" }}
        >
          <div className="flex items-center gap-4 flex-1">
            {/* Checkbox Skeleton */}
            <Skeleton
              variant="circular"
              width={24}
              height={24}
              sx={{ bgcolor: "rgba(255, 255, 255, 0.05)" }}
            />
            
            <div className="flex-1 min-w-0">
              {/* Title Skeleton */}
              <Skeleton
                variant="text"
                width="70%"
                height={24}
                sx={{ bgcolor: "rgba(255, 255, 255, 0.05)" }}
              />
              
              <div className="flex items-center gap-2 mt-1">
                {/* Priority Dot Skeleton */}
                <Skeleton
                  variant="circular"
                  width={8}
                  height={8}
                  sx={{ bgcolor: "rgba(255, 255, 255, 0.05)" }}
                />
                {/* Priority Label Skeleton */}
                <Skeleton
                  variant="text"
                  width="40px"
                  height={16}
                  sx={{ bgcolor: "rgba(255, 255, 255, 0.05)" }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Action Buttons Skeletons */}
            <Skeleton
              variant="circular"
              width={32}
              height={32}
              sx={{ bgcolor: "rgba(255, 255, 255, 0.05)" }}
            />
            <Skeleton
              variant="circular"
              width={32}
              height={32}
              sx={{ bgcolor: "rgba(255, 255, 255, 0.05)" }}
            />
          </div>
        </Box>
      ))}
    </div>
  );
}
