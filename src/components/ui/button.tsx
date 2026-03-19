'use client'

import { forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap text-apple-base font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apple-blue focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 click-animation font-body',
  {
    variants: {
      variant: {
        default: 'bg-apple-blue text-white rounded-apple hover:bg-apple-blueDark shadow-apple-button hover:shadow-apple-button-hover',
        secondary: 'bg-apple-gray-50 text-apple-gray-800 rounded-apple hover:bg-apple-gray-100 border border-apple-gray-200',
        outline: 'border border-apple-gray-300 bg-transparent rounded-apple hover:bg-apple-gray-50 text-apple-gray-800',
        ghost: 'hover:bg-apple-gray-100 rounded-apple text-apple-gray-800',
        link: 'text-apple-blue underline-offset-4 hover:underline font-body',
        glass: 'glass-card px-6 py-3 text-apple-gray-800 dark:text-apple-gray-100 rounded-apple-xl hover:shadow-glass-hover',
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
