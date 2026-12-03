import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import "./admin.css";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Elite Guards Admin" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: LayoutProps<"/secured/admin">) {
  return (
    <div className="admin-root flex min-h-dvh flex-col">
      {children}
      <Toaster richColors position="top-right" />
    </div>
  );
}
