import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";

const CTA_CLIP = "polygon(30px 0, 100% 0, 100% 100%, 0 100%)";

export function TopBar() {
  return (
    <div className="relative w-full bg-[#061A30] text-white motion-safe:animate-[topbarIn_0.6s_ease-out_both]">
      <div className="container-page flex items-stretch px-0 md:px-0">
        {/* Left contact details */}
        <div className="flex flex-1 items-center gap-6 py-2.5 text-[12.5px]">
          <a
            href="tel:+919845186114"
            className="flex items-center gap-2 transition hover:text-[#F21D24]"
          >
            <Phone className="h-3.5 w-3.5 text-white/80" />
            <span className="hidden sm:inline">+91 98451 86114</span>
          </a>
          <a
            href="mailto:info@shylendraelectronics.in"
            className="hidden items-center gap-2 transition hover:text-[#F21D24] md:flex"
          >
            <Mail className="h-3.5 w-3.5 text-white/80" />
            info@shylendraelectronics.in
          </a>
          <span className="hidden items-center gap-2 lg:flex">
            <MapPin className="h-3.5 w-3.5 text-white/80" />
            # 52, 3rd Fl, GCV Heights, 9th Main Road, 3rd Block, Bangalore-560011, Karnataka, India
          </span>
        </div>

        {/* Right slanted red CTA */}
        <Link
          to="/contact"
          className="group relative flex items-center gap-2 bg-[#E31E24] pl-10 pr-6 text-[12.5px] font-semibold text-white transition hover:bg-[#c81820] md:pl-14 md:pr-10"
          style={{ clipPath: CTA_CLIP }}
        >
          Enquire Now
          <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
