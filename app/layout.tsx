import "./globals.css";
import NavBar from "@/components/NavBar";

export const metadata = {
  title: "E-Commerce Frontend",
  description: "Next.js frontend for e-commerce system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-black">
        <NavBar />
        <main className="mx-auto max-w-6xl p-6">{children}</main>
      </body>
    </html>
  );
}