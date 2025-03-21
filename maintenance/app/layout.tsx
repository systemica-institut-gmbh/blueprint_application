import "../styles/globals.css";

export const metadata = {
  title: 'Maintenance Application',
  description: 'Maintenance Application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
