'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { Button } from './common/Button'
import { Input } from './common/Input'
import { useToast } from './common/ToastContext'
import { useUserContext } from './craps/context/UserContext'

export default function Home() {
  const router = useRouter()
  const toast = useToast()
  const { setMoney } = useUserContext()
  const [initalMoney, setInitalMoney] = useState<number | ''>('')

  const startGame = (path: string) => {
    if (initalMoney === '' || !Number.isFinite(initalMoney) || initalMoney <= 0) {
      toast.error('Please enter a valid amount of money')
      return
    }
    setMoney(initalMoney)
    router.push(path)
  }
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <div className="flex flex-col items-center space-y-4 bg-gray-800 p-4 rounded-lg">
        <div className="text-4xl">Craps</div>
        <Input
          type="number"
          placeholder="Money"
          onChange={(event) => {
            const value = event.currentTarget.value
            setInitalMoney(value === '' ? '' : Number(value))
          }}
          value={initalMoney}
        >
          Starting Money
        </Input>
        <Button onClick={() => startGame('/craps')}>Go to Craps Table</Button>
        <Button onClick={() => startGame('/blackjack')}>
          Go to Blackjack Table
        </Button>
      </div>
    </div>
  )
}
