// Directory helper functions
import { Users, GraduationCap, UserCircle, Shield } from "lucide-react";

export const getInitials = (name) => {
  if (!name) return 'U';
  const parts = name.split(' ');
  return parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : name.substring(0, 2).toUpperCase();
};

export const categories = [
  { id: "all", label: "All Members", icon: Users },
  { id: "alumni", label: "Alumni", icon: GraduationCap },
  { id: "student", label: "Students", icon: UserCircle },
  { id: "admin", label: "Admins", icon: Shield },
];

export const mapUserData = (data, docId) => {
  return {
    id: docId,
    ...data,
    name: data.displayName || data.name || data.fullName || "Unknown User",
    email: data.email || "No email",
    role: data.role || "alumni",
    profession: data.profession || data.position || data.job || data.occupation || "",
    college: data.college || data.collegeName || data.university || "",
    batch: data.batch || data.class || "",
    gradYear: data.gradYear || data.graduateYear || data.yearToGraduate || data.yearOfGraduation || "",
    location: data.location || data.city || data.country || "",
    company: data.company || data.organization || "",
    phone: data.phone || data.phoneNumber || data.mobile || "",
    skills: data.skills || data.expertise || [],
    linkedin: data.linkedin || data.linkedInUrl || "",
    photoUrl: data.photoURL || data.photoUrl || data.avatar || "",
  };
};

export const calculateStats = (users) => ({
  total: users.length,
  alumni: users.filter(u => u.role === 'alumni').length,
  students: users.filter(u => u.role === 'student').length,
  admins: users.filter(u => u.role === 'admin').length,
});

export const excelFieldMapping = (row, index) => ({
  id: `import_${Date.now()}_${index}`,
  name: row.name || row.fullName || row['Full Name'] || row.Name || '',
  email: row.email || row.Email || row['Email Address'] || '',
  role: (row.role || row.Role || row.Type || 'alumni').toLowerCase(),
  profession: row.profession || row.Profession || row.Position || '',
  college: row.college || row.College || row.University || '',
  batch: row.batch || row.Batch || row.Class || '',
  gradYear: row.gradYear || row['Grad Year'] || row['Graduation Year'] || '',
  location: row.location || row.Location || row.City || '',
  company: row.company || row.Company || row.Organization || '',
  phone: row.phone || row.Phone || row['Phone Number'] || '',
  linkedin: row.linkedin || row.LinkedIn || '',
  createdAt: new Date().toISOString(),
});
