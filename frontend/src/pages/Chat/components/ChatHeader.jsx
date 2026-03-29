// ChatHeader - Header inside the chat box
import { Hash } from "lucide-react";

const ChatHeader = ({ memberCount }) => {
  return (
    <div className="px-5 py-4 border-b border-base-200 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Hash className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-base-content">general</h3>
          <p className="text-xs text-base-content/50">{memberCount} members</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
        <span className="text-xs text-base-content/50">Live</span>
      </div>
    </div>
  );
};

export default ChatHeader;
