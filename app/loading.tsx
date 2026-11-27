import { Skeleton } from "@/components/ui/Skeleton";

/** Route-level skeleton shimmer in Mist. */
export default function Loading() {
  return (
    <div className="px-5 pb-24 pt-[calc(88px+64px)] lg:px-12" role="status" aria-label="Loading">
      <div className="container-site flex flex-col gap-6">
        <Skeleton className="h-3 w-40" />
        <Skeleton className="h-16 w-3/4 max-w-2xl" />
        <Skeleton className="h-16 w-1/2 max-w-xl" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Skeleton className="aspect-[4/3]" />
          <Skeleton className="aspect-[4/3]" />
          <Skeleton className="aspect-[4/3]" />
        </div>
      </div>
    </div>
  );
}
