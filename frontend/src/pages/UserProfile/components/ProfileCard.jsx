// ProfileCard - User avatar and basic info
import { Camera } from "lucide-react";

const ProfileCard = ({ formData, email }) => {
  return (
    <div className="card bg-base-100 shadow-sm border border-base-300">
      <div className="card-body items-center text-center p-6">
        <div className="relative mb-4">
          <div className="w-24 h-24 rounded-full bg-base-200 flex items-center justify-center text-4xl font-bold text-base-content/70 ring-4 ring-base-200">
            {formData.name ? formData.name.charAt(0).toUpperCase() : "U"}
          </div>
          <button className="btn btn-circle btn-sm btn-neutral absolute -bottom-1 -right-1">
            <Camera className="w-4 h-4" />
          </button>
        </div>
        <h2 className="text-xl font-bold text-base-content">{formData.name || "User"}</h2>
        <span className="badge bg-base-200 text-base-content/70 border-0 capitalize">
          {formData.role || "Member"}
        </span>
        <p className="text-sm text-base-content/50 mt-1">{formData.email || email}</p>
      </div>
    </div>
  );
};

export default ProfileCard;
