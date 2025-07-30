"use client";

import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { ShieldAlert } from "lucide-react";

export default function FocusModeTerminated() {
  const { toast } = useToast();

  useEffect(() => {
    toast({
      variant: "destructive",
      title: (
        <div className="flex items-center gap-2">
          <ShieldAlert /> Focus Mode Terminated
        </div>
      ),
      description: "You have exited full-screen mode. Your attempt has been voided.",
    });
  }, [toast]);

  // This component doesn't render anything itself
  return null;
}
