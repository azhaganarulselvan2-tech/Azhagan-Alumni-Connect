// MessageItem - Individual message with reactions and actions
import { motion } from "framer-motion";
import { Edit3, Trash2, Reply } from "lucide-react";
import { REACTIONS, formatTime, getInitials, getRoleStyle } from "../utils/chatHelpers";

const MessageItem = ({ 
  msg, 
  showHeader, 
  isMe, 
  userId,
  onReply, 
  onEdit, 
  onDelete, 
  onReaction,
  editingMessageId,
  editText,
  setEditText,
  onEditSave,
  onEditCancel
}) => {
  const style = getRoleStyle(msg.role);
  const reactions = msg.reactions || {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      className={`group ${showHeader ? "mt-4" : ""}`}
    >
      <div className="flex gap-3">
        <div className={`shrink-0 ${showHeader ? "" : "invisible"}`}>
          <div className={`w-8 h-8 rounded-full ${style.bg} flex items-center justify-center text-white text-xs font-medium`}>
            {getInitials(msg.senderName)}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          {showHeader && (
            <div className="flex items-center gap-2 mb-0.5">
              <span className="font-medium text-sm text-base-content">{msg.senderName}</span>
              <span className={`text-[10px] ${style.text}`}>{style.label}</span>
              <span className="text-[10px] text-base-content/30">{formatTime(msg.timestamp)}</span>
            </div>
          )}

          {msg.replyTo && (
            <div className="mb-1 pl-2 border-l-2 border-primary/30 text-xs text-base-content/50">
              <span className="font-medium">{msg.replyTo.senderName}:</span> {msg.replyTo.text}
            </div>
          )}

          {editingMessageId === msg.id ? (
            <div className="bg-base-200 rounded-lg p-2">
              <textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="textarea textarea-sm w-full bg-base-100 min-h-[50px]"
                autoFocus
              />
              <div className="flex justify-end gap-2 mt-2">
                <button onClick={onEditCancel} className="btn btn-xs btn-ghost">Cancel</button>
                <button onClick={onEditSave} className="btn btn-xs btn-primary">Save</button>
              </div>
            </div>
          ) : (
            <div className="relative">
              <p className="text-sm text-base-content/90 leading-relaxed whitespace-pre-wrap">
                {msg.text}
                {msg.edited && <span className="text-[10px] text-base-content/30 ml-1">(edited)</span>}
              </p>

              {Object.keys(reactions).length > 0 && (
                <div className="flex gap-1 mt-1">
                  {Object.entries(reactions).map(([emoji, users]) => (
                    <button
                      key={emoji}
                      onClick={() => onReaction(msg.id, emoji)}
                      className={`text-xs px-1.5 py-0.5 rounded-full ${
                        users.includes(userId) ? "bg-primary/20" : "bg-base-200"
                      }`}
                    >
                      {emoji} {users.length}
                    </button>
                  ))}
                </div>
              )}

              <div className="absolute -top-2 right-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 bg-base-100 border border-base-200 rounded-lg p-0.5 shadow-sm">
                {REACTIONS.map((r) => (
                  <button
                    key={r.emoji}
                    onClick={() => onReaction(msg.id, r.emoji)}
                    className="btn btn-xs btn-ghost px-1"
                    title={r.label}
                  >
                    {r.emoji}
                  </button>
                ))}
                <div className="w-px h-4 bg-base-200 mx-0.5" />
                <button onClick={() => onReply(msg)} className="btn btn-xs btn-ghost btn-square">
                  <Reply className="w-3 h-3" />
                </button>
                {isMe && (
                  <>
                    <button onClick={() => onEdit(msg)} className="btn btn-xs btn-ghost btn-square">
                      <Edit3 className="w-3 h-3" />
                    </button>
                    <button onClick={() => onDelete(msg.id)} className="btn btn-xs btn-ghost btn-square text-error">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MessageItem;
