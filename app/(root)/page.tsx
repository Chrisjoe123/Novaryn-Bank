import HeaderBox from '@/components/shared/HeaderBox'
import TotalBalanceBox from '@/components/banking/TotalBalanceBox'
import RightSidebar from '@/components/banking/RightSidebar'
import NoBankState from '@/components/banking/NoBankState'
import { getLoggedInUser } from '@/lib/actions/user.actions'
import { getAccount, getAccounts } from '@/lib/actions/bank.actions'
import RecentTransactions from '@/components/transactions/RecentTransactions'

const Home = async ({searchParams}: SearchParamProps) => {
    const {id, page} = await searchParams;
    const currentpage = Number(page as string) || 1;
    const loggedIn = await getLoggedInUser();
    const account = await getAccounts({ userId: loggedIn?.userId })

    const accounts = account;
    const accountsData = accounts?.data ?? [];
    const hasNoBanks = !accounts || accountsData.length === 0;

    if (hasNoBanks) {
      return (
        <section className="home">
          <div className="home-content">
            <header className="home-header">
              <HeaderBox
                type="greeting"
                title="Welcome"
                user={`${loggedIn?.firstName} ${loggedIn?.lastName}` || 'Guest'}
                subtext="Access and manage your account and transactions efficiently"
              />
            </header>
            <NoBankState user={loggedIn} />
          </div>
          <RightSidebar
            user={loggedIn}
            transactions={[]}
            banks={[]}
          />
        </section>
      );
    }

    const appwriteItemId = (id as string) || accountsData[0]?.appwriteItemId;
    const accountDetails = appwriteItemId ? await getAccount({ appwriteItemId }) : null;

  return (
    <section className="home">
        <div className="home-content">
            <header className="home-header">
                <HeaderBox
                    type="greeting"
                    title="Welcome"
                    user= {`${loggedIn?.firstName} ${loggedIn?.lastName}`|| 'Guest'}
                    subtext="Access and manage your account and transactions efficiently"
                />

                <TotalBalanceBox
                    accounts={accountsData}
                    totalBanks={accounts?.totalBanks}
                    totalCurrentBalance={accounts?.totalCurrentBalance}
                />
            </header>
            <RecentTransactions
                accounts = {accountsData}
                transactions= {accountDetails?.transactions}
                appwriteItemId={appwriteItemId}
                page = {currentpage}
            />
        </div>

        <RightSidebar 
            user = {loggedIn}
            transactions= {accountDetails?.transactions}
            banks= {accountsData?.slice(0,2)}
        />
    </section>
  )
}

export default Home