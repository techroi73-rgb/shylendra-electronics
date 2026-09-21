import { QueryClient, QueryClientProvider } from"@tanstack/react-query";
import {
 Outlet,
 Link,
 createRootRouteWithContext,
 useRouter,
 HeadContent,
 Scripts,
} from"@tanstack/react-router";
import { useEffect, type ReactNode } from"react";

import"@fontsource/inter/400.css";
import"@fontsource/inter/500.css";
import"@fontsource/inter/600.css";
import"@fontsource/inter/700.css";
import"@fontsource/manrope/600.css";
import"@fontsource/manrope/700.css";
import"@fontsource/manrope/800.css";
import"@fontsource/bebas-neue/400.css";


import appCss from"../styles.css?url";
import { reportLovableError } from"../lib/lovable-error-reporting";
import { SiteLayout } from"../components/layout/SiteLayout";
import { Toaster } from"../components/ui/sonner";
import { RootPending } from"../components/layout/RootPending";

function NotFoundComponent() {
 return (
 <SiteLayout>
 <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
 <p className="text-xs font-semibold uppercase tracking-[0.22em] text-electric">404</p>
 <h1 className="mt-3 font-display text-4xl font-bold text-navy-deep">Page not found</h1>
 <p className="mt-3 max-w-md text-muted-foreground">
 The page you're looking for doesn't exist or has been moved.
 </p>
 <Link
 to="/"
 className="mt-6 inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-navy-deep shadow-card hover:brightness-105"
 >
 Back to home
 </Link>
 </div>
 </SiteLayout>
 );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
 console.error(error);
 const router = useRouter();
 useEffect(() => {
 reportLovableError(error, { boundary:"tanstack_root_error_component" });
 }, [error]);

 return (
 <SiteLayout>
 <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
 <h1 className="font-display text-2xl font-bold text-navy-deep">This page didn't load</h1>
 <p className="mt-3 max-w-md text-muted-foreground">
 Something went wrong. Try refreshing or return to the homepage.
 </p>
 <div className="mt-6 flex gap-3">
 <button
 onClick={() => {
 router.invalidate();
 reset();
 }}
 className="rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-deep"
 >
 Try again
 </button>
 <a
 href="/"
 className="rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary"
 >
 Go home
 </a>
 </div>
 </div>
 </SiteLayout>
 );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
 head: () => ({
 meta: [
 { charSet:"utf-8" },
 { name:"viewport", content:"width=device-width, initial-scale=1" },
 { title:"Shylendra Electronics — Industrial Test & Measurement Solutions" },
 {
 name:"description",
 content:
"Trusted supplier of electrical & electronic test, measurement, calibration and safety solutions for power, railways, laboratories, petroleum, refineries and industrial infrastructure across India.",
 },
 { name:"author", content:"Shylendra Electronics" },
 {
 property:"og:title",
 content:"Shylendra Electronics — Industrial Test & Measurement Solutions",
 },
 {
 property:"og:description",
 content:
"Trusted supplier of electrical & electronic test, measurement, calibration and safety solutions for power, railways, laboratories, petroleum, refineries and industrial infrastructure across India.",
 },
 { property:"og:type", content:"website" },
 { name:"twitter:card", content:"summary_large_image" },
 { name:"twitter:title", content:"Shylendra Electronics — Industrial Test & Measurement Solutions" },
 { name:"twitter:description", content:"Trusted supplier of electrical & electronic test, measurement, calibration and safety solutions for power, railways, laboratories, petroleum, refineries and industrial infrastructure across India." },
 { property:"og:image", content:"https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/9624fcbe-449a-4303-a208-42c60feb3cc3/id-preview-aba9e946--d1cf17d9-b82c-46f8-af72-8d4f5386e37f.lovable.app-1783681967247.png" },
 { name:"twitter:image", content:"https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/9624fcbe-449a-4303-a208-42c60feb3cc3/id-preview-aba9e946--d1cf17d9-b82c-46f8-af72-8d4f5386e37f.lovable.app-1783681967247.png" },
 ],
 links: [
 { rel:"stylesheet", href: appCss },
 { rel:"icon", href:"/favicon.ico" },
  { rel:"icon", href:"/favicon.png", type:"image/png" },
  { rel:"apple-touch-icon", href:"/favicon.png" },
 { rel:"preconnect", href:"https://fonts.gstatic.com", crossOrigin:"anonymous" },
 ],
 }),
 shellComponent: RootShell,
 component: RootComponent,
 pendingComponent: RootPending,
 notFoundComponent: NotFoundComponent,
 errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
 return (
 <html lang="en">
 <head>
 <HeadContent />
 </head>
 <body>
 {children}
 <Scripts />
 </body>
 </html>
 );
}

function RootComponent() {
 const { queryClient } = Route.useRouteContext();
 return (
 <QueryClientProvider client={queryClient}>
 <Outlet />
 <Toaster position="top-right" richColors />
 </QueryClientProvider>
 );
}
