// Announcement.jsx - Main Announcements Page
import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  query,
  orderBy,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../context/AuthContext";
import { AnimatePresence } from "framer-motion";
import { AlertCircle, X, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { showSuccess, showError } from "../../utils/notifications";

import {
  Header,
  CategorySidebar,
  CreatePostCard,
  AnnouncementCard,
  EmptyFeed,
  PinnedSidebar,
  FullPostModal,
  CreateEditModal,
  LoadingState,
  SignInRequired
} from "./components";

export default function Announcements() {
  const { user, role, loading } = useAuth();
  const [messages, setMessages] = useState([]);
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [form, setForm] = useState({ subject: "", body: "", targetRole: "all", priority: "normal" });
  const [showModal, setShowModal] = useState(false);
  const [editingMessage, setEditingMessage] = useState(null);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);

  const fetchMessages = async () => {
    try {
      const q = query(collection(db, "notifications"), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setMessages(data);
      setFilteredMessages(data);
    } catch (err) {
      console.error("Error fetching announcements:", err);
      setError("Failed to fetch announcements.");
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  useEffect(() => {
    let filtered = messages;
    if (activeFilter !== "all") {
      filtered = filtered.filter(m => m.targetRole === activeFilter);
    }
    if (searchQuery) {
      filtered = filtered.filter(m => 
        m.subject?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.body?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFilteredMessages(filtered);
  }, [activeFilter, searchQuery, messages]);

  const handleFormChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.subject.trim() || !form.body.trim()) {
      showError("Subject and Body are required.");
      setError("Subject and Body are required.");
      return;
    }
    if (!user || role !== "admin") {
      showError("Only admins can perform this action.");
      setError("Only admins can perform this action.");
      return;
    }
    setPosting(true);
    try {
      if (editingMessage) {
        await updateDoc(doc(db, "notifications", editingMessage.id), {
          ...form,
          updatedAt: serverTimestamp(),
        });
        showSuccess("Announcement updated successfully!");
        setSuccess("Updated successfully!");
      } else {
        await addDoc(collection(db, "notifications"), {
          ...form,
          createdAt: serverTimestamp(),
        });
        showSuccess("Announcement published!");
        setSuccess("Published!");
      }
      setForm({ subject: "", body: "", targetRole: "all", priority: "normal" });
      setEditingMessage(null);
      setShowModal(false);
      fetchMessages();
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      showError("Failed to save announcement.");
      setError("Failed to save.");
    }
    setPosting(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;
    try {
      await deleteDoc(doc(db, "notifications", id));
      showSuccess("Announcement deleted.");
      fetchMessages();
      if (selectedAnnouncement?.id === id) setSelectedAnnouncement(null);
    } catch (err) {
      showError("Failed to delete announcement.");
      setError("Failed to delete.");
    }
  };

  const handleCreateClick = () => {
    setForm({ subject: "", body: "", targetRole: "all", priority: "normal" });
    setEditingMessage(null);
    setShowModal(true);
  };

  const handleEditClick = (m) => {
    setEditingMessage(m);
    setForm({
      subject: m.subject,
      body: m.body,
      targetRole: m.targetRole || "all",
      priority: m.priority || "normal",
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingMessage(null);
    setError("");
  };

  // Get pinned (high priority) announcements
  const pinnedAnnouncements = messages.filter(m => m.priority === "high").slice(0, 4);

  if (loading) {
    return <LoadingState />;
  }

  if (!user) {
    return <SignInRequired />;
  }

  return (
    <div className="min-h-screen bg-base-200">
      {/* Success Toast */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 alert alert-success shadow-lg py-3"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{success}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        {/* 3-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT SIDEBAR - Categories */}
          <CategorySidebar
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
            messages={messages}
            pinnedCount={pinnedAnnouncements.length}
          />

          {/* CENTER - Main Feed */}
          <div className="lg:col-span-6">
            {/* Create Post Card - Admin Only */}
            {role === "admin" && (
              <CreatePostCard user={user} onCreateClick={handleCreateClick} />
            )}

            {/* Error Alert */}
            {error && (
              <div className="alert alert-error mb-4 py-3">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
                <button className="btn btn-ghost btn-xs" onClick={() => setError("")}>
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Feed */}
            {filteredMessages.length === 0 ? (
              <EmptyFeed searchQuery={searchQuery} />
            ) : (
              <div className="space-y-4">
                {filteredMessages.map((m, idx) => (
                  <AnnouncementCard
                    key={m.id}
                    announcement={m}
                    index={idx}
                    isAdmin={role === "admin"}
                    onEdit={() => handleEditClick(m)}
                    onDelete={() => handleDelete(m.id)}
                    onViewFull={() => setSelectedAnnouncement(m)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* RIGHT SIDEBAR - Pinned Announcements */}
          <PinnedSidebar
            pinnedAnnouncements={pinnedAnnouncements}
            onSelect={setSelectedAnnouncement}
          />
        </div>
      </div>

      {/* Full Post Modal */}
      {selectedAnnouncement && (
        <FullPostModal
          announcement={selectedAnnouncement}
          onClose={() => setSelectedAnnouncement(null)}
        />
      )}

      {/* Create/Edit Modal */}
      <CreateEditModal
        isOpen={showModal}
        onClose={handleCloseModal}
        form={form}
        onFormChange={handleFormChange}
        onSubmit={handleSave}
        isEditing={!!editingMessage}
        posting={posting}
        error={error}
      />
    </div>
  );
}
