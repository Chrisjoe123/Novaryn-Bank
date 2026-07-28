import Image from 'next/image';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <main className="flex min-h-screen w-full justify-between font-inter">
        {children}
        <div className="auth-asset relative h-screen w-full">
          <Image 
            src="/icons/HeroImage.png"
            alt="Auth Image"
            fill
            className="object-cover dark:hidden"
          />
          <Image 
            src="/icons/HeroImage-DarkMode.png"
            alt="Auth Image Dark"
            fill
            className="object-cover hidden dark:block"
          />
        </div>
    </main>
  )
}
