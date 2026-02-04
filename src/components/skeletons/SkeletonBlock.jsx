export default function SkeletonBlock({
  width = "w-full",
  height = "h-4",
}) {
  return (
    <div
      className={`animate-pulse bg-gray-200 dark:bg-gray-800 rounded ${width} ${height}`}
      aria-hidden="true"
    />
  );
}
