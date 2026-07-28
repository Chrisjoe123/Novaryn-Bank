import BankCard from '@/components/banking/BankCard'
import HeaderBox from '@/components/shared/HeaderBox'
import NoBankState from '@/components/banking/NoBankState'
import { getAccounts } from '@/lib/actions/bank.actions'
import { getLoggedInUser } from '@/lib/actions/user.actions'
import React from 'react'

const MyBanks = async () => {
  const loggedIn = await getLoggedInUser();
  const accounts = await getAccounts({userId: loggedIn?.userId})
  const accountsData = accounts?.data ?? [];
  const hasNoBanks = !accounts || accountsData.length === 0;

  return (
    <section className="flex">
      <div className="my-banks">
        <HeaderBox
          title="My Bank Accounts"
          subtext="Manage your bank accounts and transactions efficiently"
        />
        {hasNoBanks ? (
          <NoBankState
            user={loggedIn}
            title="No Bank Accounts Found"
            subtext="You haven't linked any bank accounts yet. Connect your first bank to get started."
          />
        ) : (
          <div className="space-y-4">
            <h2 className="header-2">
              Your Cards
            </h2>
            <div className="flex flex-wrap gap-6">
              {accountsData.map((a: Account) => (
                <BankCard
                  key={a.id}
                  account={a}
                  userName={loggedIn?.firstName}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default MyBanks