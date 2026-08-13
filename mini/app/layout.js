import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <h2>WorkHub</h2>

          <nav>
            <Link href="/">Home</Link>
            <Link href="/employees">Employees</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>

        {children}
      </body>
    </html>
  );
}