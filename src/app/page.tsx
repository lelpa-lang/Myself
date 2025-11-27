import Link from "next/link";
import Image from "next/image";           
import { Button } from "@/components/ui/button";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-green-500 text-gray-900 p-6">

        {/* Navigation */}
        <nav className="flex gap-4 mb-8">
          <Button asChild><Link href="/">Home</Link></Button>
          <Button asChild><Link href="/about">About</Link></Button>
          <Button asChild><Link href="/education">Education</Link></Button>
          <Button asChild><Link href="/hobbies">hobbies</Link></Button>
          <Button asChild><Link href="/contact">Contact</Link></Button>      
        </nav>

        {/* Home Page Background Section */}
        <main className="flex flex-col items-center justify-center min-h-[70vh]min-h-screen bg-white text-gray-800 p-6 border">
          <h1 className="text-5xl font-bold mb-6">Welcome to My Portfolio</h1>
          <h2 className="text-lg mb-6">Explore my projects and learn more about me!</h2>

    
          <Image
            src="/pogi.jpg"          
            width={300}
            height={500}
            alt="Profile Picture"
            className="rounded-lg shadow-md border-2 border-gray-300"
          />
        </main>

        {/* Render other pages */}
        {children}

      </body>
    </html>
  );
}