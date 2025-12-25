import * as React from "react"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"
import { ButtonProps, buttonVariants } from "@/components/ui/button"

const Pagination = ({ className, ...props }: React.ComponentProps<"nav">) => (
  <nav data-zylo-id="zylo-58015303b85d" data-zylo-kind="container" data-zylo-cap="247"
    role="navigation"
    aria-label="pagination"
    className={cn("mx-auto flex w-full justify-center", className)}
    {...props}
  />
)
Pagination.displayName = "Pagination"

const PaginationContent = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ className, ...props }, ref) => (
  <ul data-zylo-id="zylo-11bc23e373d4" data-zylo-kind="list" data-zylo-cap="59"
    ref={ref}
    className={cn("flex flex-row items-center gap-1", className)}
    {...props}
  />
))
PaginationContent.displayName = "PaginationContent"

const PaginationItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ className, ...props }, ref) => (
  <li data-zylo-id="zylo-5d18e63781ad" data-zylo-kind="list" data-zylo-cap="59" ref={ref} className={cn("", className)} {...props} />
))
PaginationItem.displayName = "PaginationItem"

type PaginationLinkProps = {
  isActive?: boolean
} & Pick<ButtonProps, "size"> &
  React.ComponentProps<"a">

const PaginationLink = ({
  className,
  isActive,
  size = "icon",
  ...props
}: PaginationLinkProps) => (
  <a data-zylo-id="zylo-438ab0f55919" data-zylo-kind="link" data-zylo-cap="26"
    aria-current={isActive ? "page" : undefined}
    className={cn(
      buttonVariants({
        variant: isActive ? "outline" : "ghost",
        size,
      }),
      className
    )}
    {...props}
  />
)
PaginationLink.displayName = "PaginationLink"

const PaginationPrevious = ({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink data-zylo-id="zylo-5f0739fff221" data-zylo-kind="container" data-zylo-cap="247"
    aria-label="Go to previous page"
    size="default"
    className={cn("gap-1 pl-2.5", className)}
    {...props}
  >
    <ChevronLeft data-zylo-id="zylo-9c1be5ee2166" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4" />
    <span data-zylo-id="zylo-177442aa08b9" data-zylo-kind="text" data-zylo-cap="282">Previous</span>
  </PaginationLink>
)
PaginationPrevious.displayName = "PaginationPrevious"

const PaginationNext = ({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink data-zylo-id="zylo-5e0203d5acb2" data-zylo-kind="container" data-zylo-cap="247"
    aria-label="Go to next page"
    size="default"
    className={cn("gap-1 pr-2.5", className)}
    {...props}
  >
    <span data-zylo-id="zylo-46104e31a6ac" data-zylo-kind="text" data-zylo-cap="282">Next</span>
    <ChevronRight data-zylo-id="zylo-bbd878e7675a" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4" />
  </PaginationLink>
)
PaginationNext.displayName = "PaginationNext"

const PaginationEllipsis = ({
  className,
  ...props
}: React.ComponentProps<"span">) => (
  <span data-zylo-id="zylo-4a149ba1749c" data-zylo-kind="text" data-zylo-cap="282"
    aria-hidden
    className={cn("flex h-9 w-9 items-center justify-center", className)}
    {...props}
  >
    <MoreHorizontal data-zylo-id="zylo-0671df748cb8" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4" />
    <span data-zylo-id="zylo-26501552d454" data-zylo-kind="text" data-zylo-cap="282" className="sr-only">More pages</span>
  </span>
)
PaginationEllipsis.displayName = "PaginationEllipsis"

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}
