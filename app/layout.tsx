import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = "https://www.sqlflow.studio";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "SQL Query Visualizer | Learn SQL Visually",
  description:
    "Learn SQL faster with step-by-step visual execution. See how SELECT, JOIN, WHERE, GROUP BY, HAVING and ORDER BY transform your data.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SQL Query Visualizer | Learn SQL Visually",
    description:
      "Understand SQL execution with interactive, step-by-step data transformations.",
    url: "/",
    siteName: "SQL Query Visualizer",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SQL Query Visualizer | Learn SQL Visually",
    description:
      "Understand SQL execution with interactive, step-by-step data transformations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
