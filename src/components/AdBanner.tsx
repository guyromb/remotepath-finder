'use client'

import { useEffect } from 'react'

interface AdBannerProps {
  slot: string
  format?: string
}

export default function AdBanner({ slot, format = 'auto' }: AdBannerProps) {
  useEffect(() => {
    const w = window as any
    if (w.adsbygoogle) w.adsbygoogle.push({})
  }, [])
  return (
    <ins
      className="adsbygoogle"
      style={{ display: 'block' }}
      data-ad-client="ca-pub-XXXXXXXXXX"
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive="true"
    />
  )
}