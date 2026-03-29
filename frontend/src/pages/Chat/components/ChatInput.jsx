// ChatInput - Message input form
import { forwardRef } from "react";
import { Send } from "lucide-react";

const ChatInput = forwardRef(({ value, onChange, onSubmit, isOnline }, ref) => {
  return (
    <div className="p-4 border-t border-base-200">
      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          ref={ref}
          className="input input-bordered flex-1 bg-base-200/50 focus:bg-base-100"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={isOnline ? "Type a message..." : "You're offline..."}
          disabled={!isOnline}
        />
        <button
          type="submit"
          disabled={!value.trim() || !isOnline}
          className="btn btn-primary btn-square"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
});

ChatInput.displayName = 'ChatInput';

export default ChatInput;
