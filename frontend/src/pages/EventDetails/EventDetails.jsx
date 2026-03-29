// EventDetails.jsx - Refactored to use components
import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../context/AuthContext";
import { motion } from "framer-motion";
import { EventInfo, EventForm } from "./components";

export default function EventDetails() {
  const { id } = useParams();
  const { role } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => {
    loadEvent();
  }, [id]);

  async function loadEvent() {
    try {
      const snap = await getDoc(doc(db, "events", id));
      if (snap.exists()) {
        setEvent({ id: snap.id, ...snap.data() });
        setForm(snap.data());
      }
    } catch (err) {
      console.error("Error fetching event:", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    try {
      await updateDoc(doc(db, "events", id), form);
      setEvent({ ...event, ...form });
      setEditing(false);
    } catch (err) {
      console.error("Error updating event:", err);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
        <p className="ml-4 text-base-content">Loading...</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="card bg-base-100 shadow-xl p-8 text-center">
          <p className="text-base-content/70 text-lg">Event not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <motion.div
          className="card bg-base-100 shadow-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="card-body">
            <h1 className="card-title text-3xl">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {event.title}
              </span>
            </h1>

            {/* Photo */}
            {event.photoUrl && (
              <figure className="mt-4">
                <img
                  src={event.photoUrl}
                  alt={event.title}
                  className="w-full max-h-96 object-cover rounded-lg"
                />
              </figure>
            )}

            {/* Event Details or Form */}
            {!editing ? (
              <EventInfo event={event} />
            ) : (
              <EventForm 
                form={form}
                setForm={setForm}
                onSave={handleSave}
                onCancel={() => setEditing(false)}
              />
            )}
            
            {/* Admin Edit button */}
            {role === "admin" && !editing && (
              <div className="card-actions justify-end mt-6">
                <button
                  className="btn btn-primary"
                  onClick={() => setEditing(true)}
                >
                  Edit Event
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => window.history.back()}
                >
                  back
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
