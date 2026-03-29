// EventModal - Add/Edit event modal
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";

const EventModal = ({ 
  showModal, 
  setShowModal, 
  form, 
  setForm, 
  editingId, 
  error, 
  onSubmit,
  showImageConverter,
  setShowImageConverter,
  converterLoading,
  setConverterLoading
}) => {
  if (!showModal) return null;

  return (
    <AnimatePresence>
      <div className="modal modal-open">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="modal-box"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">{editingId ? "Edit Event" : "Create Event"}</h3>
            <button onClick={() => setShowModal(false)} className="btn btn-ghost btn-sm btn-circle">
              <X className="w-4 h-4" />
            </button>
          </div>
          
          {error && (
            <div className="alert alert-error mb-4 py-2">
              <span className="text-sm">{error}</span>
            </div>
          )}
          
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Event Title *</span>
              </label>
              <input
                type="text"
                placeholder="Enter event title"
                value={form.title || ""}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="input input-bordered"
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Date *</span>
                </label>
                <input
                  type="date"
                  value={form.date || ""}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="input input-bordered"
                  required
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Type</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Workshop, Meetup"
                  value={form.type || ""}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="input input-bordered"
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Location</span>
              </label>
              <input
                type="text"
                placeholder="Event location or address"
                value={form.location || ""}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="input input-bordered"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Organizer</span>
              </label>
              <input
                type="text"
                placeholder="Who's organizing this event?"
                value={form.organizer || ""}
                onChange={(e) => setForm({ ...form, organizer: e.target.value })}
                className="input input-bordered"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Banner Image URL</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="https://..."
                  value={form.photoUrl || ""}
                  onChange={(e) => setForm({ ...form, photoUrl: e.target.value })}
                  className="input input-bordered flex-1"
                />
                <button
                  type="button"
                  onClick={() => setShowImageConverter(true)}
                  className="btn btn-ghost btn-square"
                  title="Convert image to URL"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Description</span>
              </label>
              <textarea
                placeholder="Describe your event..."
                value={form.description || ""}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="textarea textarea-bordered"
                rows="3"
              />
            </div>
            
            <div className="flex justify-end gap-2 pt-4">
              <button type="button" onClick={() => setShowModal(false)} className="btn btn-ghost">
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editingId ? "Update Event" : "Create Event"}
              </button>
            </div>
          </form>
        </motion.div>
        <div className="modal-backdrop bg-neutral/60 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
      </div>
    </AnimatePresence>
  );
};

export default EventModal;
