'use client'
import { FC, PropsWithChildren, useEffect, useRef, useState } from 'react'

import { Toast } from './Toast'
import { ToastContext } from './ToastContext'

export type AlertLevel = 'success' | 'error' | 'info'

interface IToast {
  id: number
  message: string
  type: AlertLevel
}

export const ToastProvider: FC<PropsWithChildren> = ({ children }) => {
  const [toast, setToast] = useState<IToast[]>([])
  const nextToastRef = useRef(0)

  useEffect(() => {
    if (toast.length > 0) {
      const timeout = setTimeout(() => {
        setToast((toast) => toast.slice(1))
      }, 3000)
      return () => clearTimeout(timeout)
    }
  }, [toast, setToast])

  const addToast = (message: string, type: AlertLevel) => {
    nextToastRef.current += 1
    setToast((toast) => [
      ...toast,
      { id: nextToastRef.current, message, type },
    ])
  }

  return (
    <ToastContext value={{ addToast }}>
      {toast.map((t, i) => (
        <Toast key={t.id} message={t.message} type={t.type} index={i} />
      ))}
      {children}
    </ToastContext>
  )
}
