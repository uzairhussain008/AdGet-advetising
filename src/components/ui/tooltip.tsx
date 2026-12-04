
"use client"

import * as React from "react"
import {
  TooltipProvider as RadixTooltipProvider,
  Tooltip as RadixTooltip,
  TooltipContent as RadixTooltipContent,
  TooltipTrigger as RadixTooltipTrigger,
} from "@radix-ui/react-tooltip"

interface TooltipProviderProps {
  children: React.ReactNode
  [key: string]: any
}

export function TooltipProvider({ children, ...props }: TooltipProviderProps) {
  return <RadixTooltipProvider {...props}>{children}</RadixTooltipProvider>
}

interface TooltipProps {
  text?: string
  children: React.ReactNode
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  delayDuration?: number
  hidden?: boolean
  [key: string]: any
}

export function Tooltip({
  text,
  children,
  side = "top",
  align = "center",
  delayDuration = 300,
  hidden,
  ...props
}: TooltipProps) {
  // If hidden is true, just render the children without the tooltip
  if (hidden) {
    return <>{children}</>
  }

  return (
    <RadixTooltip delayDuration={delayDuration}>
      <RadixTooltipTrigger asChild>{children}</RadixTooltipTrigger>
      <RadixTooltipContent
        side={side}
        align={align}
        className="bg-dark-lighter border border-electric/20 text-white px-3 py-1.5 text-xs rounded shadow-lg"
        {...props}
      >
        {text || props.children}
      </RadixTooltipContent>
    </RadixTooltip>
  )
}

// Export the individual components so they can be imported elsewhere
export const TooltipContent = RadixTooltipContent
export const TooltipTrigger = RadixTooltipTrigger
