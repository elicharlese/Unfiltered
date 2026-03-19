'use client'

import React, { useState } from 'react'
import { useSolanaWallet } from '@/contexts/SolanaWalletContext'
import { motion } from 'framer-motion'

interface SolanaPaymentFormProps {
  amount: number
  recipient?: string
  onSuccess?: (signature: string) => void
  onError?: (error: Error) => void
  className?: string
}

export default function SolanaPaymentForm({ 
  amount, 
  recipient = '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM', // Default recipient wallet
  onSuccess, 
  onError,
  className = ''
}: SolanaPaymentFormProps) {
  const { connected, publicKey, sendPayment } = useSolanaWallet()
  const [isLoading, setIsLoading] = useState(false)
  const [signature, setSignature] = useState<string | null>(null)

  const handlePayment = async () => {
    if (!connected || !publicKey) {
      onError?.(new Error('Please connect your wallet first'))
      return
    }

    setIsLoading(true)
    setSignature(null)

    try {
      const txSignature = await sendPayment(recipient, amount)
      setSignature(txSignature)
      onSuccess?.(txSignature)
    } catch (error) {
      onError?.(error as Error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!connected) {
    return (
      <div className={`p-6 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg ${className}`}>
        <div className="text-center">
          <div className="text-yellow-600 dark:text-yellow-400 mb-2">
            <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
            Connect Wallet Required
          </h3>
          <p className="text-yellow-700 dark:text-yellow-300 text-sm">
            Please connect your Solana wallet to proceed with the payment.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg ${className}`}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Solana Payment
          </h3>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {amount} SOL
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">From:</span>
            <span className="text-gray-900 dark:text-white font-mono">
              {publicKey ? `${publicKey.toString().slice(0, 8)}...${publicKey.toString().slice(-8)}` : 'N/A'}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">To:</span>
            <span className="text-gray-900 dark:text-white font-mono">
              {recipient.slice(0, 8)}...{recipient.slice(-8)}
            </span>
          </div>
        </div>

        {signature && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"
          >
            <div className="flex items-center space-x-2 text-green-700 dark:text-green-300">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-medium">Payment Successful!</span>
            </div>
            <div className="mt-2 text-xs text-green-600 dark:text-green-400 font-mono">
              Signature: {signature.slice(0, 16)}...{signature.slice(-16)}
            </div>
          </motion.div>
        )}

        <button
          onClick={handlePayment}
          disabled={isLoading || !!signature}
          className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          {isLoading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Processing...</span>
            </div>
          ) : signature ? (
            'Payment Completed'
          ) : (
            `Pay ${amount} SOL`
          )}
        </button>

        <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
          Powered by Solana blockchain
        </div>
      </div>
    </div>
  )
}
