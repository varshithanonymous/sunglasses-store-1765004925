
        import './globals.css';
        import Navbar from '../components/Navbar';
        export const metadata = { 
            title: "Boost Conversions for Your Online Sunglasses Store with Mobile-First and AI Strategies", 
            description: "Learn how to optimize your online sunglasses store with mobile-first design, AI-powered personalization, and virtual try-on features to increase conversions and revenue." 
        };
        export default function RootLayout({ children }) {
            return (
                <html lang="en">
                    <body>
                        <Navbar />
                        {children}
                    </body>
                </html>
            );
        }
        