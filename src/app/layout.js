import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import AgeGate from "@/components/AgeGate";
import AuthProvider from "@/components/AuthProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
    variable: "--font-jakarta",
    subsets: ["latin"],
});

export const metadata = {
    title: "Bramingham Barely | Luxury Creator Agency",
    description: "The premier British agency for elite digital creators.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${plusJakartaSans.variable} antialiased pt-20`}>
                <AuthProvider>
                    <AgeGate />
                    <Navigation />
                    {children}
                </AuthProvider>
            </body>
        </html>
    );
}
