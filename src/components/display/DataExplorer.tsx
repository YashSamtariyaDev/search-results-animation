import type { SearchResultItem } from "../../data";
import ContentCard from "./ContentCard";

type Props = {
  query: string;
  loading: boolean;
  visibleResults: SearchResultItem[];
};

export default function DataExplorer({ loading, visibleResults, query }: Props) {
  return (
    <div
      className="px-4 py-2 border-t border-neutral-200 overflow-y-auto"
      style={{ maxHeight: "498px" }}
    >
      {loading ? (
        <ul className="divide-y divide-neutral-100">
          {Array.from({ length: 6 }).map((_, i) => (
            <li
              key={i}
              className="flex items-center gap-3 px-2 py-3.5 animate-pulse"
            >
              <div className="h-10 w-10 rounded-md bg-neutral-200" />
              <div className="flex-1 flex flex-col gap-2">
                <div className="h-3 w-52 rounded bg-neutral-200" />
                <div className="mt-2 h-2.5 w-36 rounded bg-neutral-100" />
              </div>
            </li>
          ))}
        </ul>
      ) : visibleResults.length === 0 ? (
        <div className="px-2 py-8 text-center text-sm text-neutral-500">
          No results with current filters
        </div>
      ) : (
        <ul className="divide-y divide-neutral-100">
          {visibleResults.map((item) => (
            <ContentCard key={item.id} item={item} query={query} />
          ))}
        </ul>
      )}
    </div>
  );
}
