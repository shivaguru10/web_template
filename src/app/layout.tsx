import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Blitz Furniture | Furniture Store",
  description:
    "Shop sofas, beds, dining sets, wardrobes, office furniture, decor and lighting at Blitz Furniture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body
        className="flex min-h-full flex-col antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
