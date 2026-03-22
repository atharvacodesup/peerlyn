import * as React from "react"
import { cn } from "../../lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "accent";
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
          {
            "border-transparent bg-indigo-100 text-indigo-800 hover:bg-indigo-200": variant === "default",
            "border-transparent bg-slate-100 text-slate-900 hover:bg-slate-200": variant === "secondary",
            "border-transparent bg-blue-100 text-blue-800 hover:bg-blue-200": variant === "accent",
            "text-slate-950 border-slate-200": variant === "outline",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Badge.displayName = "Badge"

export { Badge }
