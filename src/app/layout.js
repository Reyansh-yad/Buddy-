import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'AI Buddy Learning',
  description:
    'Boost your growth through AI and 3D visual learning. Create smart notes, understand complex topics in simple terms, and learn with interactive visualizations.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-dark-900 text-white">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
