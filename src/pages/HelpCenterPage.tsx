import { useState } from "react";
import { Search, ChevronDown, Headphones, MessageCircle, Globe, Facebook, Twitter, Instagram } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";

const faqs = [
  {
    question: "How do I book a Ridify Bike?",
    answer: "After opening the app, press the \"Scan QR Code\" button and find the QR code on the bike and scan it to start your Ride!",
  },
  {
    question: "How do I complete the ride and the payment?",
    answer: "When you reach your destination, park the bike at a designated station and tap 'Finish Ride'. Payment will be automatically deducted from your wallet.",
  },
  {
    question: "How is the pricing rate calculated for each ride?",
    answer: "Pricing is calculated based on ride duration and vehicle type. E-Bikes are 20 PKR/min and E-Scooters are 15 PKR/min.",
  },
  {
    question: "How do I find an available bike and pre-book it?",
    answer: "Go to 'Station & Availability' on the home screen to view all stations and available vehicles. You can book a vehicle for later or start riding immediately.",
  },
  {
    question: "Is my data and location safe and private?",
    answer: "Yes! We use industry-standard encryption to protect your data. Your location is only used during active rides and is never shared with third parties.",
  },
];

const contactOptions = [
  { icon: Headphones, label: "Customer Services", action: "tel:+923001234567" },
  { icon: MessageCircle, label: "WhatsApp", action: "https://wa.me/923001234567" },
  { icon: Globe, label: "Website", action: "https://ridify.app" },
  { icon: Facebook, label: "Facebook", action: "https://facebook.com/ridify" },
  { icon: Twitter, label: "Twitter", action: "https://twitter.com/ridify" },
  { icon: Instagram, label: "Instagram", action: "https://instagram.com/ridify" },
];

const HelpCenterPage = () => {
  const [activeTab, setActiveTab] = useState<"faq" | "contact">("faq");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app-container min-h-screen">
      <PageHeader title="Help Center" />

      {/* Tabs */}
      <div className="flex border-b border-border mx-4 mb-4">
        <button
          onClick={() => setActiveTab("faq")}
          className={`flex-1 py-3 text-center font-medium transition-colors relative
            ${activeTab === "faq" ? "text-foreground" : "text-muted-foreground"}`}
        >
          FAQ
          {activeTab === "faq" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground" />
          )}
        </button>
        <button
          onClick={() => setActiveTab("contact")}
          className={`flex-1 py-3 text-center font-medium transition-colors relative
            ${activeTab === "contact" ? "text-foreground" : "text-muted-foreground"}`}
        >
          Contact Us
          {activeTab === "contact" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground" />
          )}
        </button>
      </div>

      <div className="px-4">
        {activeTab === "faq" ? (
          <>
            {/* Search */}
            <div className="flex items-center gap-3 bg-muted rounded-full px-4 py-3 mb-6">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search for help"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>

            {/* FAQ List */}
            <div className="space-y-3">
              {filteredFaqs.map((faq, index) => (
                <div
                  key={index}
                  className="faq-item"
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-medium pr-4">{faq.question}</p>
                    <ChevronDown
                      className={`w-5 h-5 flex-shrink-0 transition-transform duration-200
                        ${expandedFaq === index ? "rotate-180" : ""}`}
                    />
                  </div>
                  {expandedFaq === index && (
                    <p className="mt-3 text-sm opacity-90 leading-relaxed animate-fade-in">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-3">
            {contactOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <a
                  key={index}
                  href={option.action}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-muted
                           hover:bg-secondary transition-colors"
                >
                  <Icon className="w-6 h-6 text-foreground" />
                  <span className="font-medium">{option.label}</span>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default HelpCenterPage;
