import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "./components/NavBar/NavBar";


export const metadata = {
  title: "Mo blog",
  description: "this blog for learning programing",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <NavBar />
        <main className="main">{children}</main>
      </body>
    </html>
  );
}
