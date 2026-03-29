// AccountInfo - Quick account stats
const AccountInfo = ({ formData }) => {
  return (
    <div className="card bg-base-100 shadow-sm border border-base-300">
      <div className="card-body p-5">
        <h3 className="font-semibold text-base-content mb-4">Account Info</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-base-content/60">Account Type</span>
            <span className="text-sm font-medium text-base-content capitalize">{formData.role || "Standard"}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-base-content/60">Batch</span>
            <span className="text-sm font-medium text-base-content">{formData.batch && formData.batch !== "-" ? formData.batch : "N/A"}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-base-content/60">Status</span>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success"></span>
              <span className="text-sm font-medium text-base-content">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountInfo;
