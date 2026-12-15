
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rajshree Sinha | AI, Software & Creative Projects",
  description:
    "Explore Rajshree Sinha's projects, skills, experience, education and certificates across AI, machine learning and software development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
