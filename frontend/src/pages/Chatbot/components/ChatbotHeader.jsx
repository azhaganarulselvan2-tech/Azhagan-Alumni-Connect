// ChatbotHeader - Header in chat mode
import { Bot, RotateCcw } from "lucide-react";

const ChatbotHeader = ({ onClearChat }) => {
  return (
    <div className="flex items-center justify-between pb-4 border-b border-base-200 mb-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
          <Bot className="w-5 h-5 text-primary-content" />
        </div>
        <div>
          <h3 className="font-semibold text-base-content">Alumni Assistant</h3>
          <p className="text-xs text-base-content/50">Always here to help</p>
        </div>
      </div>
      <button
        onClick={onClearChat}
        className="btn btn-ghost btn-sm gap-2 text-base-content/60"
      >
        <RotateCcw className="w-4 h-4" />
        New Chat
      </button>
    </div>
  );
};

export default ChatbotHeader;
