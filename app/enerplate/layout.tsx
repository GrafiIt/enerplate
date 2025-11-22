import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import "./enerplate.css";
import { EnerplateLangProvider } from "./context/lang-context";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Enerplate - Future of Hydrogen Energy",
  description: "Carbon composite bipolar plates for hydrogen fuel cells.",
};

export default function EnerplateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`enerplate-app ${inter.className} bg-white text-slate-800`}>
      <EnerplateLangProvider>
        {children}
      </EnerplateLangProvider>
    </div>
  );
}
