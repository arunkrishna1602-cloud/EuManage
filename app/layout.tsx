import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduManage | Education Management",
  description: "A central platform for managing academic and administrative activities."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
