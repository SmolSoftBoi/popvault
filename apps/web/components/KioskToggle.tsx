'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { isKiosk, enableKioskMode, disableKioskMode, validatePin } from '@/lib/kiosk'

export function KioskToggle() {
  const [isOpen, setIsOpen] = useState(false)
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const kioskMode = isKiosk()

  const handleToggle = () => {
    if (kioskMode) {
      setIsOpen(true)
    } else {
      enableKioskMode()
    }
  }

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (validatePin(pin)) {
      disableKioskMode()
      setIsOpen(false)
      setPin('')
      setError('')
    } else {
      setError('Incorrect PIN')
      setPin('')
    }
  }

  return (
    <div className="flex items-center space-x-2">
      <Button
        variant={kioskMode ? "destructive" : "outline"}
        size="sm"
        onClick={handleToggle}
      >
        {kioskMode ? 'Exit Kiosk' : 'Kiosk Mode'}
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Enter PIN to Exit Kiosk Mode</DialogTitle>
            <DialogDescription>
              Enter the administrator PIN to exit kiosk mode and return to normal operation.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handlePinSubmit}>
            <div className="space-y-4">
              <div>
                <input
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter PIN"
                  className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                  autoFocus
                  maxLength={4}
                />
                {error && (
                  <p className="text-sm text-destructive mt-1">{error}</p>
                )}
              </div>
            </div>
            
            <DialogFooter className="mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsOpen(false)
                  setPin('')
                  setError('')
                }}
              >
                Cancel
              </Button>
              <Button type="submit">
                Exit Kiosk
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}