// src/app/layout.tsx
import "./globals.css";

export const metadata = {
  title: "Eco Laser Management",
  description: "Enterprise Operations Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* antialiased makes text look sharp and professional */}
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
