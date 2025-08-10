import "./globals.css";

export const metadata = {
  title: "taskforge",
  description: "A simple CRUD app with SQLite and Prisma",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="container mx-auto px-12">{children}</div>
      </body>
    </html>
  );
}
