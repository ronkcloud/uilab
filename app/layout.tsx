import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "shadcn-lab",
  description: "pg",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // <html lang="en">
    <html lang="en" className="dark" style={{ colorScheme: 'dark' }}>
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
