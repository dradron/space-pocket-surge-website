import type { Metadata } from "next";
import { ErrorScreen } from "@/components/grouped-ui/ErrorScreen";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <ErrorScreen
      code="404"
      title="Lost in space."
      body="This page drifted out of range. Head back to the hangar and pick a ship."
    />
  );
}
