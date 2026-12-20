import type { Metadata } from "next";
import { SiteLayout } from "@/components/layout/site-layout";
import { ThemeProvider } from "@/components/theme/theme-context";
import "./globals.css";
import MotionProvider from "./motion-provider";

export const metadata: Metadata = {
  title: "Meeting Brief — резюме встреч",
  description: "Превращайте расшифровки встреч в краткие резюме и список задач.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <MotionProvider>
          <ThemeProvider>
            <SiteLayout>{children}</SiteLayout>
          </ThemeProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
