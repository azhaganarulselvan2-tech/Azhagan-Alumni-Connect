// SignInRequired - State shown when user is not signed in
import { motion } from "framer-motion";
import { Bell } from "lucide-react";

const SignInRequired = () => {
  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-base-100 flex items-center justify-center mx-auto mb-4 shadow">
          <Bell className="w-8 h-8 text-base-content/40" />
        </div>
        <h2 className="text-xl font-semibold mb-2">Sign in required</h2>
        <p className="text-base-content/60 mb-6">Please sign in to view announcements</p>
        <a href="/auth" className="btn btn-primary">Sign In</a>
      </motion.div>
    </div>
  );
};

export default SignInRequired;
