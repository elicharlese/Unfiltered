'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export interface CartItem {
  id: string
  name: string
  price: number
  description: string
  duration?: number
  quantity: number
}

export interface ScheduledItem {
  id: string
  cartItemId: string
  itemName: string
  scheduledDate: string
  scheduledTime: string
  customerNotes?: string
  status: 'scheduled' | 'completed' | 'cancelled'
}

export interface Order {
  id: string
  orderNumber: string
  items: CartItem[]
  scheduledItems: ScheduledItem[]
  customerName: string
  customerEmail: string
  customerPhone: string
  totalAmount: number
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  createdAt: string
  updatedAt: string
}

interface ECommerceContextType {
  // Cart operations
  cart: CartItem[]
  addToCart: (item: Omit<CartItem, 'quantity'>) => void
  removeFromCart: (itemId: string) => void
  updateCartQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  cartTotal: () => number

  // Checkout & Orders
  orders: Order[]
  createOrder: (customerInfo: {
    name: string
    email: string
    phone: string
  }, scheduledItems: ScheduledItem[]) => Order
  getOrderById: (orderId: string) => Order | undefined
  updateOrderStatus: (orderId: string, status: Order['status']) => void

  // Schedules
  schedules: ScheduledItem[]
  addSchedule: (schedule: ScheduledItem) => void
  updateSchedule: (scheduleId: string, updates: Partial<ScheduledItem>) => void
  removeSchedule: (scheduleId: string) => void
  getSchedulesByOrder: (orderId: string) => ScheduledItem[]
}

const ECommerceContext = createContext<ECommerceContextType | undefined>(undefined)

export const ECommerceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [schedules, setSchedules] = useState<ScheduledItem[]>([])

  // Load from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('unfiltered_cart')
    const savedOrders = localStorage.getItem('unfiltered_orders')
    const savedSchedules = localStorage.getItem('unfiltered_schedules')

    if (savedCart) setCart(JSON.parse(savedCart))
    if (savedOrders) setOrders(JSON.parse(savedOrders))
    if (savedSchedules) setSchedules(JSON.parse(savedSchedules))
  }, [])

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('unfiltered_cart', JSON.stringify(cart))
  }, [cart])

  // Save orders to localStorage
  useEffect(() => {
    localStorage.setItem('unfiltered_orders', JSON.stringify(orders))
  }, [orders])

  // Save schedules to localStorage
  useEffect(() => {
    localStorage.setItem('unfiltered_schedules', JSON.stringify(schedules))
  }, [schedules])

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((i) => i.id === item.id)
      if (existingItem) {
        return prevCart.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...prevCart, { ...item, quantity: 1 }]
    })
  }

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId))
  }

  const updateCartQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId)
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === itemId ? { ...item, quantity } : item
        )
      )
    }
  }

  const clearCart = () => {
    setCart([])
  }

  const cartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const createOrder = (
    customerInfo: { name: string; email: string; phone: string },
    scheduledItems: ScheduledItem[]
  ): Order => {
    const orderId = `ORD-${Date.now()}`
    const order: Order = {
      id: orderId,
      orderNumber: `#${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
      items: cart,
      scheduledItems,
      customerName: customerInfo.name,
      customerEmail: customerInfo.email,
      customerPhone: customerInfo.phone,
      totalAmount: cartTotal(),
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    setOrders((prevOrders) => [...prevOrders, order])
    setSchedules((prevSchedules) => [...prevSchedules, ...scheduledItems])
    clearCart()

    return order
  }

  const getOrderById = (orderId: string): Order | undefined => {
    return orders.find((order) => order.id === orderId)
  }

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId
          ? { ...order, status, updatedAt: new Date().toISOString() }
          : order
      )
    )
  }

  const addSchedule = (schedule: ScheduledItem) => {
    setSchedules((prevSchedules) => [...prevSchedules, schedule])
  }

  const updateSchedule = (scheduleId: string, updates: Partial<ScheduledItem>) => {
    setSchedules((prevSchedules) =>
      prevSchedules.map((schedule) =>
        schedule.id === scheduleId ? { ...schedule, ...updates } : schedule
      )
    )
  }

  const removeSchedule = (scheduleId: string) => {
    setSchedules((prevSchedules) =>
      prevSchedules.filter((schedule) => schedule.id !== scheduleId)
    )
  }

  const getSchedulesByOrder = (orderId: string): ScheduledItem[] => {
    const order = getOrderById(orderId)
    return order ? order.scheduledItems : []
  }

  return (
    <ECommerceContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal,
        orders,
        createOrder,
        getOrderById,
        updateOrderStatus,
        schedules,
        addSchedule,
        updateSchedule,
        removeSchedule,
        getSchedulesByOrder,
      }}
    >
      {children}
    </ECommerceContext.Provider>
  )
}

export const useECommerce = () => {
  const context = useContext(ECommerceContext)
  if (!context) {
    throw new Error('useECommerce must be used within ECommerceProvider')
  }
  return context
}
