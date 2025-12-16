"use client"
import { SessionProvider } from 'next-auth/react'
import React, { ReactNode } from 'react'

function SessionWraper({children} : {children : ReactNode}) {
  return (
    <SessionProvider>{children}</SessionProvider>
  )
}

export default SessionWraper