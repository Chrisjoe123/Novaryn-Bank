import MobileNav from "@/components/navigation/MobileNav";
import SideBar from "@/components/navigation/SideBar"
import { getAccounts } from "@/lib/actions/bank.actions";
import { getLoggedInUser } from "@/lib/actions/user.actions";
import Image from "next/image";
import { redirect } from "next/navigation";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {

  const LoggedIn = await getLoggedInUser();

  if(!LoggedIn) redirect('/sign-in');

  const accounts = await getAccounts({ userId: LoggedIn.userId });
  const hasBank = (accounts?.data?.length ?? 0) > 0;

  return (
    <main className="flex h-screen w-full font-inter">
      <SideBar user={LoggedIn} hasBank={hasBank} />

      <div className="flex size-full flex-col">
        <div className="root-layout">
          <Image src="/icons/LogoOnly.svg" width={30} height={30} alt="logo" />
          <div>
            <MobileNav user={LoggedIn} hasBank={hasBank} />
          </div>
        </div>
        {children}
      </div>
    </main>
  );
}

