// Chatbot.jsx - AI Assistant
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { showError } from "../../utils/notifications";
import { getGreeting } from "./utils/chatbotHelpers";

import {
  AnimatedOrb,
  WelcomeInput,
  ExamplePrompts,
  ChatbotHeader,
  MessageBubble,
  LoadingIndicator,
  ChatbotInput,
  ErrorAlert
} from "./components";

export default function Chatbot() {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState({});
  const [showChat, setShowChat] = useState(false);
  const chatContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory, loading]);

  const handleSendMessage = async (e) => {
    e?.preventDefault();
    if (!message.trim() || loading) return;

    const userMessage = message.trim();
    setChatHistory(prev => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);
    setError("");
    setMessage("");
    setShowChat(true);

    try {
      const response = await fetch('/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.details || 'Failed to get response');
      }

      setChatHistory(prev => [...prev, { 
        role: "assistant", 
        content: data.reply,
        id: Date.now()
      }]);

    } catch (err) {
      console.error("Chatbot request error:", err);
      showError(err.message || "Failed to get response. Please try again.");
      setError(err.message || "Failed to get response. Please try again.");
      
      setChatHistory(prev => [...prev, { 
        role: "assistant", 
        content: "I'm having trouble connecting right now. Please try again in a moment.",
        isError: true
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyMessage = (content) => {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    const text = tempDiv.textContent || tempDiv.innerText || '';
    navigator.clipboard.writeText(text);
    setFeedback(prev => ({ ...prev, [content]: 'copied' }));
    setTimeout(() => {
      setFeedback(prev => {
        const newFeedback = { ...prev };
        delete newFeedback[content];
        return newFeedback;
      });
    }, 2000);
  };

  const handleFeedback = (messageId, isPositive) => {
    setFeedback(prev => ({ ...prev, [messageId]: isPositive ? 'liked' : 'disliked' }));
  };

  const handleClearChat = () => {
    setChatHistory([]);
    setFeedback({});
    setShowChat(false);
  };

  const handleExampleClick = (question) => {
    setMessage(question);
    setTimeout(() => {
      handleSendMessage();
    }, 100);
  };

  return (
    <div className="min-h-screen bg-base-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        
        {/* Welcome Screen - Show when no chat */}
        {!showChat ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center min-h-[80vh]"
          >
            {/* Animated Orb */}
            <AnimatedOrb />

            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-10"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-base-content mb-2">
                {getGreeting()}
              </h1>
              <h2 className="text-3xl md:text-4xl font-bold">
                <span className="text-base-content">What's on </span>
                <span className="text-primary">your mind?</span>
              </h2>
            </motion.div>

            {/* Main Input Card */}
            <WelcomeInput
              ref={inputRef}
              message={message}
              setMessage={setMessage}
              onSend={handleSendMessage}
              loading={loading}
            />

            {/* Example Prompts */}
            <ExamplePrompts onSelect={handleExampleClick} />
          </motion.div>
        ) : (
          /* Chat Interface */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col h-[85vh]"
          >
            {/* Chat Header */}
            <ChatbotHeader onClearChat={handleClearChat} />

            {/* Error */}
            <ErrorAlert error={error} onDismiss={() => setError("")} />

            {/* Messages */}
            <div 
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto space-y-6 pr-2"
            >
              <AnimatePresence>
                {chatHistory.map((chat, index) => (
                  <MessageBubble
                    key={index}
                    chat={chat}
                    index={index}
                    feedback={feedback}
                    onCopy={handleCopyMessage}
                    onFeedback={handleFeedback}
                  />
                ))}
                
                {/* Loading */}
                {loading && <LoadingIndicator />}
              </AnimatePresence>
            </div>

            {/* Input */}
            <ChatbotInput
              message={message}
              setMessage={setMessage}
              onSend={handleSendMessage}
              loading={loading}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
