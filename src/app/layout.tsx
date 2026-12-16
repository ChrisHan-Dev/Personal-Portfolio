import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { PROFILE } from "@/data/portfolio";

const reagaVintage = localFont({
  src: "../../public/fonts/ReagaVintage-Regular.otf",
  weight: "400",
  style: "normal",
  variable: "--font-reaga-vintage",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PROFILE.name} (${PROFILE.alias}) — Proof-of-Work Engineering Portfolio`,
  description:
    "Mechatronics, Robotics & Automation Engineer specializing in ROS 2/Gazebo simulation, mechanical CAD/DFM, multi-site warehouse robotics, and AI-assisted workflow tooling.",
  keywords: [
    "Han To Phong",
    "Chris Han",
    "Mechatronics Engineer",
    "Robotics Engineer",
    "ROS 2",
    "Gazebo",
    "Digital Twin",
    "SolidWorks",
    "Symbotic",
    "Automation",
  ],
  openGraph: {
    title: `${PROFILE.name} — Mechatronics, Robotics & Automation Engineer`,
    description:
      "Proof-of-work portfolio spanning ROS 2/Gazebo factory simulation, Cloud GUI workflow tooling, SolidWorks machinery CAD, and multi-site warehouse robotics.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${reagaVintage.variable}`}>
      <body className="min-h-screen bg-[#0A0A0A] text-[#FFFFFF] antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
