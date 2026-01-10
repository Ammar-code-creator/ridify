import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Lock } from "lucide-react";
import BikeIcon from "@/components/ui/BikeIcon";
import RidifyInput from "@/components/ui/RidifyInput";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signIn } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    try {
      await signIn(formData.email, formData.password, formData.rememberMe);
      toast({
        title: "Welcome back!",
        description: "Ready to ride?",
      });
      navigate("/home");
    } catch (error: any) {
      console.error("Login error:", error);
      let errorMessage = "Please check your credentials and try again.";
      
      if (error.code === "auth/user-not-found") {
        errorMessage = "No account found with this email.";
      } else if (error.code === "auth/wrong-password") {
        errorMessage = "Incorrect password.";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Invalid email address.";
      } else if (error.code === "auth/too-many-requests") {
        errorMessage = "Too many failed attempts. Please try again later.";
      } else if (error.code === "auth/email-not-verified") {
        errorMessage = "Please verify your email before logging in. Check your inbox.";
      }
      
      toast({
        title: "Login failed",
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
            Login into your account!
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <RidifyInput
              icon={User}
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

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                  className="w-4 h-4 rounded border-muted-foreground text-primary focus:ring-primary"
                />
                <span className="text-sm text-muted-foreground">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-sm text-muted-foreground hover:text-primary">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="ridify-btn-primary mt-4 disabled:opacity-70"
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-sm text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Social Login */}
          <div className="text-center">
            <p className="text-sm font-medium mb-4">Login with</p>
            <div className="flex justify-center gap-4">
              <button className="w-12 h-12 rounded-xl border border-border flex items-center justify-center
                               hover:bg-muted transition-colors">
                <span className="text-lg font-bold text-blue-600">f</span>
              </button>
              <button className="w-12 h-12 rounded-xl border border-border flex items-center justify-center
                               hover:bg-muted transition-colors">
                <span className="text-lg font-bold text-red-500">G</span>
              </button>
              <button className="w-12 h-12 rounded-xl border border-border flex items-center justify-center
                               hover:bg-muted transition-colors">
                <span className="text-lg font-bold">🍎</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 mb-6 py-4 text-center bg-muted rounded-2xl mx-6">
        <p className="text-sm text-foreground">
          Don't have an account?{" "}
          <Link to="/signup" className="text-primary font-semibold">Signup</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
