'use client'

import { useRouter } from 'next/navigation'
import { FC, PropsWithChildren, useEffect } from 'react'

import { useUserContext } from '../craps/context/UserContext'

const ProtectedRoute: FC<PropsWithChildren> = ({ children }) => {
  const { money } = useUserContext()
  const router = useRouter()

  useEffect(() => {
    if (money < 0) {
      router.replace('/')
    }
  }, [money, router])

  if (money < 0) {
    return null
  }

  return children
}

export default ProtectedRoute
