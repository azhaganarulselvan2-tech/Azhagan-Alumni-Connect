// CampaignModal - Add/Edit campaign modal
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const CampaignModal = ({ 
  showModal, 
  editingCampaign, 
  form, 
  setForm, 
  error, 
  onClose, 
  onSubmit 
}) => {
  if (!showModal) return null;

  const handleFormChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <AnimatePresence>
      <div className="modal modal-open">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="modal-box"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">
              {editingCampaign ? "Edit Campaign" : "Create Campaign"}
            </h3>
            <button className="btn btn-ghost btn-sm btn-circle" onClick={onClose}>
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
                <span className="label-text font-medium">Title *</span>
              </label>
              <input
                name="title"
                type="text"
                placeholder="Campaign title"
                value={form.title || ""}
                onChange={handleFormChange}
                className="input input-bordered"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Goal Amount (₹) *</span>
                </label>
                <input
                  name="goal"
                  type="number"
                  placeholder="100000"
                  value={form.goal || ""}
                  onChange={handleFormChange}
                  className="input input-bordered"
                  required
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Deadline *</span>
                </label>
                <input
                  name="deadline"
                  type="date"
                  value={form.deadline || ""}
                  onChange={handleFormChange}
                  className="input input-bordered"
                  required
                />
              </div>
            </div>

            {editingCampaign && (
              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Amount Raised (₹)</span>
                  </label>
                  <input
                    name="raised"
                    type="number"
                    placeholder="0"
                    value={form.raised || ""}
                    onChange={handleFormChange}
                    className="input input-bordered"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Number of Donors</span>
                  </label>
                  <input
                    name="donors"
                    type="number"
                    placeholder="0"
                    value={form.donors || ""}
                    onChange={handleFormChange}
                    className="input input-bordered"
                  />
                </div>
              </div>
            )}

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Purpose / Description</span>
              </label>
              <textarea
                name="purpose"
                placeholder="Describe the campaign's purpose..."
                value={form.purpose || ""}
                onChange={handleFormChange}
                className="textarea textarea-bordered"
                rows="3"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Image URL</span>
              </label>
              <input
                name="imageUrl"
                type="text"
                placeholder="https://..."
                value={form.imageUrl || ""}
                onChange={handleFormChange}
                className="input input-bordered"
              />
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <button type="button" className="btn btn-ghost" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editingCampaign ? "Update" : "Create Campaign"}
              </button>
            </div>
          </form>
        </motion.div>
        <div className="modal-backdrop bg-neutral/60 backdrop-blur-sm" onClick={onClose}></div>
      </div>
    </AnimatePresence>
  );
};

export default CampaignModal;
