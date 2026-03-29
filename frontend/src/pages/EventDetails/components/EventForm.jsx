// EventForm - Event editing form
const EventForm = ({ form, setForm, onSave, onCancel }) => {
  return (
    <form onSubmit={onSave} className="space-y-4 mt-6">
      <div className="form-control">
        <label className="label">
          <span className="label-text">Title *</span>
        </label>
        <input
          type="text"
          placeholder="Title"
          value={form.title || ""}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="input input-bordered"
          required
        />
      </div>
      <div className="form-control">
        <label className="label">
          <span className="label-text">Date *</span>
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
          <span className="label-text">Type</span>
        </label>
        <input
          type="text"
          placeholder="Type"
          value={form.type || ""}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="input input-bordered"
        />
      </div>
      <div className="form-control">
        <label className="label">
          <span className="label-text">Domain</span>
        </label>
        <input
          type="text"
          placeholder="Domain"
          value={form.domain || ""}
          onChange={(e) => setForm({ ...form, domain: e.target.value })}
          className="input input-bordered"
        />
      </div>
      <div className="form-control">
        <label className="label">
          <span className="label-text">Location</span>
        </label>
        <input
          type="text"
          placeholder="Location"
          value={form.location || ""}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          className="input input-bordered"
        />
      </div>
      <div className="form-control">
        <label className="label">
          <span className="label-text">Organizer</span>
        </label>
        <input
          type="text"
          placeholder="Organizer"
          value={form.organizer || ""}
          onChange={(e) => setForm({ ...form, organizer: e.target.value })}
          className="input input-bordered"
        />
      </div>
      <div className="form-control">
        <label className="label">
          <span className="label-text">Photo URL</span>
        </label>
        <input
          type="text"
          placeholder="Photo URL"
          value={form.photoUrl || ""}
          onChange={(e) => setForm({ ...form, photoUrl: e.target.value })}
          className="input input-bordered"
        />
      </div>
      <div className="form-control">
        <label className="label">
          <span className="label-text">Description (Markdown)</span>
        </label>
        <textarea
          placeholder="Write your content in Markdown..."
          value={form.description || ""}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="textarea textarea-bordered min-h-[200px]"
        />
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          className="btn btn-ghost flex-1"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button type="submit" className="btn btn-primary flex-1">
          Save
        </button>
      </div>
    </form>
  );
};

export default EventForm;
