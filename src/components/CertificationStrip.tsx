import { Award, BadgeCheck, Leaf, Flag } from"lucide-react";

const items = [
 { Icon: Award, title:"ISO 9001:2015", sub:"Certified Company" },
 { Icon: BadgeCheck, title:"CE Certified", sub:"Products" },
 { Icon: Leaf, title:"RoHS", sub:"Compliant" },
 { Icon: Flag, title:"Proudly", sub:"Made in India" },
];

export function CertificationStrip() {
 const loop = [...items, ...items];
 return (
 <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-[0_20px_50px_-20px_rgba(7,21,43,0.4)] motion-safe:animate-[certIn_0.7s_cubic-bezier(0.22,1,0.36,1)_both] md:px-8 md:py-5">
 {/* Mobile: sliding marquee */}
 <div className="md:hidden">
 <div className="mb-3 text-center">
 <p className="font-display text-[15px] font-extrabold text-[#E31E24]">
 Certified for Quality.
 </p>
 <p className="font-display text-[15px] font-extrabold text-[#0B1B33]">
 Committed to Excellence.
 </p>
 </div>
 <div className="cert-marquee relative overflow-hidden">
 <div className="cert-marquee-track flex w-max flex-nowrap gap-3">
 {loop.map(({ Icon, title, sub }, i) => (
 <div
 key={`${title}-${i}`}
 className="flex w-[220px] shrink-0 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2"
 >
 <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#F5F7FA] text-[#001F3F] ring-1 ring-slate-200">
 <Icon className="h-5 w-5" />
 </div>
 <div className="min-w-0">
 <p className="text-[13px] font-bold leading-tight text-[#0B1B33]">
 {title}
 </p>
 <p className="text-[12px] leading-tight text-slate-500">{sub}</p>
 </div>
 </div>
 ))}
 </div>
 </div>
 </div>

 {/* Desktop: original grid */}
 <div className="hidden grid-cols-1 items-center gap-4 md:grid md:grid-cols-[minmax(200px,1fr)_auto_auto_auto_auto]">
 <div className="text-center md:text-left">
 <p className="font-display text-[15px] font-extrabold text-[#E31E24] md:text-base">
 Certified for Quality.
 </p>
 <p className="font-display text-[15px] font-extrabold text-[#0B1B33] md:text-base">
 Committed to Excellence.
 </p>
 </div>

 {items.map(({ Icon, title, sub }, i) => (
 <div
 key={title}
 className="group flex items-center gap-3 border-t border-slate-200 pt-3 md:border-l md:border-t-0 md:pl-6 md:pt-0 transition-all duration-300 hover:-translate-y-0.5"
 style={{ animation: `certItemIn 0.6s ease-out ${0.15 + i * 0.1}s both` }}
 >
 <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#F5F7FA] text-[#001F3F] ring-1 ring-slate-200 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#E31E24] group-hover:shadow-[0_0_0_4px_rgba(227,30,36,0.08)]">
 <Icon className="h-5 w-5" />
 </div>
 <div className="min-w-0">
 <p className="text-[13px] font-bold leading-tight text-[#0B1B33]">
 {title}
 </p>
 <p className="text-[12px] leading-tight text-slate-500">{sub}</p>
 </div>
 </div>
 ))}
 </div>

 <style>{`
 @keyframes certIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
 @keyframes certItemIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
 @keyframes certMarquee { from { transform: translate3d(0,0,0); } to { transform: translate3d(-50%,0,0); } }
 .cert-marquee-track { animation: certMarquee 20s linear infinite; }
 .cert-marquee:hover .cert-marquee-track,
 .cert-marquee:active .cert-marquee-track { animation-play-state: paused; }
 `}</style>
 </div>
 );
}
