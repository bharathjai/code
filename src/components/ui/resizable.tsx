"use client"

import {
  Panel as ResizablePanelPrimitive,
  PanelGroup as PanelGroupPrimitive,
  PanelResizeHandle as PanelResizeHandlePrimitive,
} from "react-resizable-panels"
import * as React from "react"
import { cn } from "@/lib/utils"

import {
  withControllableState,
  withDraggable,
  withImperativeHandle,
} from "./resizable-hoc"

const ResizablePanelGroup = withControllableState(
  withImperativeHandle(PanelGroupPrimitive)
)

const ResizablePanel = ResizablePanelPrimitive

const ResizableHandle = React.forwardRef<
  React.ElementRef<typeof PanelResizeHandlePrimitive>,
  React.ComponentProps<typeof PanelResizeHandlePrimitive> & { withHandle?: boolean}
>(
  ({ className, withHandle, ...props }, ref) => (
    <PanelResizeHandlePrimitive
      ref={ref}
      className={cn(
        "relative flex w-px items-center justify-center bg-border after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1",
        "data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-1 data-[panel-group-direction=vertical]:after:w-full data-[panel-group-direction=vertical]:after:-translate-y-1/2 data-[panel-group-direction=vertical]:after:translate-x-0 [&[data-panel-id]]:focus-visible:ring-offset-0",
        withHandle &&
          "data-[panel-group-direction=vertical]:h-2.5 data-[panel-group-direction=vertical]:w-full",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="z-10 flex h-4 w-6 items-center justify-center rounded-sm border bg-border">
          <div className="data-[panel-group-direction=vertical]:h-1 data-[panel-group-direction=vertical]:w-6 [&>div]:h-1 [&>div]:w-1 [&>div]:border-y [&>div]:border-muted-foreground/50">
            <div />
          </div>
        </div>
      )}
    </PanelResizeHandlePrimitive>
  )
)
ResizableHandle.displayName = 'ResizableHandle';


export { ResizablePanelGroup, ResizablePanel, ResizableHandle }
