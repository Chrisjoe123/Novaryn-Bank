'use client'

import { sidebarLinks } from '@/constants'
import Link from 'next/link'
import Image from 'next/image'
import React, { useState } from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils';
import Footer from './Footer'
import PlaidLink from '@/components/banking/PlaidLink'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

const TRANSFER_ROUTE = '/payment-transfer';

const SideBar = ({ user, hasBank }: SiderbarProps) => {
  const pathname = usePathname();
  const [showWarning, setShowWarning] = useState(false);

  const handleLockedClick = () => {
    setShowWarning(true);
    setTimeout(() => setShowWarning(false), 3500);
  };

  return (
    <div>
      <section className="sidebar">
        <nav className="flex flex-col gap-4">
          <Link href="/" className="mb-12 cursor-pointer flex items-center gap-2 md:px-3 2xl:px-4">
            <Image
              src="/icons/LogoOnly.svg"
              width={60}
              height={60}
              alt="Novaryn Bank"
              className="size-[60px] max-xl:size-14"
            />
            <h1 className="sidebar-logo">Novaryn Bank</h1>
          </Link>

          {sidebarLinks.map((item) => {
            const isActive = pathname === item.route || pathname.startsWith(`${item.route}/`);
            const isTransfer = item.route === TRANSFER_ROUTE;
            const isLocked = isTransfer && !hasBank;

            if (isLocked) {
              return (
                <button
                  key={item.label}
                  onClick={handleLockedClick}
                  className={cn('sidebar-link opacity-40 cursor-not-allowed select-none w-full text-left')}
                >
                  <div className="relative size-6">
                    <Image src={item.imgURL} alt={item.label} fill />
                  </div>
                  <p className="sidebar-label">{item.label}</p>
                </button>
              );
            }

            return (
              <Link
                href={item.route}
                key={item.label}
                className={cn('sidebar-link', { 'bg-bank-gradient': isActive })}
              >
                <div className="relative size-6">
                  <Image src={item.imgURL} alt={item.label} fill className={cn({
                    'brightness-[3] invert-0': isActive
                  })} />
                </div>
                <p className={cn('sidebar-label', { '!text-white': isActive })}>
                  {item.label}
                </p>
              </Link>
            );
          })}

          <PlaidLink user={user} />
        </nav>

        {/* No-bank warning toast */}
        {showWarning && (
          <div className="sidebar-no-bank-toast">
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
          <div className="px-4 xl:px-6">
             <ThemeToggle textClassName="text-14 font-medium text-gray-600 dark:text-white max-xl:hidden" />
          </div>
          <Footer user={user} />
        </div>
      </section>
    </div>
  )
}

export default SideBar