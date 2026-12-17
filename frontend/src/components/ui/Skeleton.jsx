const Bar = ({ className }) => <div className={`bg-line/60 ${className}`} />;

export const StoryListSkeleton = () => (
  <div className="animate-pulse divide-y divide-line" aria-busy="true">
    {[1, 2, 3].map((row) => (
      <div key={row} className="flex gap-6 py-8">
        <div className="flex-1 space-y-3">
          <Bar className="h-3 w-24" />
          <Bar className="h-7 w-3/4" />
          <Bar className="h-4 w-full" />
        </div>
        <Bar className="arch h-24 w-24 sm:h-32 sm:w-48" />
      </div>
    ))}
  </div>
);

export const PageSkeleton = () => (
  <div className="page-narrow animate-pulse space-y-5 py-12" aria-busy="true">
    <Bar className="h-3 w-32" />
    <Bar className="h-12 w-full" />
    <Bar className="h-12 w-2/3" />
    <Bar className="h-72 w-full" />
    <Bar className="h-4 w-full" />
    <Bar className="h-4 w-5/6" />
  </div>
);
