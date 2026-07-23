import { SiteLayout } from"./SiteLayout";

export function RootPending() {
 return (
 <SiteLayout>
 <div className="relative overflow-hidden bg-[#061A30] text-white shadow-[0_30px_60px_-30px_rgba(6,26,48,0.4)] min-h-[500px] md:min-h-[600px] flex items-center">
 {/* Placeholder for Hero background */}
 <div className="absolute inset-0 bg-gradient-to-br from-[#061A30] via-[#071F3A] to-[#061A30]" />
 <div className="container-page relative z-10 w-full animate-pulse">
 <div className="grid items-start gap-6 pt-8 pb-4 md:pt-10 lg:grid-cols-[1.1fr_1.3fr_0.9fr] lg:gap-8 lg:pt-12">
 <div className="space-y-4">
 <div className="h-4 w-32 bg-white/20 rounded" />
 <div className="h-12 w-3/4 bg-white/20 rounded" />
 <div className="h-12 w-full bg-white/20 rounded" />
 <div className="h-12 w-2/3 bg-white/20 rounded" />
 <div className="h-1 w-24 bg-[#F21D24] mt-4" />
 <div className="h-24 w-full bg-white/10 rounded mt-5" />
 <div className="flex gap-3 mt-6">
 <div className="h-[48px] w-32 bg-white/20 rounded-md" />
 <div className="h-[48px] w-40 bg-white/10 rounded-md" />
 </div>
 </div>
 <div className="hidden lg:block relative h-[300px] bg-white/5 rounded-xl border border-white/10" />
 <div className="space-y-3 hidden lg:block">
 <div className="h-28 w-full bg-white/10 rounded-2xl" />
 <div className="h-24 w-full bg-white/10 rounded-2xl" />
 <div className="h-24 w-full bg-white/10 rounded-2xl" />
 </div>
 </div>
 </div>
 </div>
 </SiteLayout>
 );
}
