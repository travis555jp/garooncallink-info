import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "GaroonCalLink | Garoon予定のGoogleカレンダー同期",
    template: "%s | GaroonCalLink",
  },
  description:
    "Garoonの本人予定を、利用者が指定したGoogleカレンダーへ安全に一方向同期するWindows向けツールです。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "GaroonCalLink",
    description: "Garoon schedules, synchronized safely.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GaroonCalLink",
    description: "Garoon schedules, synchronized safely.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
