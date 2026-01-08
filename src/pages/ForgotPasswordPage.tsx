import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, KeyRound } from "lucide-react";
import BikeIcon from "@/components/ui/BikeIcon";
import RidifyInput from "@/components/ui/RidifyInput";
import { useToast } from "@/hooks/use-toast";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
    otp: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (formData.newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
    }

    if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.otp.trim()) {
      newErrors.otp = "OTP is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    // Simulate password reset
    setTimeout(() => {
      toast({
        title: "Password reset successful!",
        description: "You can now login with your new password.",
      });
      
      setIsLoading(false);
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="app-container min-h-screen">
      {/* Green Header */}
      <div className="auth-header">
        <div className="flex flex-col items-center">
          <BikeIcon className="text-foreground" size={80} />
          <h1 className="text-3xl font-extrabold text-foreground mt-2">RIDIFY</h1>
        </div>
      </div>

      {/* Form */}
      <div className="px-6 -mt-8 relative z-10">
        <div className="bg-card rounded-3xl p-6 shadow-lg">
          <h2 className="text-xl font-bold text-center mb-6">
            Reset Your Password
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <RidifyInput
              icon={Mail}
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              error={errors.email}
            />

            <RidifyInput
              icon={Lock}
              type="password"
              placeholder="New Password"
              value={formData.newPassword}
              onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
              error={errors.newPassword}
            />

            <RidifyInput
              icon={Lock}
              type="password"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              error={errors.confirmPassword}
            />

            <RidifyInput
              icon={KeyRound}
              placeholder="OTP"
              value={formData.otp}
              onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
              error={errors.otp}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="ridify-btn-primary mt-6 disabled:opacity-70"
            >
              {isLoading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-muted py-4 text-center">
        <p className="text-sm text-foreground">
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-semibold">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
