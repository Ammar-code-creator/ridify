import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, LogOut, Camera } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { updateProfilePicture } from "@/lib/firebase";

const ProfilePage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, profile, signOut, refreshProfile } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  
  const [userData, setUserData] = useState({
    phone: "",
    gender: "Male",
    address: "",
  });

  const handleProfilePictureClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file",
        description: "Please select an image file",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please select an image under 5MB",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    try {
      // Convert to base64 for storage
      const reader = new FileReader();
      reader.onload = async (event) => {
        const base64 = event.target?.result as string;
        await updateProfilePicture(user.uid, base64);
        await refreshProfile();
        toast({
          title: "Profile updated",
          description: "Your profile picture has been updated",
        });
        setUploading(false);
      };
      reader.onerror = () => {
        toast({
          title: "Upload failed",
          description: "Failed to read the image file",
          variant: "destructive",
        });
        setUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      toast({
        title: "Upload failed",
        description: "Failed to update profile picture",
        variant: "destructive",
      });
      setUploading(false);
    }
  };

  const handleLogout = async () => {
    await signOut();
    toast({
      title: "Logged out",
      description: "See you next time!",
    });
    navigate("/");
  };

  return (
    <AppLayout>
      <div className="px-4">
        {/* Profile Picture */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            <div className="w-28 h-28 rounded-full bg-muted border-4 border-primary/30 flex items-center justify-center overflow-hidden">
              {profile?.profilePicture ? (
                <img 
                  src={profile.profilePicture} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-4xl text-muted-foreground">👤</span>
                </div>
              )}
            </div>
            <button 
              onClick={handleProfilePictureClick}
              disabled={uploading}
              className="absolute bottom-1 right-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-md disabled:opacity-50"
            >
              <Camera className={`w-4 h-4 text-primary-foreground ${uploading ? 'animate-pulse' : ''}`} />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
          <h2 className="text-xl font-bold mt-4">{profile?.name || "User"}</h2>
        </div>

        {/* Profile Fields */}
        <div className="space-y-4">
          {/* Email */}
          <div className="ridify-input">
            <span className="text-foreground">{profile?.email || "No email"}</span>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-4 py-3 rounded-full border border-primary/30 bg-background">
              <span>🇵🇰</span>
              <ChevronDown className="w-4 h-4" />
            </div>
            <input
              type="tel"
              placeholder="+92 Your mobile number"
              value={userData.phone}
              onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
              className="ridify-input flex-1"
            />
          </div>

          {/* Gender */}
          <div className="relative">
            <select
              value={userData.gender}
              onChange={(e) => setUserData({ ...userData, gender: e.target.value })}
              className="ridify-input appearance-none pr-10"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
          </div>

          {/* Address */}
          <input
            type="text"
            placeholder="Address"
            value={userData.address}
            onChange={(e) => setUserData({ ...userData, address: e.target.value })}
            className="ridify-input"
          />

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-muted rounded-2xl p-4 text-center">
              <p className="text-2xl font-bold text-primary">{profile?.totalRides || 0}</p>
              <p className="text-sm text-muted-foreground">Total Rides</p>
            </div>
            <div className="bg-muted rounded-2xl p-4 text-center">
              <p className="text-2xl font-bold text-primary">{profile?.walletBalance?.toFixed(0) || 0}</p>
              <p className="text-sm text-muted-foreground">Wallet (PKR)</p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="ridify-btn-outline flex items-center justify-center gap-2 mt-6"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>
    </AppLayout>
  );
};

export default ProfilePage;
