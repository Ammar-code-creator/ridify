import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import BikeIcon from "@/components/ui/BikeIcon";
import RidifyInput from "@/components/ui/RidifyInput";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

const ForgotPasswordPage = () => {
  const { toast } = useToast();
  const { resetPassword } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      await resetPassword(formData.email);
      setEmailSent(true);
      toast({
        title: "Reset email sent!",
        description: "Check your inbox for password reset instructions.",
      });
    } catch (error: any) {
      console.error("Reset password error:", error);
      let errorMessage = "Failed to send reset email. Please try again.";
      
      if (error.code === "auth/user-not-found") {
        errorMessage = "No account found with this email.";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Invalid email address.";
      }
      
      toast({
        title: "Reset failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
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

          {emailSent ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Check your email</h3>
              <p className="text-muted-foreground text-sm mb-6">
                We've sent a password reset link to<br />
                <span className="font-medium text-foreground">{formData.email}</span>
              </p>
              <button
                onClick={() => setEmailSent(false)}
                className="text-primary font-medium hover:underline"
              >
                Try a different email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-muted-foreground text-sm text-center mb-4">
                Enter your email address and we'll send you a link to reset your password.
              </p>
              
              <RidifyInput
                icon={Mail}
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                error={errors.email}
              />

              <button
                type="submit"
                disabled={isLoading}
                className="ridify-btn-primary mt-6 disabled:opacity-70"
              >
                {isLoading ? "Sending..." : "Send Reset Link"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 mb-6 py-4 text-center bg-muted rounded-2xl mx-6">
        <p className="text-sm text-foreground">
          Remember your password?{" "}
          <Link to="/login" className="text-primary font-semibold">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
