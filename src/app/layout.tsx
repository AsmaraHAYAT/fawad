import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Healthy Living",
  description: "A simple blog about health and wellness",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <header className="navbar">
          <div className="navbar-left">
            <Image src="/home.jpg" alt="Logo" width={40} height={40} />
            <span className="site-name">Healthy Living</span>
          </div>
          <nav className="navbar-right">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        <main>{children}</main>

        {/* Footer */}
        <footer className="footer">
          <p>Stay Healthy, Stay Happy</p>
        </footer>
      </body>
    </html>
  );
}
