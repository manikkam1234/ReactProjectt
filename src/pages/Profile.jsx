import {
  ChevronRight,
  Building,
  Briefcase,
  CreditCard,
  ShoppingCart,
  Cpu,
  Monitor,
  Users,
  Globe,
} from "lucide-react";
import PromoCard from "../components/ui/PromoCard";

const cards = [
  {
    icon: <Building className="w-6 h-6 text-white" />,
    title: "XXXX 9820",
    subtitle: "ICICI Bank | Chennai Egmore Branch",
  },
  {
    icon: <Briefcase className="w-6 h-6 text-white" />,
    title: "Business Profile",
    subtitle: "View and edit your business details",
  },
  {
    icon: <CreditCard className="w-6 h-6 text-white" />,
    title: "KYC Verification",
    subtitle: "Unlock exclusive benefits with KYC",
  },
  {
    icon: <ShoppingCart className="w-6 h-6 text-white" />,
    title: "Order QR",
    subtitle: "Get Paid, manage & Order QRs",
  },
];

const businessServiceCards = [
  { icon: <Cpu className="w-8 h-8 text-[#42794A]" />, label: "Smart Speaker" },
  {
    icon: <Monitor className="w-8 h-8 text-[#42794A]" />,
    label: "POS Machine",
  },
];

const manageBusinessCards = [
  {
    icon: <CreditCard className="w-8 h-8 text-[#42794A]" />,
    label: "Payment Settings",
  },
  { icon: <Users className="w-8 h-8 text-[#42794A]" />, label: "Manage Staff" },
  {
    icon: <Globe className="w-8 h-8 text-[#42794A]" />,
    label: "Change Language",
  },
];

export default function Profile() {
  return (
    <section className="space-y-6">
      <PromoCard
        imageSrc="/images/banner-illustration2.png"
        imagePosition="right"
      />

      {/* Main Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="bg-green-100 rounded-lg border border-gray-300 p-4 relative shadow-md flex flex-col gap-3"
          >
            <ChevronRight className="w-5 h-5 absolute top-4 right-4 text-gray-400" />
            <div className="w-10 h-10 bg-[#42794A] flex items-center justify-center rounded-full">
              {card.icon}
            </div>
            <h3 className="text-[#42794A] font-medium text-lg">{card.title}</h3>
            <p className="text-gray-600 text-sm max-w-[150px]">
              {card.subtitle}
            </p>
          </div>
        ))}
      </div>

      {/* Combined Business Services Section */}
      <div className="">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Business Services Section */}
          <div className="border border-gray-200">
            <h2 className="text-sm font-normal text-gray-500 mb-6 text-center">
              BUSINESS SERVICES
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {businessServiceCards.map((card, idx) => (
                <div
                  key={`business-${idx}`}
                  className="flex flex-col items-center space-y-3 p-4"
                >
                  <div className="w-12 h-12 flex items-center justify-center">
                    {card.icon}
                  </div>
                  <span className="text-sm font-medium text-gray-700 text-center">
                    {card.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Manage Business Section */}
          <div className="border border-gray-200">
            <h2 className="text-sm font-normal text-gray-500 mb-6 text-center">
              MANAGE BUSINESS
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {manageBusinessCards.map((card, idx) => (
                <div
                  key={`manage-${idx}`}
                  className="flex flex-col items-center space-y-3 p-4"
                >
                  <div className="w-12 h-12 flex items-center justify-center">
                    {card.icon}
                  </div>
                  <span className="text-sm font-medium text-gray-700 text-center">
                    {card.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
