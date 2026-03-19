'use client'

import React, { createContext, useContext, useCallback, useMemo, ReactNode } from 'react'
import { Connection, PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL } from '@solana/web3.js'
import { useWallet, WalletContextState } from '@solana/wallet-adapter-react'
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base'

interface SolanaWalletContextType extends WalletContextState {
  connection: Connection
  sendPayment: (recipient: string, amount: number) => Promise<string | null>
  getBalance: () => Promise<number>
  formatSol: (lamports: number) => string
}

const SolanaWalletContext = createContext<SolanaWalletContextType | null>(null)

const SOLANA_RPC_URL = process.env.NEXT_PUBLIC_SOLANA_RPC_URL || 'https://api.devnet.solana.com'
const NETWORK = WalletAdapterNetwork.Devnet

export function SolanaWalletProvider({ children }: { children: ReactNode }) {
  const connection = useMemo(() => new Connection(SOLANA_RPC_URL), [])
  const wallet = useWallet()

  const sendPayment = useCallback(async (recipient: string, amount: number): Promise<string | null> => {
    if (!wallet.publicKey || !wallet.signTransaction) {
      throw new Error('Wallet not connected')
    }

    try {
      const recipientPubkey = new PublicKey(recipient)
      const lamports = amount * LAMPORTS_PER_SOL

      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: wallet.publicKey,
          toPubkey: recipientPubkey,
          lamports,
        })
      )

      const { blockhash } = await connection.getLatestBlockhash()
      transaction.recentBlockhash = blockhash
      transaction.feePayer = wallet.publicKey

      const signedTransaction = await wallet.signTransaction(transaction)
      const signature = await connection.sendRawTransaction(signedTransaction.serialize())

      await connection.confirmTransaction(signature, 'confirmed')
      return signature
    } catch (error) {
      console.error('Payment error:', error)
      throw error
    }
  }, [wallet, connection])

  const getBalance = useCallback(async (): Promise<number> => {
    if (!wallet.publicKey) return 0

    try {
      const balance = await connection.getBalance(wallet.publicKey)
      return balance / LAMPORTS_PER_SOL
    } catch (error) {
      console.error('Balance error:', error)
      return 0
    }
  }, [wallet, connection])

  const formatSol = useCallback((lamports: number): string => {
    return (lamports / LAMPORTS_PER_SOL).toFixed(4)
  }, [])

  const value: SolanaWalletContextType = {
    ...wallet,
    connection,
    sendPayment,
    getBalance,
    formatSol,
  }

  return (
    <SolanaWalletContext.Provider value={value}>
      {children}
    </SolanaWalletContext.Provider>
  )
}

export function useSolanaWallet(): SolanaWalletContextType {
  const context = useContext(SolanaWalletContext)
  if (!context) {
    throw new Error('useSolanaWallet must be used within a SolanaWalletProvider')
  }
  return context
}
