'use client'

import Image from 'next/image'
import PlaidLink from './PlaidLink'

interface NoBankStateProps {
  user: User
  title?: string
  subtext?: string
}

const NoBankState = ({ user, title, subtext }: NoBankStateProps) => {
  return (
    <div className="no-bank-state">
      {/* Glow orb background */}
      <div className="no-bank-glow" />

      {/* Bank illustration */}
      <div className="no-bank-icon-wrapper">
        <div className="no-bank-icon-ring">
          <Image
            src="/icons/connect-bank.svg"
            alt="No bank connected"
            width={80}
            height={80}
            className="no-bank-icon"
          />
        </div>
      </div>

      {/* Text content */}
      <div className="no-bank-text">
        <h2 className="no-bank-title">
          {title ?? 'No Bank Linked Yet'}
        </h2>
        <p className="no-bank-subtitle">
          {subtext ?? (
            <>
              You haven&apos;t connected any bank account yet.
              <br />
              Link your first bank to start tracking your finances.
            </>
          )}
        </p>
      </div>

      {/* CTA */}
      <div className="no-bank-cta">
        <PlaidLink user={user} variant="primary" />
      </div>
    </div>
  )
}

export default NoBankState
