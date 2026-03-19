'use client'

import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/50 hover:scale-105 active:scale-95',
        secondary: 'bg-white/10 dark:bg-black/20 text-gray-900 dark:text-white border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-black/30',
        outline: 'border border-gray-200 dark:border-gray-700 bg-white/5 dark:bg-black/10 hover:bg-white/10 dark:hover:bg-black/20 text-gray-900 dark:text-white',
        ghost: 'hover:bg-white/10 dark:hover:bg-black/20 text-gray-900 dark:text-white hover:scale-105',
        link: 'text-blue-600 dark:text-blue-400 underline-offset-4 hover:underline',
        glass: 'glass-card px-6 py-3 text-gray-900 dark:text-white hover:shadow-xl hover:shadow-blue-500/20',
      },
      buttonSize: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-full px-3',
        lg: 'h-12 rounded-full px-8',
        xl: 'h-14 rounded-full px-10 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      buttonSize: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, buttonSize, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, buttonSize, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
