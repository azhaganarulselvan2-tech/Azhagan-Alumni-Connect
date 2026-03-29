// ChatbotInput - Chat input at the bottom
import { ArrowUp } from "lucide-react";

const ChatbotInput = ({ message, setMessage, onSend, loading }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="pt-4 border-t border-base-200 mt-4">
      <form onSubmit={(e) => { e.preventDefault(); onSend(); }} className="flex items-end gap-3">
        <div className="flex-1 bg-base-200 rounded-2xl p-3">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            className="w-full bg-transparent border-0 outline-none resize-none text-base-content placeholder-base-content/40 text-sm min-h-[24px] max-h-[120px]"
            rows={1}
            disabled={loading}
          />
        </div>
        <button
          type="submit"
          disabled={loading || !message.trim()}
          className="btn btn-primary btn-circle shrink-0"
        >
          {loading ? (
            <span className="loading loading-spinner loading-sm"></span>
          ) : (
            <ArrowUp className="w-5 h-5" />
          )}
        </button>
      </form>
      <p className="text-xs text-base-content/40 text-center mt-3">
        AI can make mistakes. Verify important information.
      </p>
    </div>
  );
};

export default ChatbotInput;
