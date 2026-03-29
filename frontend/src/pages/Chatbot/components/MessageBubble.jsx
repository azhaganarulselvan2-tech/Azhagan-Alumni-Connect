// MessageBubble - Individual message bubble with enhanced styling
import { motion } from "framer-motion";
import { Bot, Copy, Check, ThumbsUp, ThumbsDown, Sparkles } from "lucide-react";
import { renderHTML } from "../utils/chatbotHelpers";

// CSS styles for AI response formatting
const aiResponseStyles = `
  .ai-response h3 {
    font-size: 1.1rem;
    font-weight: 700;
    margin: 1rem 0 0.75rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid hsl(var(--bc) / 0.1);
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .ai-response h3:first-child {
    margin-top: 0;
  }

  /* Alumni Cards */
  .ai-response .alumni-card {
    background: hsl(var(--b2));
    border: 1px solid hsl(var(--bc) / 0.1);
    border-radius: 12px;
    padding: 1rem;
    margin: 0.75rem 0;
    transition: all 0.2s ease;
  }

  .ai-response .alumni-card:hover {
    border-color: hsl(var(--p) / 0.3);
    box-shadow: 0 4px 12px hsl(var(--bc) / 0.05);
  }

  .ai-response .alumni-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.75rem;
  }

  .ai-response .alumni-avatar {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, hsl(var(--p)), hsl(var(--s)));
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
  }

  .ai-response .alumni-info {
    flex: 1;
  }

  .ai-response .alumni-name {
    font-weight: 600;
    font-size: 1rem;
    margin: 0;
    color: hsl(var(--bc));
  }

  .ai-response .alumni-badge {
    display: inline-block;
    padding: 0.15rem 0.5rem;
    border-radius: 20px;
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .ai-response .alumni-badge.alumni {
    background: hsl(var(--su) / 0.15);
    color: hsl(var(--su));
  }

  .ai-response .alumni-badge.student {
    background: hsl(var(--in) / 0.15);
    color: hsl(var(--in));
  }

  .ai-response .alumni-badge.mentor {
    background: hsl(var(--wa) / 0.15);
    color: hsl(var(--wa));
  }

  .ai-response .alumni-badge.admin {
    background: hsl(var(--er) / 0.15);
    color: hsl(var(--er));
  }

  .ai-response .role-badge {
    background: hsl(var(--p) / 0.15);
    color: hsl(var(--p));
  }

  .ai-response .alumni-details {
    display: grid;
    gap: 0.4rem;
  }

  .ai-response .detail-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.85rem;
  }

  .ai-response .detail-row .label {
    color: hsl(var(--bc) / 0.6);
    min-width: 100px;
  }

  .ai-response .detail-row .value {
    color: hsl(var(--bc));
    font-weight: 500;
  }

  /* Event Cards */
  .ai-response .event-card {
    display: flex;
    gap: 1rem;
    background: hsl(var(--b2));
    border: 1px solid hsl(var(--bc) / 0.1);
    border-radius: 12px;
    padding: 1rem;
    margin: 0.75rem 0;
    transition: all 0.2s ease;
  }

  .ai-response .event-card:hover {
    border-color: hsl(var(--p) / 0.3);
  }

  .ai-response .event-date {
    background: linear-gradient(135deg, hsl(var(--p)), hsl(var(--s)));
    color: hsl(var(--pc));
    border-radius: 10px;
    padding: 0.5rem 0.75rem;
    text-align: center;
    min-width: 55px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .ai-response .event-date .day {
    font-size: 1.25rem;
    font-weight: 700;
    line-height: 1;
  }

  .ai-response .event-date .month {
    font-size: 0.7rem;
    text-transform: uppercase;
    font-weight: 600;
    opacity: 0.9;
  }

  .ai-response .event-info {
    flex: 1;
  }

  .ai-response .event-title {
    font-weight: 600;
    font-size: 1rem;
    margin: 0 0 0.25rem;
    color: hsl(var(--bc));
  }

  .ai-response .event-meta {
    font-size: 0.8rem;
    color: hsl(var(--bc) / 0.6);
    margin: 0 0 0.5rem;
  }

  .ai-response .event-desc {
    font-size: 0.85rem;
    color: hsl(var(--bc) / 0.8);
    margin: 0;
    line-height: 1.4;
  }

  /* Campaign Cards */
  .ai-response .campaign-card {
    background: hsl(var(--b2));
    border: 1px solid hsl(var(--bc) / 0.1);
    border-radius: 12px;
    padding: 1rem;
    margin: 0.75rem 0;
  }

  .ai-response .campaign-title {
    font-weight: 600;
    font-size: 1rem;
    margin: 0 0 0.75rem;
    color: hsl(var(--bc));
  }

  .ai-response .campaign-progress {
    background: hsl(var(--bc) / 0.1);
    border-radius: 20px;
    height: 8px;
    overflow: hidden;
    margin-bottom: 0.5rem;
  }

  .ai-response .campaign-progress .progress-bar {
    background: linear-gradient(90deg, hsl(var(--su)), hsl(var(--p)));
    height: 100%;
    border-radius: 20px;
    transition: width 0.5s ease;
  }

  .ai-response .campaign-stats {
    font-size: 0.85rem;
    font-weight: 600;
    color: hsl(var(--su));
    margin: 0 0 0.5rem;
  }

  .ai-response .campaign-desc {
    font-size: 0.85rem;
    color: hsl(var(--bc) / 0.7);
    margin: 0;
  }

  /* General Typography */
  .ai-response p {
    margin: 0.5rem 0;
    line-height: 1.6;
  }

  .ai-response strong {
    font-weight: 600;
    color: hsl(var(--bc));
  }

  .ai-response ul, .ai-response ol {
    margin: 0.5rem 0;
    padding-left: 1.25rem;
  }

  .ai-response li {
    margin: 0.25rem 0;
  }

  .ai-response a {
    color: hsl(var(--p));
    text-decoration: none;
  }

  .ai-response a:hover {
    text-decoration: underline;
  }
`;

const MessageBubble = ({ 
  chat, 
  index, 
  feedback, 
  onCopy, 
  onFeedback 
}) => {
  const isUser = chat.role === "user";
  const hasHTML = !isUser && chat.content.includes('<');

  return (
    <>
      {/* Inject styles once */}
      {hasHTML && <style>{aiResponseStyles}</style>}
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}
      >
        {/* Avatar */}
        <div className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center ${
          isUser 
            ? "bg-primary text-primary-content" 
            : "bg-gradient-to-br from-primary/20 to-secondary/20 text-primary"
        }`}>
          {isUser ? (
            <span className="text-xs font-semibold">You</span>
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
        </div>

        {/* Message */}
        <div className={`flex-1 max-w-[85%] ${isUser ? "text-right" : ""}`}>
          {/* Sender Label */}
          {!isUser && (
            <p className="text-xs font-medium text-base-content/50 mb-1 ml-1">
              Azhagan AI
            </p>
          )}
          
          <div className={`inline-block px-4 py-3 rounded-2xl ${
            isUser
              ? "bg-primary text-primary-content rounded-tr-sm"
              : chat.isError 
                ? "bg-error/10 text-error border border-error/20 rounded-tl-sm"
                : "bg-base-200/80 text-base-content rounded-tl-sm shadow-sm"
          }`}>
            {hasHTML ? (
              <div 
                dangerouslySetInnerHTML={renderHTML(chat.content)}
                className="ai-response text-sm"
              />
            ) : (
              <p className="text-sm whitespace-pre-wrap">{chat.content}</p>
            )}
          </div>
          
          {/* Actions for assistant messages */}
          {!isUser && !chat.isError && (
            <div className="flex items-center gap-1 mt-2 ml-1">
              <button
                onClick={() => onCopy(chat.content)}
                className="btn btn-xs btn-ghost gap-1 text-base-content/40 hover:text-base-content/70"
              >
                {feedback[chat.content] === 'copied' ? (
                  <>
                    <Check className="w-3 h-3 text-success" />
                    <span className="text-success">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Copy
                  </>
                )}
              </button>
              <button
                onClick={() => onFeedback(chat.id || index, true)}
                className={`btn btn-xs btn-ghost ${
                  feedback[chat.id || index] === 'liked' 
                    ? 'text-success' 
                    : 'text-base-content/40 hover:text-success'
                }`}
              >
                <ThumbsUp className="w-3 h-3" />
              </button>
              <button
                onClick={() => onFeedback(chat.id || index, false)}
                className={`btn btn-xs btn-ghost ${
                  feedback[chat.id || index] === 'disliked' 
                    ? 'text-error' 
                    : 'text-base-content/40 hover:text-error'
                }`}
              >
                <ThumbsDown className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </>
  );
};

export default MessageBubble;
