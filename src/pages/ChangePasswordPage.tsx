import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { useToast } from "@/hooks/use-toast";

const ChangePasswordPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    old: false,
    new: false,
    confirm: false,
  });
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.oldPassword) {
      newErrors.oldPassword = "Old password is required";
    }

    if (!formData.newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (formData.newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
    }

    if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    setTimeout(() => {
      toast({
        title: "Password changed!",
        description: "Your password has been updated successfully.",
      });
      
      setIsLoading(false);
      navigate("/settings");
    }, 1500);
  };

  const renderPasswordInput = (
    field: "old" | "new" | "confirm",
    placeholder: string,
    value: string,
    onChange: (value: string) => void,
    error?: string
  ) => (
    <div className="relative">
      <input
        type={showPasswords[field] ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`ridify-input pr-12 ${error ? "border-destructive" : ""}`}
      />
      <button
        type="button"
        onClick={() => setShowPasswords({ ...showPasswords, [field]: !showPasswords[field] })}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
      >
        {showPasswords[field] ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
      </button>
      {error && <p className="text-sm text-destructive mt-1">{error}</p>}
    </div>
  );

  return (
    <div className="app-container min-h-screen">
      <PageHeader title="Change Password" />

      <form onSubmit={handleSubmit} className="px-4 space-y-4">
        {renderPasswordInput(
          "old",
          "Old Password",
          formData.oldPassword,
          (value) => setFormData({ ...formData, oldPassword: value }),
          errors.oldPassword
        )}

        {renderPasswordInput(
          "new",
          "New Password",
          formData.newPassword,
          (value) => setFormData({ ...formData, newPassword: value }),
          errors.newPassword
        )}

        {renderPasswordInput(
          "confirm",
          "Confirm Password",
          formData.confirmPassword,
          (value) => setFormData({ ...formData, confirmPassword: value }),
          errors.confirmPassword
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="ridify-btn-primary mt-6 disabled:opacity-70"
        >
          {isLoading ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
};

export default ChangePasswordPage;
