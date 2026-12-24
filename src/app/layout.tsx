import { Outlet, useAmazingMeta } from "@amazing-router/react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { ScrollToHash } from "@/components/scroll-to-hash";

export default function Layout() {
 const { title, description } = useAmazingMeta();

 return (
  <div className="bg-background">
   <title>{title}</title>
   <meta name="description" content={description} />
   <div className="font-sans antialiased bg-background text-foreground">
    <ScrollToHash />
    <Outlet />
    {process.env.NODE_ENV === "production" && (
     <>
      <Analytics />
      <SpeedInsights />
     </>
    )}
   </div>
  </div>
 );
}
