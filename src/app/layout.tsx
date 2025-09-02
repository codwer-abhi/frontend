import './globals.css';
import Providers from '@/components/Providers';

export const metadata = {
  title: 'Shiksharth LMS',
  description: 'The ultimate platform connecting students, colleges, freelancers, and companies for seamless collaboration and growth.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
