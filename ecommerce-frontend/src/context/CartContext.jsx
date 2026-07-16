import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { cartAPI } from '../api'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cart, setCart] = useState(null)
  const [count, setCount] = useState(0)
  const { isAuthenticated } = useAuth()

  const loadCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(null)
      setCount(0)
      return
    }
    try {
      const data = await cartAPI.getCart()
      setCart(data)
      setCount(data.totalItems || 0)
    } catch {
      setCart(null)
      setCount(0)
    }
  }, [isAuthenticated])

  useEffect(() => {
    loadCart()
  }, [loadCart])

  const addToCart = useCallback(
    async (productId, quantity = 1) => {
      const data = await cartAPI.addItem({ productId, quantity })
      setCart(data)
      setCount(data.totalItems || 0)
      return data
    },
    []
  )

  const updateCartItem = useCallback(async (productId, quantity) => {
    const data = await cartAPI.updateItem({ productId, quantity })
    setCart(data)
    setCount(data.totalItems || 0)
    return data
  }, [])

  const removeCartItem = useCallback(async (productId) => {
    const data = await cartAPI.removeItem(productId)
    setCart(data)
    setCount(data.totalItems || 0)
    return data
  }, [])

  const clearLocalCart = useCallback(() => {
    setCart(null)
    setCount(0)
  }, [])

  const value = {
    cart,
    count,
    loadCart,
    addToCart,
    updateCartItem,
    removeCartItem,
    clearLocalCart
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}