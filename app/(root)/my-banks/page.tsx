import HeaderBox from '@/components/HeaderBox'
import React from 'react'

const MyBanks = () => {
  return (
    <section className = 'flex'>
      <div className= "my-banks-2">
        <HeaderBox
          title="My Bank Accounts"
          subtext="Manage your bank accounts and transactions efficiently"
        />
        

      </div>
    </section>
  )
}

export default MyBanks