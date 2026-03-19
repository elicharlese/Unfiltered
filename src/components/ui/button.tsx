'use client'

import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap text-apple-base font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 click-animation font-body',
  {
    variants: {
      variant: {
        default: 'bg-green-600 text-white rounded-apple hover:bg-green-700 shadow-apple-button hover:shadow-apple-button-hover',
        secondary: 'bg-gray-100 text-gray-800 rounded-apple hover:bg-gray-200 border border-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600',
        outline: 'border border-gray-300 bg-transparent rounded-apple hover:bg-gray-50 text-gray-800 dark:border-gray-600 dark:text-gray-100 dark:hover:bg-gray-800',
        ghost: 'hover:bg-gray-100 rounded-apple text-gray-800 dark:hover:bg-gray-800 dark:text-gray-100',
        link: 'text-green-600 underline-offset-4 hover:underline font-body dark:text-green-400',
        glass: 'glass-card px-6 py-3 text-gray-800 dark:text-gray-100 rounded-apple-xl hover:shadow-glass-hover',
        apple: 'bg-black text-white rounded-apple hover:bg-gray-900 shadow-apple hover:shadow-apple-lg',
      },
      size: {
        default: 'h-10 px-6 py-2',
        sm: 'h-8 px-4 py-1.5 text-apple-sm',
        lg: 'h-12 px-8 py-3 text-apple-lg',
        xl: 'h-14 px-10 py-4 text-apple-xl',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
