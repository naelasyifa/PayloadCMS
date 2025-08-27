import React, { ReactElement, ReactNode } from 'react'
import './styles.css'

type RootLayoutProps = {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps): ReactElement {
  return (
    <html>
      <body className="bg-black text-white">{children}</body>
    </html>
  )
}
