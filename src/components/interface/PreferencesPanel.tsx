import { Menu, Paperclip, Search, Settings, Users } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import ToggleControl from "../ui/ToggleControl";

const tabs: {
  label: string;
  icon: React.ElementType;
  value: "files" | "people" | "chats";
}[] = [
  { label: "Files", icon: Paperclip, value: "files" },
  { label: "People", icon: Users, value: "people" },
  { label: "Chats", icon: Search, value: "chats" },
];

type Props = {
  allowedTabs: Array<"files" | "people" | "chats" | "lists">;
  onAllowedTabsChange: (tabs: Array<"files" | "people" | "chats" | "lists">) => void;
};

export default function PreferencesPanel({
  allowedTabs,
  onAllowedTabsChange,
}: Props) {
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsSettingsOpen(false);
      }
    };

    if (isSettingsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSettingsOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="relative p-2 rounded-lg shrink-0 cursor-pointer text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100"
        onClick={() => setIsSettingsOpen((v) => !v)}
      >
        <Settings
          className={`size-4 ${
            isSettingsOpen ? "rotate-[60deg]" : ""
          }`}
        />
      </button>
      {isSettingsOpen && (
        <div className="absolute right-0 top-full mt-2 z-50 w-52 rounded-xl border border-neutral-200 bg-white shadow-xl">
          <div className="p-2 text-sm">
            {tabs.map((tab) => (
              <div key={tab.value} className="flex items-center justify-between px-2 py-2 rounded-lg hover:bg-neutral-50">
                <div className="flex items-center gap-2 text-neutral-700">
                  <tab.icon className="size-4" />
                  <span>{tab.label}</span>
                </div>
                <ToggleControl
                    checked={allowedTabs.includes(tab.value)}
                    onCheckedChange={(checked: boolean) => {
                    if (checked) {
                      onAllowedTabsChange([...allowedTabs, tab.value]);
                    } else {
                      onAllowedTabsChange(allowedTabs.filter(t => t !== tab.value));
                    }
                  }}
                />
              </div>
            ))}
            <div className="flex items-center justify-between px-2 py-2 rounded-lg hover:bg-neutral-50">
              <div className="flex items-center gap-2 text-neutral-700">
                <Menu className="size-4" />
                <span>Lists</span>
              </div>
              <ToggleControl
                    checked={allowedTabs.includes("lists")}
                    onCheckedChange={(checked: boolean) => {
                  if (checked) {
                    onAllowedTabsChange([...allowedTabs, "lists"]);
                  } else {
                    onAllowedTabsChange(allowedTabs.filter(tab => tab !== "lists"));
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
