import { AppFooter } from "@/layout/AppFooter";
import { LandingHeader } from "@/layout/LandingHeader";

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col">
      {/* The header floats over the hero's sky; the hero adds top padding for it. */}
      <LandingHeader variant="overlay" />
      {children}
      <AppFooter />
    </div>
  );
}
