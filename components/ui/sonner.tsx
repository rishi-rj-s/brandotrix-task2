"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      position="bottom-right"
      icons={{
        success: (
          <CircleCheckIcon className="size-5 text-[#50D890]" />
        ),
        info: (
          <InfoIcon className="size-5 text-[#4F98CA]" />
        ),
        warning: (
          <TriangleAlertIcon className="size-5 text-[#4F98CA]" />
        ),
        error: (
          <OctagonXIcon className="size-5 text-[#4F98CA]" />
        ),
        loading: (
          <Loader2Icon className="size-5 animate-spin text-[#50D890]" />
        ),
      }}
      style={
        {
          "--normal-bg": "#272727",
          "--normal-text": "#EFFFFB",
          "--normal-border": "rgba(239, 255, 251, 0.1)",
          "--border-radius": "16px",
          "--success-bg": "#272727",
          "--success-text": "#EFFFFB",
          "--success-border": "rgba(80, 216, 144, 0.2)",
          "--info-bg": "#272727",
          "--info-text": "#EFFFFB",
          "--info-border": "rgba(79, 152, 202, 0.2)",
          "--error-bg": "#272727",
          "--error-text": "#EFFFFB",
          "--error-border": "rgba(79, 152, 202, 0.2)",
          "--warning-bg": "#272727",
          "--warning-text": "#EFFFFB",
          "--warning-border": "rgba(79, 152, 202, 0.2)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "group flex items-center gap-4 bg-[#272727] p-5 shadow-2xl border border-[#EFFFFB]/10 rounded-2xl",
          title: "text-sm font-bold text-[#EFFFFB]",
          description: "text-xs text-[#EFFFFB]/60 font-medium leading-relaxed",
          actionButton: "bg-[#50D890] text-[#272727] font-bold",
          cancelButton: "bg-[#EFFFFB]/5 text-[#EFFFFB]",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
