export function ProductSkeleton() {
  return (
    <div className="flex flex-col" aria-hidden="true">
      <div className="aspect-[3/4] w-full skeleton-shimmer" />
      <div className="pt-4 space-y-2.5">
        <div className="h-3 w-20 skeleton-shimmer" />
        <div className="h-5 w-3/4 skeleton-shimmer" />
        <div className="h-4 w-16 skeleton-shimmer" />
      </div>
    </div>
  );
}
