// ProfileSection - Reusable form section with icon and title
const ProfileSection = ({ title, icon: Icon, fields, editing, formData, onChange }) => {
  const renderField = (field) => {
    const FieldIcon = field.icon;
    const value = formData[field.key];
    const displayValue = value && value !== "-" ? value : "";
    
    return (
      <div key={field.key} className="form-control">
        <label className="label py-1">
          <span className="label-text text-sm flex items-center gap-2 text-base-content/70">
            <FieldIcon className="w-4 h-4" />
            {field.label}
            {!field.editable && <span className="badge badge-xs bg-base-200 text-base-content/50">Read only</span>}
          </span>
        </label>
        {editing && field.editable ? (
          <input
            type={field.type}
            name={field.key}
            value={displayValue}
            onChange={onChange}
            placeholder={field.placeholder}
            className="input input-bordered input-sm bg-base-100 focus:border-base-content/30"
          />
        ) : (
          <div className="input input-bordered input-sm flex items-center bg-base-200/50 text-base-content">
            <span className={displayValue ? "" : "text-base-content/40"}>
              {displayValue || "Not provided"}
            </span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="card bg-base-100 shadow-sm border border-base-300">
      <div className="card-body p-6">
        <div className="flex items-center gap-2 mb-4">
          <Icon className="w-5 h-5 text-base-content/60" />
          <h2 className="text-lg font-semibold text-base-content">{title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map(renderField)}
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;
