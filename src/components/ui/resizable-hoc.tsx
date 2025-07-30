"use client"

import * as React from "react"
import { ImperativePanelHandle, PanelGroup } from "react-resizable-panels"

export function withImperativeHandle(
  Component: typeof PanelGroup
): React.ForwardRefExoticComponent<
  React.PropsWithChildren<
    React.ComponentProps<typeof PanelGroup> & {
      instance?: React.Ref<ImperativePanelHandle>
    }
  > &
    React.RefAttributes<HTMLDivElement>
> {
  const Comp = React.forwardRef<
    HTMLDivElement,
    React.PropsWithChildren<
      React.ComponentProps<typeof PanelGroup> & {
        instance?: React.Ref<ImperativePanelHandle>
      }
    >
  >(function ExtendComponent({ instance, ...props }, ref) {
    const imperativeRef = React.useRef<ImperativePanelHandle>(null)
    React.useImperativeHandle(instance, () => imperativeRef.current!)

    return <Component ref={imperativeRef} {...props} />
  })
  Comp.displayName = "withImperativeHandle"

  return Comp
}

export function withControllableState(
  Component: React.ForwardRefExoticComponent<
    React.PropsWithChildren<React.ComponentProps<typeof PanelGroup>> &
      React.RefAttributes<HTMLDivElement>
  >
): React.ForwardRefExoticComponent<
  React.PropsWithChildren<
    Omit<React.ComponentProps<typeof PanelGroup>, "onLayout"> & {
      value?: number[]
      onValueChange?: (value: number[]) => void
    }
  > &
    React.RefAttributes<HTMLDivElement>
> {
  const Comp = React.forwardRef<
    HTMLDivElement,
    React.PropsWithChildren<
      Omit<React.ComponentProps<typeof PanelGroup>, "onLayout"> & {
        value?: number[]
        onValueChange?: (value: number[]) => void
      }
    >
  >(function ExtendComponent(
    { value, onValueChange, onLayout, ...props },
    ref
  ) {
    const [internalValue, setInternalValue] = React.useState(value ?? [])

    const handleLayout = React.useCallback(
      (v: number[]) => {
        onLayout?.(v)
        if (onValueChange) {
          onValueChange(v)
        } else {
          setInternalValue(v)
        }
      },
      [onLayout, onValueChange]
    )

    return (
      <Component
        ref={ref}
        onLayout={handleLayout}
        {...props}
        key={value?.join("-") ?? internalValue?.join("-")}
      />
    )
  })
  Comp.displayName = "withControllableState"

  return Comp
}

export function withDraggable(
  Component: React.ForwardRefExoticComponent<
    React.HTMLAttributes<HTMLDivElement> & {
      withHandle?: boolean | undefined
      "data-panel-group-direction"?: "horizontal" | "vertical" | undefined
    } & React.RefAttributes<HTMLDivElement>
  >
): React.ForwardRefExoticComponent<
  React.HTMLAttributes<HTMLDivElement> & {
    withHandle?: boolean | undefined
    "data-panel-group-direction"?: "horizontal" | "vertical" | undefined
  } & React.RefAttributes<HTMLDivElement>
> {
  const Comp = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & {
      withHandle?: boolean
      "data-panel-group-direction"?: "horizontal" | "vertical"
    }
  >(function ExtendComponent(props, ref) {
    const [isDragging, setIsDragging] = React.useState(false)

    return (
      <Component
        ref={ref}
        data-dragging={isDragging || undefined}
        onMouseDownCapture={() => setIsDragging(true)}
        onMouseUpCapture={() => setIsDragging(false)}
        {...props}
      />
    )
  })
  Comp.displayName = "withDraggable"

  return Comp
}
