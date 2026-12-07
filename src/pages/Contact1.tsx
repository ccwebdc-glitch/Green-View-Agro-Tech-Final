import { Phone, Mail, Globe } from "lucide-react";

export default function Contact1() {
  return (
    <div className="pt-24 sm:pt-28 min-h-screen bg-white flex flex-col">
      <section
        id="contact-1"
        aria-label="Contact 1"
        className="relative flex-grow flex items-center overflow-hidden bg-white py-16 sm:py-24"
      >
        {/* Top-Left Dot Grid & Green Corner Accent (GVAT.pdf inspired) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-36 h-36 sm:w-52 sm:h-52 opacity-85"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <defs>
              <pattern
                id="contact1-dots-tl"
                x="0"
                y="0"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="4" cy="4" r="2.2" fill="#3a7d1e" opacity="0.55" />
              </pattern>
            </defs>
            <rect width="160" height="140" fill="url(#contact1-dots-tl)" />
            <polygon points="0,0 110,0 55,55" fill="#184B2A" />
            <polygon points="55,55 110,0 140,0 75,65" fill="#76b82a" opacity="0.85" />
          </svg>
        </div>

        {/* Top-Right Diagonal Green Ribbons */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-12 w-56 h-56 sm:w-80 sm:h-80 opacity-85"
        >
          <div className="absolute top-6 right-0 w-64 h-16 bg-gradient-to-l from-[#184B2A] to-[#4fa32a]/60 rotate-45 origin-top-right rounded-sm" />
          <div className="absolute top-20 right-6 w-56 h-12 bg-gradient-to-l from-[#76b82a]/80 to-[#a3e635]/20 rotate-45 origin-top-right rounded-sm" />
          <div className="absolute top-2 right-24 w-44 h-8 bg-[#76b82a]/20 rotate-45 origin-top-right rounded-sm" />
        </div>

        {/* Bottom-Left Diagonal Green Ribbons */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-12 w-56 h-56 sm:w-80 sm:h-80 opacity-85"
        >
          <div className="absolute bottom-6 left-0 w-64 h-16 bg-gradient-to-r from-[#184B2A] to-[#4fa32a]/60 rotate-45 origin-bottom-left rounded-sm" />
          <div className="absolute bottom-20 left-6 w-56 h-12 bg-gradient-to-r from-[#76b82a]/80 to-[#a3e635]/20 rotate-45 origin-bottom-left rounded-sm" />
          <div className="absolute bottom-2 left-24 w-44 h-8 bg-[#76b82a]/20 rotate-45 origin-bottom-left rounded-sm" />
        </div>

        {/* Bottom-Right Dot Grid & Green Corner Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-36 h-36 sm:w-52 sm:h-52 opacity-85"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
            <defs>
              <pattern
                id="contact1-dots-br"
                x="0"
                y="0"
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="16" cy="16" r="2.2" fill="#3a7d1e" opacity="0.55" />
              </pattern>
            </defs>
            <rect x="40" y="60" width="160" height="140" fill="url(#contact1-dots-br)" />
            <polygon points="90,200 200,200 145,145" fill="#65a30d" />
            <polygon points="145,145 200,200 200,115" fill="#184B2A" opacity="0.9" />
          </svg>
        </div>

        {/* Main Content Container */}
        <div className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Title Badge */}
          <div className="text-center mb-6">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#184B2A] bg-[#f0fdf4] border border-[#bbf7d0] px-4 py-1.5 rounded-full">
              Contact 1
            </span>
          </div>

          {/* Brand Header with Prominent Logo & Tagline */}
          <div className="flex flex-col items-center text-center mb-8 sm:mb-10">
            <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm border border-[#E3ECE1] mb-4">
              <img
                src="/logo.jpg"
                alt="Green View Agro Tech Logo"
                className="h-24 sm:h-28 w-auto object-contain mx-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#11351E] uppercase">
              Green View Agro Tech
            </h1>
            <p className="mt-1.5 text-sm sm:text-base font-semibold italic text-[#184B2A] tracking-wide">
              Growing Your Life
            </p>
          </div>

          {/* Bordered Contact Card */}
          <div className="relative bg-white/95 backdrop-blur-xs border-2 border-[#184B2A]/80 rounded-2xl sm:rounded-3xl p-5 sm:p-9 shadow-[0_12px_36px_rgba(24,75,42,0.08)] overflow-hidden">
            {/* Subtle Hexagonal Wireframe Pattern (GVAT.pdf card accent) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 180"
              className="pointer-events-none hidden sm:block absolute top-2 right-2 w-40 h-40 opacity-20 text-[#184B2A]"
              fill="none"
            >
              <g stroke="currentColor" strokeWidth="1.2">
                <polygon points="90,10 116,25 116,55 90,70 64,55 64,25" />
                <polygon points="142,40 168,55 168,85 142,100 116,85 116,55" />
                <polygon points="90,70 116,85 116,115 90,130 64,115 64,85" />
                <polygon points="38,40 64,55 64,85 38,100 12,85 12,55" />
                <polygon points="142,100 168,115 168,145 142,160 116,145 116,115" />
                <line x1="90" y1="10" x2="90" y2="40" />
                <line x1="116" y1="55" x2="90" y2="40" />
                <line x1="64" y1="55" x2="90" y2="40" />
              </g>
            </svg>

            {/* Contact Person */}
            <div className="relative z-10 px-2 sm:px-3 pb-5 mb-3 border-b border-[#E3ECE1]">
              <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#184B2A]/75 mb-1">
                Contact Person
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#11351E]">
                Snehasis Sarkar
              </h2>
            </div>

            {/* Three Separated Contact Rows */}
            <div className="relative z-10 flex flex-col divide-y divide-[#E3ECE1]">
              {/* Row 1: Phone */}
              <a
                href="tel:+918900170586"
                className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 py-4 first:pt-1 last:pb-1 px-2 sm:px-3 rounded-xl transition-colors hover:bg-[#f0fdf4]/70"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#0e4434] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:bg-[#184B2A] transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      Phone
                    </span>
                    <span className="block text-base sm:text-xl font-bold text-[#14532d] group-hover:text-[#0e4434] transition-colors break-words">
                      +91 8900 170 586
                    </span>
                  </div>
                </div>
              </a>

              {/* Row 2: Email */}
              <a
                href="mailto:office@gvat.co.in"
                className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 py-4 first:pt-1 last:pb-1 px-2 sm:px-3 rounded-xl transition-colors hover:bg-[#f0fdf4]/70"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#0e4434] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:bg-[#184B2A] transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      Email
                    </span>
                    <span className="block text-base sm:text-xl font-bold text-[#14532d] group-hover:text-[#0e4434] transition-colors break-all sm:break-words">
                      office@gvat.co.in
                    </span>
                  </div>
                </div>
              </a>

              {/* Row 3: Website */}
              <a
                href="https://www.greenviewagrotech.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 py-4 first:pt-1 last:pb-1 px-2 sm:px-3 rounded-xl transition-colors hover:bg-[#f0fdf4]/70"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-[#0e4434] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:bg-[#184B2A] transition-colors">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">
                      Website
                    </span>
                    <span className="block text-base sm:text-xl font-bold text-[#14532d] underline decoration-[#184B2A]/60 underline-offset-4 group-hover:text-[#0e4434] transition-colors break-all sm:break-words">
                      www.greenviewagrotech.com
                    </span>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
