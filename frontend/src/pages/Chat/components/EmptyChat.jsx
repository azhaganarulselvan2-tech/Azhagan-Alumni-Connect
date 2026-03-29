// EmptyChat - Empty state when no messages
import { motion } from "framer-motion";
import { MessageSquare, Send } from "lucide-react";

const EmptyChat = ({ onStartChat }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4">
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4"
      >
        <MessageSquare className="w-8 h-8 text-primary" />
      </motion.div>
      <h3 className="text-lg font-semibold text-base-content mb-1">No messages yet</h3>
      <p className="text-sm text-base-content/60 mb-4">Be the first to start the conversation!</p>
      <button onClick={onStartChat} className="btn btn-primary btn-sm gap-2">
        <Send className="w-4 h-4" />
        Start chatting
      </button>
    </div>
  );
};

export default EmptyChat;
