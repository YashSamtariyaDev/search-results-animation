import {
  ArrowUpRight,
  File,
  Folder,
  Image,
  Menu,
  Play,
} from "lucide-react";
import type { SearchResultItem } from "../../data";
import { getRelativeTimeLabel } from "../../utils";
import TextHighlighter from "../common/TextHighlighter";
import ShareLinkAction from "../ui/ShareLinkAction";

type ContentCardProps = {
  item: SearchResultItem;
  query: string;
};

export function ContentCard({ item, query }: ContentCardProps) {
  return (
    <li className="group flex items-center gap-3 px-2 py-3 hover:bg-neutral-50">
      <div className="relative h-10 w-10 rounded-md bg-neutral-200 grid place-items-center">
        {(item.type === "file" || item.type === "folder" || item.type === "list") && (
          <span className="text-neutral-600">
            {item.type === "folder" && <Folder className="size-4" />}
            {item.type === "list" && <Menu className="size-4" />}
            {item.type === "file" && (
              <>
                {item.format === "image" && <Image className="size-4" />}
                {item.format === "video" && <Play className="size-4" />}
                {item.format === "text" && <File className="size-4" />}
              </>
            )}
          </span>
        )}
        {item.type === "person" && (
          <>
            <img
              src={item.avatar}
              alt={item.name}
              className="h-full w-full object-cover rounded-md"
            />
            <span
              className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white ${
                item.lastActive === "now"
                  ? "bg-green-500"
                  : "bg-yellow-500"
              }`}
            />
          </>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="truncate text-[15px] font-medium text-neutral-900">
            <TextHighlighter text={item.name} query={query} />
          </p>
          {item.type === "folder" && (
            <span className="shrink-0 text-xs rounded-full bg-neutral-100 border border-neutral-200 px-1 text-neutral-500">
              {item.childrenCount} Files
            </span>
          )}
        </div>
        <p className="mt-0.5 space-x-1 text-sm text-neutral-500 truncate">
          {(item.type === "file" || item.type === "folder") && item.parentFolder && (
            <>
              <span>{`in ${item.parentFolder.name}`}</span>
              <span>•</span>
            </>
          )}
          {item.type === "list" && (
            <>
              <span>{item.itemCount} items</span>
              <span>•</span>
            </>
          )}
          <span>
            {item.type === "person"
              ? item.lastActive === "now"
                ? "Active Now"
                : `Active ${getRelativeTimeLabel(
                    new Date(item.lastActive)
                  )} ago`
              : `Edited ${getRelativeTimeLabel(
                  new Date(item.updatedAt)
                )} ago`}
          </span>
        </p>
      </div>
      <div className="ml-3 flex items-center gap-2 opacity-0 group-hover:opacity-100">
        <ShareLinkAction id={item.id} url={item.url} />
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-800"
        >
          <span>New Tab</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </li>
  );
}

export default ContentCard;