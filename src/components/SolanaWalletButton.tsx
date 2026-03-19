'use client'

import React, { useMemo } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { useSolanaWallet } from '@/contexts/SolanaWalletContext'

export default function SolanaWalletButton() {
  const { publicKey, connected, connecting } = useWallet()
  const { getBalance } = useSolanaWallet()
  const [balance, setBalance] = React.useState<number>(0)

  React.useEffect(() => {
    if (connected) {
      getBalance().then(setBalance)
    }
  }, [connected, getBalance])

  const walletInfo = useMemo(() => {
    if (!publicKey) return null
    
    const address = publicKey.toString()
    const shortAddress = `${address.slice(0, 4)}...${address.slice(-4)}`
    
    return {
      address,
      shortAddress,
      balance,
    }
  }, [publicKey, balance])

  if (connecting) {
    return (
      <div className="px-4 py-2 bg-muted text-muted-foreground font-medium">
        Connecting...
      </div>
    )
  }

  if (connected && walletInfo) {
    return (
      <div className="flex items-center space-x-3 px-4 py-2 bg-card border border-border rounded-lg">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-primary rounded-full"></div>
          <span className="text-sm font-medium text-foreground">
            {walletInfo.shortAddress}
          </span>
        </div>
        <div className="text-sm text-muted-foreground">
          {walletInfo.balance} SOL
        </div>
      </div>
    )
  }

  return (
    <WalletMultiButton 
      className="!bg-primary !text-primary-foreground !font-medium !px-4 !py-2 !rounded-lg !hover:bg-primary/90 !transition-all !duration-200"
    />
  )
}
