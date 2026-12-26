'use client'
import ProtectedRoute from '../common/ProtectedRoute'
import { Table } from './component/Table'
import { BlackjacProvider } from './context/BlackjackProvider'

export default function BlackjackTable() {
  return (
    <ProtectedRoute>
      <BlackjacProvider>
        <Table />
      </BlackjacProvider>
    </ProtectedRoute>
  )
}
