
"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { ShieldAlert } from "lucide-react";

export default function FocusModeTerminated() {
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const terminated = searchParams.get('terminated') === 'true';

  useEffect(() => {
    if (terminated) {
      toast({
        variant: "destructive",
        title: (
          <div className="flex items-center gap-2">
            <ShieldAlert /> Focus Mode Terminated
          </div>
        ),
        description: "You have exited full-screen mode. Your attempt has been voided.",
      });
    }
  }, [terminated, toast]);

  // This component doesn't render anything itself
  return null;
}
