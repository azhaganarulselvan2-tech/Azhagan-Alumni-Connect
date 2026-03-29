// UserProfile.jsx - User profile page
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { db } from "../../firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import {
  User,
  Mail,
  Calendar,
  MapPin,
  Briefcase,
  BookOpen,
  Award,
  Shield,
  Building,
  GraduationCap,
  Phone,
  Globe,
  Linkedin,
  Github,
} from "lucide-react";
import { showSuccess, showError } from "../../utils/notifications";
import {
  ProfileCard,
  ProfileCompletion,
  AccountInfo,
  ProfileSection,
  ProfileHeader,
} from "./components";

export default function UserProfile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [originalData, setOriginalData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    try {
      const docRef = doc(db, "users", user.uid);
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        const data = snap.data();
        setFormData(data);
        setOriginalData(data);
      } else {
        setFormData({});
        setOriginalData({});
      }
    } catch (err) {
      console.error("Error fetching profile:", err);
      showError("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const ref = doc(db, "users", user.uid);
      await updateDoc(ref, formData);
      setOriginalData(formData);
      setEditing(false);
      showSuccess("Profile updated successfully!");
    } catch (err) {
      console.error("Update failed:", err);
      showError("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(originalData);
    setEditing(false);
  };

  // Profile completion calculation
  const profileFields = [
    "name", "email", "dob", "phone", "location",
    "profession", "company", "role",
    "collegeName", "batch", "graduateYear", "registrationNo",
    "linkedin", "github"
  ];
  const completedFields = profileFields.filter(field => formData[field] && formData[field] !== "-").length;
  const completionPercentage = Math.round((completedFields / profileFields.length) * 100);

  // Field configurations
  const personalFields = [
    { key: "name", label: "Full Name", icon: User, editable: true, type: "text", placeholder: "Enter your name" },
    { key: "email", label: "Email", icon: Mail, editable: false, type: "email", placeholder: "your@email.com" },
    { key: "dob", label: "Date of Birth", icon: Calendar, editable: true, type: "date", placeholder: "" },
    { key: "phone", label: "Phone Number", icon: Phone, editable: true, type: "tel", placeholder: "+91 12345 67890" },
    { key: "location", label: "Location", icon: MapPin, editable: true, type: "text", placeholder: "City, Country" },
  ];

  const professionalFields = [
    { key: "profession", label: "Profession", icon: Briefcase, editable: true, type: "text", placeholder: "Software Engineer" },
    { key: "company", label: "Company", icon: Building, editable: true, type: "text", placeholder: "Company Name" },
    { key: "role", label: "Account Type", icon: Award, editable: false, type: "text", placeholder: "" },
  ];

  const academicFields = [
    { key: "collegeName", label: "College Name", icon: GraduationCap, editable: true, type: "text", placeholder: "University Name" },
    { key: "batch", label: "Batch", icon: BookOpen, editable: true, type: "text", placeholder: "CSE-2020" },
    { key: "graduateYear", label: "Graduation Year", icon: Calendar, editable: true, type: "text", placeholder: "2024" },
    { key: "registrationNo", label: "Registration No", icon: Shield, editable: true, type: "text", placeholder: "REG123456" },
  ];

  const socialFields = [
    { key: "linkedin", label: "LinkedIn", icon: Linkedin, editable: true, type: "url", placeholder: "https://linkedin.com/in/username" },
    { key: "github", label: "GitHub", icon: Github, editable: true, type: "url", placeholder: "https://github.com/username" },
  ];

  if (!user) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
        <div className="card bg-base-100 shadow-sm border border-base-300 max-w-md w-full">
          <div className="card-body items-center text-center">
            <div className="w-20 h-20 rounded-full bg-base-200 flex items-center justify-center mb-4">
              <User className="w-10 h-10 text-base-content/30" />
            </div>
            <h2 className="card-title text-xl text-base-content">Authentication Required</h2>
            <p className="text-base-content/60 text-sm">Please log in to view your profile.</p>
            <div className="card-actions mt-4">
              <a href="/" className="btn btn-neutral">Sign In</a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center">
        <span className="loading loading-spinner loading-lg text-base-content/30"></span>
        <p className="mt-4 text-base-content/50">Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <ProfileHeader
          editing={editing}
          saving={saving}
          onEdit={() => setEditing(true)}
          onSave={handleSave}
          onCancel={handleCancel}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 space-y-6"
          >
            <ProfileCard formData={formData} email={user.email} />
            <ProfileCompletion
              completedFields={completedFields}
              totalFields={profileFields.length}
              percentage={completionPercentage}
            />
            <AccountInfo formData={formData} />
          </motion.div>

          {/* Right Column - Form Fields */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            <ProfileSection
              title="Personal Information"
              icon={User}
              fields={personalFields}
              editing={editing}
              formData={formData}
              onChange={handleChange}
            />
            <ProfileSection
              title="Professional Information"
              icon={Briefcase}
              fields={professionalFields}
              editing={editing}
              formData={formData}
              onChange={handleChange}
            />
            <ProfileSection
              title="Academic Information"
              icon={GraduationCap}
              fields={academicFields}
              editing={editing}
              formData={formData}
              onChange={handleChange}
            />
            <ProfileSection
              title="Social Links"
              icon={Globe}
              fields={socialFields}
              editing={editing}
              formData={formData}
              onChange={handleChange}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
