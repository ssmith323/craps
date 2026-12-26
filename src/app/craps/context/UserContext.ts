'use client'
import { createContext, Dispatch, SetStateAction, use } from 'react'

interface IUser {
  money: number
  setMoney: Dispatch<SetStateAction<number>>
}

export const UserContext = createContext<IUser>({} as IUser)

export const useUserContext = () => {
  const context = use(UserContext)
  if (!context) {
    throw new Error('useUserContext must be used within a UserProvider')
  }
  return context
}
