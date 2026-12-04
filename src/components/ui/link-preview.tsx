"use client";

import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import Image from "next/image";
import { encode } from "qss";
import React from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

type LinkPreviewProps = {
  children: React.ReactNode;
  url: string;
  className?: string;
  width?: number;
  height?: number;
  quality?: number;
  caption?: string;
  badge?: string;
  isExternal?: boolean;
} & (
  | { isStatic: true; imageSrc: string }
  | { isStatic?: false; imageSrc?: never }
);

export const LinkPreview = ({
  children,
  url,
  className,
  width = 260,
  height = 156,
  quality = 75,
  caption,
  badge,
  isExternal = false,
  isStatic = false,
  imageSrc = "",
}: LinkPreviewProps) => {
  const src = React.useMemo(() => {
    if (isStatic && imageSrc) return imageSrc;
    const params = encode({
      url,
      screenshot: true,
      meta: false,
      embed: "screenshot.url",
      colorScheme: "dark",
      "viewport.isMobile": true,
      "viewport.deviceScaleFactor": 1,
      "viewport.width": width * 3,
      "viewport.height": height * 3,
    });
    return `https://api.microlink.io/?${params}`;
  }, [isStatic, imageSrc, url, width, height]);

  const [isOpen, setOpen] = React.useState(false);

  const springConfig = { stiffness: 120, damping: 16 };
  const x = useMotionValue(0);
  const translateX = useSpring(x, springConfig);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const targetRect = event.currentTarget.getBoundingClientRect();
    const eventOffsetX = event.clientX - targetRect.left;
    const offsetFromCenter = (eventOffsetX - targetRect.width / 2) / 2.2;
    x.set(offsetFromCenter);
  };

  return (
    <HoverCardPrimitive.Root
      openDelay={45}
      closeDelay={100}
      onOpenChange={(open) => setOpen(open)}
    >
      <HoverCardPrimitive.Trigger asChild>
        {isExternal ? (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            onMouseMove={handleMouseMove}
            className={cn("inline-block", className)}
          >
            {children}
          </a>
        ) : (
          <Link
            href={url}
            onMouseMove={handleMouseMove}
            className={cn("inline-block", className)}
          >
            {children}
          </Link>
        )}
      </HoverCardPrimitive.Trigger>

      <HoverCardPrimitive.Portal>
        <HoverCardPrimitive.Content
          className="z-[90] [transform-origin:var(--radix-hover-card-content-transform-origin)]"
          side="top"
          align="center"
          sideOffset={12}
        >
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.85 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    type: "spring",
                    stiffness: 280,
                    damping: 22,
                  },
                }}
                exit={{ opacity: 0, y: 12, scale: 0.9 }}
                className="rounded-2xl shadow-popover"
                style={{ x: translateX }}
              >
                <div className="w-[280px] rounded-2xl bg-white border border-[#EAEAEA] p-2">
                  <div className="overflow-hidden rounded-xl bg-[#111111] aspect-[16/10] relative">
                    <Image
                      src={src}
                      width={width}
                      height={height}
                      quality={quality}
                      unoptimized={src.endsWith(".svg") || !isStatic}
                      className="w-full h-full object-cover"
                      alt={caption || "Project preview"}
                    />
                  </div>
                  {(caption || badge) && (
                    <div className="flex items-center justify-between pt-2 px-1.5 pb-0.5">
                      <span className="font-mono text-[11px] font-medium text-[#141414] truncate">
                        {caption}
                      </span>
                      {badge && (
                        <span className="font-mono text-[11px] text-[#5C5C5C] shrink-0 ml-2">
                          {badge}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </HoverCardPrimitive.Content>
      </HoverCardPrimitive.Portal>
    </HoverCardPrimitive.Root>
  );
};
