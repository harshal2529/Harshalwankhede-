import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harshal Mohan Wankhede | Cybersecurity Analyst & Certified Ethical Hacker",
  description: "Professional cybersecurity portfolio of Harshal Mohan Wankhede. Certified Ethical Hacker (CEH), Cisco Certified Network Associate (CCNA), and Red Hat Linux Engineer. Specialized in threat detection, penetration testing, and SIEM security logs operations.",
  keywords: [
    "Harshal Mohan Wankhede",
    "Cyber Security Analyst",
    "Ethical Hacker",
    "Penetration Tester",
    "CEH v13",
    "CCNA",
    "Red Hat Enterprise Linux",
    "Wazuh SIEM",
    "Pune Security Engineer"
  ],
  authors: [{ name: "Harshal Mohan Wankhede" }],
  openGraph: {
    title: "Harshal Mohan Wankhede | Cybersecurity Portfolio",
    description: "Cybersecurity Analyst & Certified Ethical Hacker portfolio.",
    url: "https://harshalwankhede.io",
    siteName: "Harshal Wankhede Portfolio",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased dark">
      <body className="min-h-full flex flex-col bg-cyber-bg text-gray-200">
        {children}
      </body>
    </html>
  );
}
