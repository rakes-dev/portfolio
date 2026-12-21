import "./globals.css";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
const sans = Bricolage_Grotesque({ subsets: ["latin"], variable: "--sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--mono" });
export const metadata = { title: "Rakesh Sardar, full-stack developer", description: "Projects, experience and contact details for Rakesh Sardar." };
export default function Layout({ children }) {
  return <html lang="en" className={`${sans.variable} ${mono.variable}`}><body>{children}</body></html>;
}
