"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function LinkButton({
  className,
  variant,
  size,
  ...props
}: ComponentPropsWithoutRef<typeof Link> & {
  variant?: Parameters<typeof buttonVariants>[0]["variant"];
  size?: Parameters<typeof buttonVariants>[0]["size"];
}) {
  return (
    <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}

