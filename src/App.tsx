import { useEffect, useState } from "react";
import DataExplorer from "./components/display/DataExplorer";
import QueryInputPanel from "./components/search/QueryInputPanel";
import CategoryNavigator from "./components/interface/CategoryNavigator";
import { data, type SearchResultItem } from "./data";
import useDebounce from "./hooks/use-debounce";

const sleep = () => {
  const randMs = Math.floor(Math.random() * 1000) + 1500;
  return new Promise((resolve) => setTimeout(resolve, randMs));
};

function App() {
  const [query, setQuery] = useState("");
  const [currentTab, setCurrentTab] = useState<
    "all" | "files" | "people" | "chats" | "lists"
  >("all");
  const [allowedTabs, setAllowedTabs] = useState<
    Array<"files" | "people" | "chats" | "lists">
  >(["files", "people", "chats"]);
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [resultsLoading, setResultsLoading] = useState(false);
  const { debouncedValue: debouncedQuery, clear: clearDebouncedQuery } =
    useDebounce(query, 500);
  const [showUI, setShowUI] = useState(false);

  useEffect(() => {
    (async () => {
      if (!debouncedQuery) return;
      setResultsLoading(true);
      await sleep();
      const filteredResults = data.filter((r) => {
        if (r.name.toLowerCase().includes(debouncedQuery.toLowerCase()))
          return r;
      });
      setResults(filteredResults);
      setResultsLoading(false);
    })();
  }, [debouncedQuery]);

  useEffect(() => {
    if (!query && debouncedQuery) {
      setResults([]);
      clearDebouncedQuery();
      setResultsLoading(false);
    }
  }, [query, clearDebouncedQuery, debouncedQuery]);

  const fileCount = results.filter(
    (r) => r.type === "file" || r.type === "folder"
  ).length;
  const peopleCount = results.filter((r) => r.type === "person").length;
  const listCount = results.filter((r) => r.type === "list").length;

  const visibleResults = results.filter((r) => {
    if (currentTab === "all") return true;
    if (currentTab === "files") return r.type === "file" || r.type === "folder";
    if (currentTab === "people") return r.type === "person";
    if (currentTab === "lists") return r.type === "list";
    return false;
  });

  const shouldShowUI = debouncedQuery.trim().length > 0;

  useEffect(() => {
    setShowUI(shouldShowUI);
  }, [shouldShowUI]);

  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center">
      <div className="relative w-[760px] rounded-2xl bg-white border border-neutral-200 shadow-lg overflow-hidden">
        <QueryInputPanel
          query={query}
          setQuery={setQuery}
          loading={resultsLoading}
        />
        {showUI && (
          <div className="overflow-hidden">
            <div className="max-h-[542px]">
              <CategoryNavigator
                filteredCount={results.length}
                fileCount={fileCount}
                peopleCount={peopleCount}
                listCount={listCount}
                currentTab={currentTab}
                onTabChange={(tab) => setCurrentTab(tab)}
                allowedTabs={allowedTabs}
                onAllowedTabsChange={setAllowedTabs}
              />
              <DataExplorer
                query={debouncedQuery}
                loading={resultsLoading}
                visibleResults={visibleResults}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
