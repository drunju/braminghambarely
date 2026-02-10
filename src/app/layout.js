import { Plus_Jakarta_Sans, Permanent_Marker } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Preloader from "@/components/Preloader";
import AuthProvider from "@/components/AuthProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
    variable: "--font-jakarta",
    subsets: ["latin"],
});

const permanentMarker = Permanent_Marker({
    weight: "400",
    variable: "--font-marker",
    subsets: ["latin"],
});

export const metadata = {
    title: "Bramingham Barely | Luxury Creator Agency",
    description: "The premier British agency for elite digital creators.",
    icons: {
        icon: "/logo.png",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${plusJakartaSans.variable} ${permanentMarker.variable} antialiased pt-20`}>
                <AuthProvider>
                    <Preloader />
                    <Navigation />
                    {children}
                </AuthProvider>
            </body>
        </html>
    );
}
