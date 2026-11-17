"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLocaleDict } from "@/components/DictionaryProvider"
import { normalizeDevotionalText, resolveLocalizedMap } from "@/lib/devotionalTextResolver"

const DIALOG_CLOSE_FALLBACKS: Record<string, string> = {
  es: "Cerrar",
  en: "Close",
  pt: "Fechar",
  it: "Chiudi",
  fr: "Fermer",
  de: "Schließen",
  pl: "Zamknij",
  hr: "Zatvori",
  tl: "Isara",
  id: "Tutup",
  vi: "Đóng",
  ko: "닫기",
  ml: "അടയ്ക്കുക",
  sw: "Funga",
  ht: "Fèmen",
  la: "Claude",
}

const Dialog = DialogPrimitive.Root

const DialogTrigger = DialogPrimitive.Trigger

const DialogPortal = DialogPrimitive.Portal

const DialogClose = DialogPrimitive.Close

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
  />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    hideCloseButton?: boolean
    ariaLabel?: string
    closeLabel?: string
  }
>(({ className, children, hideCloseButton = false, ariaLabel, closeLabel, ...props }, ref) => {
  const { locale, dict } = useLocaleDict()
  const resolvedCloseLabel =
    normalizeDevotionalText(closeLabel) ||
    normalizeDevotionalText(ariaLabel) ||
    normalizeDevotionalText(dict?.Accessibility?.close) ||
    normalizeDevotionalText(dict?.Accessibility?.close_dialog) ||
    resolveLocalizedMap(DIALOG_CLOSE_FALLBACKS, locale) ||
    "Close"

  return (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-2xl translate-x-[-50%] translate-y-[-50%] gap-4 border border-[#D6CFC2] dark:border-[#D4AF37]/30 bg-[#FDFBF7] dark:bg-[#18181B] p-6 shadow-2xl duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] rounded-2xl max-h-[92vh] overflow-y-auto text-[#111113] dark:text-[#F4F4F5]",
        className
      )}
      {...props}
    >
      {!hideCloseButton && (
        <div className="flex items-center justify-end w-full -mb-2">
          <DialogPrimitive.Close
            className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full bg-[#F3EFE6] dark:bg-[#27272A] text-[#111113] dark:text-[#F4F4F5] hover:bg-[#E7E0D2] dark:hover:bg-[#323236] border border-[#D6CFC2] dark:border-zinc-700 transition-colors focus:outline-none focus:ring-1 focus:ring-[#D4AF37] cursor-pointer"
            aria-label={resolvedCloseLabel}
          >
            <X className="h-4 w-4" />
            <span className="sr-only">{resolvedCloseLabel}</span>
          </DialogPrimitive.Close>
        </div>
      )}
      {children}
    </DialogPrimitive.Content>
  </DialogPortal>
  )
})
DialogContent.displayName = DialogPrimitive.Content.displayName

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-1.5 text-center sm:text-left pb-3 border-b border-[#D6CFC2] dark:border-zinc-800",
      className
    )}
    {...props}
  />
)
DialogHeader.displayName = "DialogHeader"

const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 pt-3 border-t border-[#D6CFC2] dark:border-zinc-800",
      className
    )}
    {...props}
  />
)
DialogFooter.displayName = "DialogFooter"

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-xl sm:text-2xl font-serif font-bold text-[#111113] dark:text-[#F4F4F5] leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
DialogTitle.displayName = DialogPrimitive.Title.displayName

const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-xs sm:text-sm text-[#4A463F] dark:text-[#D4D4D8] mt-1", className)}
    {...props}
  />
))
DialogDescription.displayName = DialogPrimitive.Description.displayName

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
}
