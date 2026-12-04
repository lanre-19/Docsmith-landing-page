import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Docsmith — Keep product decisions connected to the work",
  description:
    "Docsmith turns meeting decisions into proposed documentation updates and actionable engineering tasks for teams to review and approve.",
  openGraph: {
    title: "Docsmith — Keep product decisions connected to the work",
    description:
      "Turn meeting decisions into proposed documentation updates and actionable engineering tasks, ready for your team to review.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Docsmith — Keep product decisions connected to the work",
    description:
      "Proposed documentation updates and engineering tasks, ready for team review.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
