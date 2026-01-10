import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Lock, Mail, CreditCard, CheckCircle } from "lucide-react";
import BikeIcon from "@/components/ui/BikeIcon";
import RidifyInput from "@/components/ui/RidifyInput";
import SocialAuthButtons from "@/components/ui/SocialAuthButtons";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

const SignupPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signUp, isFirebaseConfigured } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    cnic: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!formData.cnic.trim()) {
      newErrors.cnic = "CNIC is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      await signUp(formData.email, formData.password, formData.username);
      setUserEmail(formData.email);
      setEmailSent(true);
      toast({
        title: "Verification email sent!",
        description: "Please check your inbox to verify your email address.",
      });
    } catch (error: any) {
      console.error("Signup error:", error);
      let errorMessage = "Failed to create account. Please try again.";
      
      if (error.message === "Firebase not configured") {
        errorMessage = "Backend not configured. Please check Firebase settings.";
      } else if (error.code === "auth/email-already-in-use") {
        errorMessage = "An account with this email already exists.";
      } else if (error.code === "auth/weak-password") {
        errorMessage = "Password is too weak. Use at least 6 characters.";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Invalid email address.";
      } else if (error.code === "auth/operation-not-allowed") {
        errorMessage = "Email/password sign up is not enabled. Enable it in Firebase Console.";
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast({
        title: "Signup failed",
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
          {emailSent ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Check your email</h3>
              <p className="text-muted-foreground text-sm mb-6">
                We've sent a verification link to<br />
                <span className="font-medium text-foreground">{userEmail}</span>
              </p>
              <p className="text-xs text-muted-foreground mb-4">
                Click the link in the email to verify your account, then you can log in.
              </p>
              <Link
                to="/login"
                className="ridify-btn-primary inline-block"
              >
                Go to Login
              </Link>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-bold text-center mb-6">
                Create your account instantly!
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <RidifyInput
                  icon={User}
                  placeholder="Username"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  error={errors.username}
                />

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
                  placeholder="Password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  error={errors.password}
                />

                <RidifyInput
                  icon={Lock}
                  type="password"
                  placeholder="Re-Enter Password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  error={errors.confirmPassword}
                />

                <RidifyInput
                  icon={CreditCard}
                  placeholder="CNIC"
                  value={formData.cnic}
                  onChange={(e) => setFormData({ ...formData, cnic: e.target.value })}
                  error={errors.cnic}
                />

              <button
                  type="submit"
                  disabled={isLoading}
                  className="ridify-btn-primary mt-6 disabled:opacity-70"
                >
                  {isLoading ? "Creating Account..." : "Create Account"}
                </button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-border" />
                <span className="text-sm text-muted-foreground">or</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              {/* Social Signup */}
              <SocialAuthButtons mode="signup" />

              <p className="text-xs text-muted-foreground text-center mt-4 flex items-center justify-center gap-1 flex-wrap">
                <span className="text-primary">✓</span>
                By signing up, you agree to the{" "}
                <Link to="#" className="text-primary font-medium">Terms of service</Link>
                {" "}and{" "}
                <Link to="#" className="text-primary font-medium">Privacy policy</Link>
              </p>
            </>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 mb-6 py-4 text-center bg-muted rounded-2xl mx-6">
        <p className="text-sm text-foreground">
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-semibold">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
