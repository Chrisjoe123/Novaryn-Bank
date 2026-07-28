'use client'

import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetTrigger,
    SheetTitle
} from "@/components/ui/sheet"
import { sidebarLinks } from "@/constants"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"
import Footer from "@/components/navigation/Footer"
import PlaidLink from "@/components/banking/PlaidLink"
import { useState } from "react"
import { ThemeToggle } from "@/components/ui/ThemeToggle"

const TRANSFER_ROUTE = '/payment-transfer';

const MobileNav = ({ user, hasBank }: MobileNavProps) => {
    const pathname = usePathname();
    const [showWarning, setShowWarning] = useState(false);

    const handleLockedClick = () => {
        setShowWarning(true);
        setTimeout(() => setShowWarning(false), 3500);
    };

    return (
        <section className="w-full max-w-[264px]">
            <Sheet>
                <SheetTrigger>
                    <Image
                        src="/icons/hamburger.svg"
                        alt="menu"
                        width={30}
                        height={30}
                        className="cursor-pointer"
                    />
                </SheetTrigger>
                <SheetContent side="left" className="border-none bg-white">
                    <SheetTitle className="sr-only">Navigation</SheetTitle>
                    <Link href="/" className="cursor-pointer flex items-center gap-1 px-6 pt-10"  >
                        <Image
                            src="/icons/LogoOnly.svg"
                            width={30}
                            height={30}
                            alt="Novaryn Bank"
                        />
                        <h1 className="text-26 font-ibm-plex-serif font-bold text-black-1">Novaryn Bank</h1>
                    </Link>
                    <div className="mobilenav-sheet">
                        <SheetClose asChild>
                            <nav className="flex h-full flex-col gap-6 pt-16 text-white">
                                {sidebarLinks.map((item) => {
                                    const isActive = pathname === item.route || pathname.startsWith(`${item.route}/`);
                                    const isTransfer = item.route === TRANSFER_ROUTE;
                                    const isLocked = isTransfer && !hasBank;

                                    if (isLocked) {
                                        return (
                                            <button
                                                key={item.route}
                                                onClick={handleLockedClick}
                                                className="mobilenav-sheet_close w-full opacity-40 cursor-not-allowed text-left"
                                            >
                                                <Image
                                                    src={item.imgURL}
                                                    alt={item.label}
                                                    width={24}
                                                    height={24}
                                                />
                                                <p className="text-18 font-semibold text-black-2">
                                                    {item.label}
                                                </p>
                                            </button>
                                        );
                                    }

                                    return (
                                        <SheetClose asChild key={item.route}>
                                            <Link
                                                href={item.route}
                                                key={item.label}
                                                className={cn('mobilenav-sheet_close w-full', { 'bg-bank-gradient': isActive })}
                                            >
                                                <Image
                                                    src={item.imgURL}
                                                    alt={item.label}
                                                    width={24}
                                                    height={24}
                                                    className={cn({ 'brightness-[3] invert-0': isActive })}
                                                />
                                                <p className={cn('text-18 font-semibold text-black-2', { 'text-white': isActive })}>
                                                    {item.label}
                                                </p>
                                            </Link>
                                        </SheetClose>
                                    );
                                })}
                            </nav>
                        </SheetClose>
                        {/* No-bank warning */}
                        {showWarning && (
                            <div className="sidebar-no-bank-toast" style={{ bottom: '5rem' }}>
                                <div className="sidebar-no-bank-toast-icon">
                                    <Image src="/icons/connect-bank.svg" alt="no bank" width={18} height={18} />
                                </div>
                                <div>
                                    <p className="sidebar-no-bank-toast-title">No bank connected</p>
                                    <p className="sidebar-no-bank-toast-sub">Link a bank account to transfer funds.</p>
                                </div>
                            </div>
                        )}

                        <div className="mt-auto flex flex-col gap-4">
                            <div className="px-6">
                                <ThemeToggle />
                            </div>
                            <Footer user={user} type="mobile" />
                        </div>
                    </div>
                </SheetContent>
            </Sheet>
        </section>
    )
}

export default MobileNav