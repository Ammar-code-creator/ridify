import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Lock, Mail, CreditCard } from "lucide-react";
import BikeIcon from "@/components/ui/BikeIcon";
import RidifyInput from "@/components/ui/RidifyInput";
import { useToast } from "@/hooks/use-toast";

const SignupPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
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
    
    // Simulate signup - in production this would connect to Firebase
    setTimeout(() => {
      localStorage.setItem("ridify_user", JSON.stringify({
        username: formData.username,
        email: formData.email,
      }));
      
      toast({
        title: "Account created!",
        description: "Welcome to Ridify. Start your first ride!",
      });
      
      setIsLoading(false);
      navigate("/home");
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

          <p className="text-xs text-muted-foreground text-center mt-4 flex items-center justify-center gap-1">
            <span className="text-primary">✓</span>
            By signing up, you agree to the{" "}
            <Link to="#" className="text-primary font-medium">Terms of service</Link>
            {" "}and{" "}
            <Link to="#" className="text-primary font-medium">Privacy policy</Link>
          </p>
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

export default SignupPage;
