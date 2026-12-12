import { useEffect, useState } from 'react'

interface TerminalIntroProps {
  text: string
  typingSpeedMs?: number
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function TerminalIntro({ text, typingSpeedMs = 80 }: TerminalIntroProps) {
  const [displayedText, setDisplayedText] = useState(() => (prefersReducedMotion() ? text : ''))
  const isComplete = displayedText.length >= text.length

  useEffect(() => {
    if (!text || prefersReducedMotion()) {
      setDisplayedText(text)
      return
    }

    setDisplayedText('')

    let index = 0
    const timerId = window.setInterval(() => {
      index += 1
      setDisplayedText(text.slice(0, index))

      if (index >= text.length) {
        window.clearInterval(timerId)
      }
    }, typingSpeedMs)

    return () => window.clearInterval(timerId)
  }, [text, typingSpeedMs])

  return (
    <p className="font-mono text-3xl font-semibold tracking-tight text-emerald-400 sm:text-4xl">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {displayedText}
        {!isComplete && (
          <span className="ml-1 inline-block h-8 w-2 animate-pulse bg-emerald-400 align-middle sm:h-10" />
        )}
      </span>
    </p>
  )
}
