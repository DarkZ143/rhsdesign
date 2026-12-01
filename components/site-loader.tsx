"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const EXIT_DURATION_MS = 180;

export function SiteLoader() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const initialPath = useRef(pathname);
  const initialLoadPending = useRef(true);
  const reduceMotionPreference = useRef(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    reduceMotionPreference.current = Boolean(reduceMotion);
  }, [reduceMotion]);

  useEffect(() => {
    const isInitialLoad =
      initialLoadPending.current && pathname === initialPath.current;
    if (pathname !== initialPath.current) initialLoadPending.current = false;

    const duration = isInitialLoad ? 2000 : 1000;
    setVisible(true);

    const exitDuration = reduceMotionPreference.current ? 0 : EXIT_DURATION_MS;
    const timer = window.setTimeout(
      () => {
        setVisible(false);
        if (isInitialLoad) initialLoadPending.current = false;
      },
      duration - exitDuration,
    );

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="site-loader"
          initial={false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : EXIT_DURATION_MS / 1000, ease: "easeOut" }}
          role="status"
          aria-label="Loading Restore Health Services"
          aria-live="polite"
        >
          <div className="site-loader-mark" aria-hidden="true">
            <span className="site-loader-strip site-loader-strip-one" />
            <span className="site-loader-strip site-loader-strip-two" />
            <span className="site-loader-logo">
              <Image
                src="/logo.png"
                alt=""
                fill
                sizes="84px"
                preload
              />
            </span>
          </div>
          <span className="site-loader-name" aria-hidden="true">RESTORE HEALTH SERVICES</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
