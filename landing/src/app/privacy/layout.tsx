import { AppFooter } from "@/layout/AppFooter";
import { LandingHeader } from "@/layout/LandingHeader";

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="sps-sky2 flex min-h-screen flex-col bg-fixed">
      <LandingHeader variant="solid" />
      <main id="main" className="flex-1">
        {children}
      </main>
      <AppFooter />
    </div>
  );
}
