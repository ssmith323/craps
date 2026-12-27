'use client'

import ProtectedRoute from '../common/ProtectedRoute'
import { Table } from './component/Table'
import { RouletteProvider } from './context/RouletteProvider'

export default function RoulettePage() {
  return (
    <ProtectedRoute>
      <RouletteProvider>
        <Table />
      </RouletteProvider>
    </ProtectedRoute>
  )
}
