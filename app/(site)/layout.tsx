import { Header, Announcement } from "@/components/header";
import { Footer } from "@/components/shared";
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Announcement />
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
