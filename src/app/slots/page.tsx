'use client'

import ProtectedRoute from '../common/ProtectedRoute'
import { SlotMachine } from './component/SlotMachine'
import { SlotProvider } from './context/SlotProvider'

export default function SlotsPage() {
  return (
    <ProtectedRoute>
      <SlotProvider>
        <SlotMachine />
      </SlotProvider>
    </ProtectedRoute>
  )
}
