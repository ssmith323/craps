'use client'

import clsx from 'clsx'
import { FC, PropsWithChildren } from 'react'
import { createPortal } from 'react-dom'

interface DrawerProps {
  open: boolean
  onClose: () => void
}

export const Drawer: FC<PropsWithChildren<DrawerProps>> = ({
  open,
  onClose,
  children,
}) => {
  if (!open || typeof document === 'undefined') {
    return null
  }

  return createPortal(
    <div
      className={clsx(
        'fixed inset-0 z-[9999] h-dvh w-screen bg-black/50',
      )}
      onClick={onClose}
    >
      <div
        className="fixed inset-y-0 left-0 h-dvh w-[28rem] max-w-[92vw] overflow-y-auto overflow-x-hidden border-r border-red-300/20 bg-zinc-950 text-white shadow-[24px_0_80px_rgba(0,0,0,.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}
