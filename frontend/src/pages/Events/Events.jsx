// Events.jsx - Refactored to use components
import React, { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  setDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
} from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../context/AuthContext";
import { X } from "lucide-react";
import { showSuccess, showError } from "../../utils/notifications";
import { normalize } from "./utils/eventsHelpers";
import {
  EventsHeader,
  FeaturedCarousel,
  EventCard,
  EventModal,
  ImageConverterModal,
  EmptyState,
} from "./components";

export default function Events() {
  const { role } = useAuth();
  const [events, setEvents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [form, setForm] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showImageConverter, setShowImageConverter] = useState(false);
  const [converterLoading, setConverterLoading] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadEvents();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [search, activeFilter, events]);

  async function loadEvents() {
    setLoading(true);
    setError("");
    try {
      const q = query(collection(db, "events"));
      const snap = await getDocs(q);
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setEvents(list);
      setFiltered(list);
    } catch (err) {
      console.error("Error loading events:", err);
      setError("Failed to load events. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function applyFilters() {
    let data = [...events];

    // Filter by search
    if (search.trim()) {
      const s = normalize(search);
      data = data.filter(
        (e) =>
          normalize(e.title).includes(s) ||
          normalize(e.organizer).includes(s) ||
          normalize(e.type).includes(s) ||
          normalize(e.location).includes(s)
      );
    }

    // Filter by status
    if (activeFilter === "upcoming") {
      const today = new Date();
      data = data.filter(e => new Date(e.date) >= today);
    } else if (activeFilter === "past") {
      const today = new Date();
      data = data.filter(e => new Date(e.date) < today);
    }

    setFiltered(data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.title || !form.date) {
      showError("Title and Date are required!");
      setError("Title and Date are required!");
      return;
    }

    try {
      if (editingId) {
        await updateDoc(doc(db, "events", editingId), form);
        showSuccess("Event updated successfully!");
      } else {
        const id = form.title.replace(/\s+/g, "-").toLowerCase() + "-" + Date.now();
        await setDoc(doc(db, "events", id), form);
        showSuccess("Event created successfully!");
      }

      setForm({});
      setEditingId(null);
      setShowModal(false);
      loadEvents();
    } catch (err) {
      console.error("Error saving event:", err);
      showError("Failed to save event. Please try again.");
      setError("Failed to save event. Please try again.");
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this event?")) return;
    try {
      await deleteDoc(doc(db, "events", id));
      loadEvents();
    } catch (err) {
      console.error("Error deleting event:", err);
    }
  }

  const handleEdit = (event) => {
    setForm(event);
    setEditingId(event.id);
    setShowModal(true);
  };

  const handleAddNew = () => {
    setForm({});
    setEditingId(null);
    setShowModal(true);
  };

  // Featured events (events with images)
  const featuredEvents = events.filter(e => e.photoUrl).slice(0, 6);

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="max-w-7xl mx-auto px-4 py-6">
        
        <EventsHeader 
          role={role}
          search={search}
          setSearch={setSearch}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          onAddNew={handleAddNew}
        />

        {/* Error Alert */}
        {error && (
          <div className="alert alert-error mb-6 py-3">
            <span>{error}</span>
            <button onClick={() => setError("")} className="btn btn-ghost btn-xs">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Featured Events */}
        <FeaturedCarousel events={featuredEvents} />

        {/* Events List */}
        {filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8">
            {filtered.map((event, index) => (
              <EventCard
                key={event.id}
                event={event}
                index={index}
                role={role}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {/* Results Count */}
        {filtered.length > 0 && (
          <div className="text-center mt-8 text-sm text-base-content/50">
            Showing {filtered.length} of {events.length} events
          </div>
        )}
      </div>

      {/* Add/Edit Event Modal */}
      <EventModal
        showModal={showModal}
        setShowModal={setShowModal}
        form={form}
        setForm={setForm}
        editingId={editingId}
        error={error}
        onSubmit={handleSubmit}
        showImageConverter={showImageConverter}
        setShowImageConverter={setShowImageConverter}
        converterLoading={converterLoading}
        setConverterLoading={setConverterLoading}
      />

      {/* Image Converter Modal */}
      <ImageConverterModal
        show={showImageConverter}
        onClose={() => setShowImageConverter(false)}
        loading={converterLoading}
        setLoading={setConverterLoading}
      />
    </div>
  );
}
