import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { useToast } from "@/hooks/use-toast";

const languages = [
  { code: "en", name: "English", nativeName: "English", flag: "🇺🇸" },
  { code: "hi", name: "Hindi", nativeName: "Hindi", flag: "🇮🇳" },
  { code: "ar", name: "Arabic", nativeName: "Arabic", flag: "🇵🇸" },
  { code: "fr", name: "French", nativeName: "French", flag: "🇫🇷" },
  { code: "de", name: "German", nativeName: "German", flag: "🇩🇪" },
  { code: "pt", name: "Portuguese", nativeName: "Portuguese", flag: "🇵🇹" },
  { code: "tr", name: "Turkish", nativeName: "Turkish", flag: "🇹🇷" },
];

const LanguagePage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedLanguage, setSelectedLanguage] = useState("en");

  const handleSave = () => {
    toast({
      title: "Language updated!",
      description: `Language changed to ${languages.find(l => l.code === selectedLanguage)?.name}`,
    });
    navigate("/settings");
  };

  return (
    <div className="app-container min-h-screen flex flex-col">
      <PageHeader title="Change Language" />

      <div className="flex-1 px-4 space-y-3">
        {languages.map((language) => (
          <button
            key={language.code}
            onClick={() => setSelectedLanguage(language.code)}
            className={`language-item w-full ${
              selectedLanguage === language.code ? "selected" : ""
            }`}
          >
            <span className="text-2xl">{language.flag}</span>
            <div className="flex-1 text-left">
              <p className="font-medium">{language.name}</p>
              <p className="text-sm text-muted-foreground">{language.nativeName}</p>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center
              ${selectedLanguage === language.code 
                ? "border-primary bg-primary" 
                : "border-muted-foreground/30"
              }`}
            >
              {selectedLanguage === language.code && (
                <Check className="w-4 h-4 text-primary-foreground" />
              )}
            </div>
          </button>
        ))}
      </div>

      <div className="p-4">
        <button onClick={handleSave} className="ridify-btn-primary">
          Save
        </button>
      </div>
    </div>
  );
};

export default LanguagePage;
