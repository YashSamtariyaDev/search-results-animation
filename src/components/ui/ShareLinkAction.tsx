import { Check, Link as LinkIcon } from "lucide-react";
import { useState } from "react";
import { HoverInfo } from "./HoverInfo";

type ShareLinkActionProps = {
  id: number;
  url: string;
};

export function ShareLinkAction({ id, url }: ShareLinkActionProps) {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleCopyLink = async (id: number, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      console.log("copied", id);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1200);
    } catch {
      // no-op if clipboard API not available
    }
  };

  return (
    <HoverInfo
      label={
        copiedId ? (
          <span className="flex items-center gap-0.5">
            <Check className="size-4" />
            Link copied!
          </span>
        ) : (
          "Copy link"
        )
      }
    >
      <button
        className="p-1.5 rounded-md border border-transparent text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100 cursor-pointer"
        onClick={() => handleCopyLink(id, url)}
        aria-label="Copy link"
      >
        <LinkIcon className="h-4 w-4" />
      </button>
    </HoverInfo>
  );
}

export default ShareLinkAction;