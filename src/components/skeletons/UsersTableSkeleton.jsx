import SkeletonBlock from "./SkeletonBlock";
import { useCan } from "../../permissions/useCan";

export default function UsersTableSkeleton({ rows = 6 }) {
  const { can } = useCan();

  return (
    <tbody>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i} className="border-b">
          {can("user.update") && (
            <td className="p-3">
              <SkeletonBlock width="w-4" height="h-4" />
            </td>
          )}

          <td className="p-3">
            <SkeletonBlock width="w-32" />
          </td>

          <td className="p-3">
            <SkeletonBlock width="w-48" />
          </td>

          <td className="p-3">
            <SkeletonBlock width="w-28" />
          </td>

          <td className="p-3">
            <SkeletonBlock width="w-20" />
          </td>

          {can("user.update") && (
            <td className="p-3">
              <SkeletonBlock width="w-24" />
            </td>
          )}
        </tr>
      ))}
    </tbody>
  );
}
