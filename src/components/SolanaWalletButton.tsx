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
      <div className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 font-medium">
        Connecting...
      </div>
    )
  }

  if (connected && walletInfo) {
    return (
      <div className="flex items-center space-x-3 px-4 py-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            {walletInfo.shortAddress}
          </span>
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {walletInfo.balance} SOL
        </div>
      </div>
    )
  }

  return (
    <WalletMultiButton 
      className="!bg-gradient-to-r !from-purple-600 !to-blue-600 !text-white !font-medium !px-4 !py-2 !rounded-lg !hover:from-purple-700 !hover:to-blue-700 !transition-all !duration-200"
    />
  )
}
