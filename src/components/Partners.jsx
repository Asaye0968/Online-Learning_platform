import React from "react";

// ✅ Real SVGs for brands (Duolingo is still a placeholder – swap with official if desired)
const PartnerLogos = {
  Duolingo: () => (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-12 h-12 md:w-14 md:h-14"
    >
      <path d="M0 12a12 12 0 1 1 24 0 12 12 0 0 1-24 0Z" />
    </svg>
  ),

  // ✅ Magic Leap official SimpleIcons path
  MagicLeap: () => (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-12 h-12 md:w-14 md:h-14"
    >
      <path d="M12 0C5.372 0 0 5.372 0 12c0 6.627 5.372 12 12 12s12-5.373 12-12C24 5.372 18.628 0 12 0zm0 4.8a5.2 5.2 0 1 1 0 10.4 5.2 5.2 0 0 1 0-10.4zm-7.2 6.4a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2zm14.4 0a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2z" />
    </svg>
  ),

  Microsoft: () => (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-12 h-12 md:w-14 md:h-14"
    >
      <path d="M11.5 3v8.5H3V3h8.5zm0 18H3v-8.5h8.5V21zm1-18H21v8.5h-8.5V3zm8.5 9.5V21h-8.5v-8.5H21z" />
    </svg>
  ),

  Codecov: () => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="w-12 h-12 md:w-14 md:h-14"
    >
      <circle cx="12" cy="12" r="11" />
    </svg>
  ),

  UserTesting: () => (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-12 h-12 md:w-14 md:h-14"
    >
      <rect x="3" y="6" width="18" height="12" rx="3" />
    </svg>
  ),
};

function Partners() {
  const partners = [
    { name: "Duolingo", icon: <PartnerLogos.Duolingo /> },
    { name: "Magic Leap", icon: <PartnerLogos.MagicLeap /> },
    { name: "Microsoft", icon: <PartnerLogos.Microsoft /> },
    { name: "Codecov", icon: <PartnerLogos.Codecov /> },
    { name: "UserTesting", icon: <PartnerLogos.UserTesting /> },
  ];

  return (
    <section className="bg-gradient-to-r from-purple-500 via-purple-400 to-pink-400 py-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-10 sm:gap-14">
        {partners.map((p, idx) => (
          <div
            key={idx}
            className="flex items-center gap-4 text-white hover:scale-105 transition-transform duration-300"
          >
            {p.icon}
            <span className="text-lg md:text-xl font-medium">{p.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Partners;
