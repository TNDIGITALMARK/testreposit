"use client"

import { useToast } from "@/hooks/use-toast"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider data-zylo-id="zylo-724d0fbd885f" data-zylo-kind="container" data-zylo-cap="247">
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast data-zylo-id="zylo-7b1b2ff82e16" data-zylo-kind="container" data-zylo-cap="247" key={id} {...props}>
            <div data-zylo-id="zylo-6322ced902cc" data-zylo-kind="container" data-zylo-cap="247" className="grid gap-1">
              {title && <ToastTitle data-zylo-id="zylo-41d6ef50f9bc" data-zylo-kind="container" data-zylo-cap="247">{title}</ToastTitle>}
              {description && (
                <ToastDescription data-zylo-id="zylo-901ec1e72750" data-zylo-kind="container" data-zylo-cap="247">{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose data-zylo-id="zylo-a9b2691f2ab4" data-zylo-kind="container" data-zylo-cap="247" />
          </Toast>
        )
      })}
      <ToastViewport data-zylo-id="zylo-944b5e01a889" data-zylo-kind="container" data-zylo-cap="247" />
    </ToastProvider>
  )
}
