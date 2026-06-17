import Header from "@/components/Header";
import React from "react";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <div className="bg-mesh" />
      <Header />
      <main style={{ flex: 1 }}>{children}</main>
      <footer className="footer">
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary hero-cta"
        >
          Built for Digital Heroes
        </a>
        <p style={{ marginTop: 16 }}>
          Built with Next.js &amp; qrcode.react — Generate QR codes instantly
        </p>
      </footer>
    </>
  );
};

export default HomeLayout;