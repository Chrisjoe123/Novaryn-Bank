import React, { useCallback, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import {PlaidLinkOnSuccess, PlaidLinkOptions, usePlaidLink} from 'react-plaid-link';
import { StyledString } from 'next/dist/build/swc/types';
import { useRouter } from 'next/navigation';
import { createLinkToken, exchangePublicToken } from '@/lib/actions/user.actions';

import Image from 'next/image';

const PlaidLink = ({user,variant}:PlaidLinkProps) => {
    const Router = useRouter();
    
    const [token, setToken] = useState('');

    useEffect(() => {
        const getLinkToken = async () => {
            const data = await createLinkToken(user);

            setToken(data?.linkToken);
        }

        getLinkToken();
    }, [user]);
    
    const onSuccess = useCallback<PlaidLinkOnSuccess>(async (public_token: string) => {
        await exchangePublicToken({
            publicToken: public_token,
            user,
        })

        Router.push('/');
    }, [user])
    


    const config: PlaidLinkOptions = {
        token,onSuccess
    }

    const {open,ready} = usePlaidLink(config);

  return (
    <>
        {variant === 'primary' ? (
            <Button 
            onClick={() => open()}
            disabled={!ready}
            className='plaidlink-primary'>
                Connect Bank
            </Button>
        ): variant === 'ghost' ? (
            <Button onClick={() => open()} variant="ghost" className="flex gap-2 bg-blue-25 dark:bg-card hover:bg-blue-100 dark:hover:bg-white/10 dark:border dark:border-gray-800">
                <Image src="/icons/plus.svg" width={20} height={20} alt="plus" className="dark:invert" />
                <h2 className="text-14 font-semibold text-gray-600 dark:text-white">Connect Bank</h2>
            </Button>
        ):(
            <Button onClick = {() => open()} className="plaidlink-default">
                <Image src = "/icons/connect-bank.svg" alt = "connect bank" width = {24} height = {24} />
                <p className = "text-[16px] font-semibold text-black-2 xl:block">Connect Bank</p>
            </Button>
        )}
    </>
  )
}

export default PlaidLink