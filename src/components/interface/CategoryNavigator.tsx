import { Paperclip, Search, Users } from "lucide-react";
import { useEffect } from "react";
import PreferencesPanel from "./PreferencesPanel";

const tabs: {
  label: string;
  icon: React.ElementType | null;
  value: "all" | "files" | "people" | "chats" | "lists";
}[] = [
  { label: "All", icon: null, value: "all" },
  { label: "Files", icon: Paperclip, value: "files" },
  { label: "People", icon: Users, value: "people" },
  { label: "Chats", icon: Search, value: "chats" },
  { label: "Lists", icon: null, value: "lists" },
];

type Props = {
  filteredCount: number;
  fileCount: number;
  peopleCount: number;
  listCount: number;
  currentTab: "all" | "files" | "people" | "chats" | "lists";
  onTabChange: (tab: "all" | "files" | "people" | "chats" | "lists") => void;
  allowedTabs: Array<"files" | "people" | "chats" | "lists">;
  onAllowedTabsChange: (tabs: Array<"files" | "people" | "chats" | "lists">) => void;
};

export default function CategoryNavigator({
  filteredCount,
  fileCount,
  peopleCount,
  listCount,
  currentTab,
  onTabChange,
  allowedTabs,
  onAllowedTabsChange,
}: Props) {
  const finalTabs = tabs.filter((tab) =>
    tab.value === "all" ? true : allowedTabs.includes(tab.value)
  );

  useEffect(() => {
    if (currentTab !== "all" && !allowedTabs.includes(currentTab)) {
      onTabChange("all");
    }
  }, [allowedTabs, currentTab, onTabChange]);

  return (
    <div className="flex items-center justify-between px-6 border-t border-neutral-200">
      <div className="flex items-center gap-5 text-sm">
        {finalTabs.map((tab) => (
          <div
            key={tab.value}
            className="flex items-center gap-2 text-neutral-900 cursor-pointer relative py-2.5 px-2"
            onClick={() => onTabChange(tab.value)}
          >
            {tab.icon && <tab.icon className="h-3.5 w-3.5" />}
            <span>{tab.label}</span>
            <span className="text-xs rounded-sm bg-neutral-100 border border-neutral-200 px-1.5 py-0.5 text-neutral-700">
              {tab.value === "all"
                ? filteredCount
                : tab.value === "files"
                ? fileCount
                : tab.value === "people"
                ? peopleCount
                : tab.value === "lists"
                ? listCount
                : 0}
            </span>
            {tab.value === currentTab && (
              <div className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-neutral-900" />
            )}
          </div>
        ))}
      </div>
      <PreferencesPanel
        allowedTabs={allowedTabs}
        onAllowedTabsChange={onAllowedTabsChange}
      />
    </div>
  );
}
