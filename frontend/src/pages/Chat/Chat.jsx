// Chat.jsx - Alumni Community Chat
import { useEffect, useState, useRef, useMemo } from "react";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../context/AuthContext";
import { motion } from "framer-motion";
import { showError } from "../../utils/notifications";
import { formatDate } from "./utils/chatHelpers";

import {
  PageHeader,
  StatsCards,
  ChatHeader,
  MessageItem,
  EmptyChat,
  ReplyBar,
  ChatInput,
  ScrollButton,
  ActiveMembers,
  ChatGuidelines,
  QuickTip
} from "./components";

export default function Chat() {
  const { user, role } = useAuth();
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [loading, setLoading] = useState(true);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [editingMessageId, setEditingMessageId] = useState(null);
  const [editText, setEditText] = useState("");
  const [replyToMessage, setReplyToMessage] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Online/Offline detection
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Fetch messages in real-time
  useEffect(() => {
    const q = query(
      collection(db, "chats", "global", "messages"),
      orderBy("timestamp", "asc")
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const messagesData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(messagesData);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Scroll button visibility
  useEffect(() => {
    const handleScroll = () => {
      if (messagesContainerRef.current) {
        const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
        setShowScrollButton(scrollHeight - scrollTop > clientHeight + 100);
      }
    };
    const container = messagesContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, []);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setReplyToMessage(null);
        setEditingMessageId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMsg.trim() || !isOnline) return;

    try {
      const messageData = {
        text: newMsg,
        senderId: user.uid,
        senderName: user.displayName || user.email?.split("@")[0] || "Anonymous",
        role: role || "Member",
        timestamp: serverTimestamp(),
        edited: false,
        reactions: {},
      };

      if (replyToMessage) {
        messageData.replyTo = {
          messageId: replyToMessage.id,
          senderName: replyToMessage.senderName,
          text: replyToMessage.text,
        };
      }

      await addDoc(collection(db, "chats", "global", "messages"), messageData);
      setNewMsg("");
      setReplyToMessage(null);
      inputRef.current?.focus();
    } catch (error) {
      console.error("Error sending message: ", error);
      showError("Failed to send message");
    }
  };

  const editMessage = async (messageId) => {
    const original = messages.find((m) => m.id === messageId);
    if (!editText.trim() || editText === original?.text) {
      setEditingMessageId(null);
      setEditText("");
      return;
    }

    try {
      const messageRef = doc(db, "chats", "global", "messages", messageId);
      await updateDoc(messageRef, { text: editText, edited: true, editedAt: serverTimestamp() });
      setEditingMessageId(null);
      setEditText("");
    } catch (error) {
      console.error("Error editing message: ", error);
    }
  };

  const deleteMessage = async (messageId) => {
    if (window.confirm("Delete this message?")) {
      try {
        await deleteDoc(doc(db, "chats", "global", "messages", messageId));
      } catch (error) {
        console.error("Error deleting message: ", error);
        showError("Failed to delete message");
      }
    }
  };

  const addReaction = async (messageId, emoji) => {
    try {
      const messageRef = doc(db, "chats", "global", "messages", messageId);
      const msg = messages.find((m) => m.id === messageId);
      const reactions = { ...(msg?.reactions || {}) };
      const users = reactions[emoji] || [];

      if (users.includes(user.uid)) {
        reactions[emoji] = users.filter((u) => u !== user.uid);
        if (reactions[emoji].length === 0) delete reactions[emoji];
      } else {
        reactions[emoji] = [...users, user.uid];
      }

      await updateDoc(messageRef, { reactions });
    } catch (error) {
      console.error("Error adding reaction: ", error);
    }
  };

  // Computed values
  const groupedMessages = useMemo(() => {
    return messages.reduce((groups, message) => {
      const date = message.timestamp ? message.timestamp.toDate().toDateString() : "no-date";
      if (!groups[date]) groups[date] = [];
      groups[date].push(message);
      return groups;
    }, {});
  }, [messages]);

  const participants = useMemo(() => {
    const stats = messages.reduce((acc, msg) => {
      if (!acc[msg.senderId]) {
        acc[msg.senderId] = { id: msg.senderId, name: msg.senderName, role: msg.role, count: 0 };
      }
      acc[msg.senderId].count++;
      return acc;
    }, {});
    return Object.values(stats).sort((a, b) => b.count - a.count);
  }, [messages]);

  const todayMessages = useMemo(() => {
    const today = new Date().toDateString();
    return messages.filter((m) => m.timestamp?.toDate().toDateString() === today).length;
  }, [messages]);

  return (
    <div className="min-h-screen bg-base-200">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <PageHeader isOnline={isOnline} />

        {/* Stats Cards */}
        <StatsCards 
          totalMessages={messages.length}
          participantCount={participants.length}
          todayMessages={todayMessages}
        />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Chat Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-base-100 rounded-2xl shadow-sm overflow-hidden flex flex-col" style={{ height: "600px" }}>
              {/* Chat Header */}
              <ChatHeader memberCount={participants.length} />

              {/* Messages */}
              <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4">
                {loading ? (
                  <div className="flex flex-col items-center justify-center h-full">
                    <span className="loading loading-spinner loading-lg text-primary" />
                    <p className="mt-3 text-sm text-base-content/50">Loading messages...</p>
                  </div>
                ) : messages.length === 0 ? (
                  <EmptyChat onStartChat={() => inputRef.current?.focus()} />
                ) : (
                  Object.entries(groupedMessages).map(([date, dateMessages]) => (
                    <div key={date}>
                      <div className="flex items-center gap-3 my-4">
                        <div className="flex-1 h-px bg-base-200" />
                        <span className="text-[11px] text-base-content/40 bg-base-200 px-2 py-0.5 rounded">
                          {formatDate(dateMessages[0].timestamp)}
                        </span>
                        <div className="flex-1 h-px bg-base-200" />
                      </div>

                      <div className="space-y-3">
                        {dateMessages.map((msg, idx) => (
                          <MessageItem
                            key={msg.id}
                            msg={msg}
                            showHeader={idx === 0 || dateMessages[idx - 1].senderId !== msg.senderId}
                            isMe={msg.senderId === user.uid}
                            userId={user.uid}
                            onReply={setReplyToMessage}
                            onEdit={(m) => { setEditText(m.text); setEditingMessageId(m.id); }}
                            onDelete={deleteMessage}
                            onReaction={addReaction}
                            editingMessageId={editingMessageId}
                            editText={editText}
                            setEditText={setEditText}
                            onEditSave={() => editMessage(msg.id)}
                            onEditCancel={() => setEditingMessageId(null)}
                          />
                        ))}
                      </div>
                    </div>
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Reply Bar */}
              <ReplyBar 
                replyToMessage={replyToMessage} 
                onCancel={() => setReplyToMessage(null)} 
              />

              {/* Input */}
              <ChatInput
                ref={inputRef}
                value={newMsg}
                onChange={setNewMsg}
                onSubmit={sendMessage}
                isOnline={isOnline}
              />
            </div>

            {/* Scroll Button */}
            <ScrollButton show={showScrollButton} onClick={scrollToBottom} />
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <ActiveMembers participants={participants} />
            <ChatGuidelines />
            <QuickTip />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
