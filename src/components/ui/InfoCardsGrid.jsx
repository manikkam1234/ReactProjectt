import { ChevronRight, Bank, Briefcase, IdCard, ShoppingCart } from "lucide-react";

const cards = [
  {
    icon: <Bank className="w-6 h-6 text-white" />,
    title: "ICICI Bank | Chennai",
    subtitle: "Egmore Branch",
  },
  {
    icon: <Briefcase className="w-6 h-6 text-white" />,
    title: "Business Profile",
    subtitle: "View and edit your business details",
  },
  {
    icon: <IdCard className="w-6 h-6 text-white" />,
    title: "KYC Verification",
    subtitle: "Unlock exclusive benefits with KYC",
  },
  {
    icon: <ShoppingCart className="w-6 h-6 text-white" />,
    title: "Order QR",
    subtitle: "Get Paid, manage & Order QRs",
  },
];

export default function InfoCardsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className="bg-white rounded-lg border border-gray-300 p-4 relative shadow-md flex flex-col gap-3"
        >
          {/* Top-right arrow */}
          <ChevronRight className="w-5 h-5 absolute top-4 right-4 text-gray-400" />

          {/* Icon circle */}
          <div className="w-10 h-10 bg-[#42794A] flex items-center justify-center rounded-full">
            {card.icon}
          </div>

          {/* Title */}
          <h3 className="text-[#42794A] font-medium text-lg">{card.title}</h3>

          {/* Subtitle */}
          <p className="text-gray-600 text-sm">{card.subtitle}</p>
        </div>
      ))}
    </div>
  );
}
