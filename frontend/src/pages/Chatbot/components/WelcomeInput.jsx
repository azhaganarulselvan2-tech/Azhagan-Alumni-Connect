// WelcomeInput - Main input card on welcome screen
import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowUp } from "lucide-react";

const WelcomeInput = forwardRef(({ 
  message, 
  setMessage, 
  onSend, 
  loading 
}, ref) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="w-full max-w-2xl mb-10"
    >
      <div className="bg-base-100 border border-base-300 rounded-2xl shadow-sm p-4">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-base-content/40 mt-1 shrink-0" />
          <textarea
            ref={ref}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask AI a question or make a request..."
            className="flex-1 bg-transparent border-0 outline-none resize-none text-base-content placeholder-base-content/40 min-h-[80px]"
            rows={3}
          />
        </div>
        
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-base-200">
          <div className="text-xs text-base-content/40">
            Press Enter to send
          </div>
          <button
            onClick={onSend}
            disabled={!message.trim() || loading}
            className="btn btn-primary btn-sm btn-circle"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
});

WelcomeInput.displayName = 'WelcomeInput';

export default WelcomeInput;
