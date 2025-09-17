import { Loader2, Search } from "lucide-react";
import { useEffect, useRef } from "react";

type Props = {
  loading: boolean;
  query: string;
  setQuery: (v: string) => void;
};

export default function QueryInputPanel({ query, setQuery, loading }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "s" &&
        inputRef.current &&
        document.activeElement !== inputRef.current
      ) {
        e.preventDefault();
        inputRef.current.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="h-16 px-6 flex items-center gap-3">
      {loading ? (
        <Loader2 className="size-5 text-neutral-400 animate-spin" />
      ) : (
        <Search className="size-5 text-neutral-400" />
      )}
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Searching is easier"
        className="flex-1 bg-transparent text-xl outline-none placeholder:text-neutral-400 text-neutral-800"
        aria-label="Search"
      />
      {query.trim().length > 0 && (
        <button
          className="text-sm font-medium text-neutral-600 underline underline-offset-2 cursor-pointer hover:text-neutral-800"
          onClick={() => setQuery("")}
        >
          Clear
        </button>
      )}
      {!(query.trim().length > 0) && (
        <div className="flex items-center gap-2 text-neutral-500">
          <div className="size-7 rounded-lg border border-neutral-200 bg-neutral-50 shadow-inner grid place-items-center">
            <span className="text-sm font-medium text-neutral-600">s</span>
          </div>
          <span className="text-sm font-medium text-neutral-400">
            quick access
          </span>
        </div>
      )}
    </div>
  );
}
