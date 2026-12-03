"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion, usePresenceData, useReducedMotion } from "motion/react";
import * as React from "react";
import { XClose } from "@untitledui/icons";

const OPEN_RADIUS = 16;
const chewyEase = [0.32, 0.72, 0, 1];
const overlayMotion = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } }
};

function useControllableState(prop, defaultProp, onChange) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultProp);
  const isControlled = prop !== undefined;
  const value = isControlled ? prop : uncontrolled;
  const setValue = React.useCallback(
    (next) => {
      if (!isControlled) setUncontrolled(next);
      onChange?.(next);
    },
    [isControlled, onChange]
  );
  return [value, setValue];
}

function useAnimatedOpen() {
  const [open, setOpen] = useControllableState(undefined, false, undefined);
  const [exiting, setExiting] = React.useState(false);
  const [wasOpen, setWasOpen] = React.useState(open);

  if (open !== wasOpen) {
    setWasOpen(open);
    setExiting(!open);
  }

  const onExitComplete = React.useCallback(() => setExiting(false), []);

  return { open, setOpen, radixOpen: open || exiting, onExitComplete };
}

function measure(element) {
  const rect = element.getBoundingClientRect();
  const borderRadius = Math.min(parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0, rect.width / 2);
  return { left: rect.left, top: rect.top, width: rect.width, height: rect.height, borderRadius };
}

function fit(aspect, viewport) {
  const phone = viewport.width < 640;
  const maxWidth = phone ? viewport.width - 32 : viewport.width * 0.7;
  const maxHeight = phone ? viewport.height - 160 : viewport.height * 0.7;
  const width = Math.max(Math.min(maxWidth, maxHeight * aspect), 0);
  const height = width / aspect;
  return {
    left: (viewport.width - width) / 2,
    top: (viewport.height - height) / 2,
    width,
    height,
    borderRadius: OPEN_RADIUS
  };
}

function ImageLightbox({ src, alt, className, children }) {
  const triggerRef = React.useRef(null);
  const { open, setOpen, radixOpen, onExitComplete } = useAnimatedOpen();
  const [origin, setOrigin] = React.useState(null);
  const [preview, setPreview] = React.useState({ src, aspect: 1 });

  const onOpenChange = (next) => {
    const trigger = triggerRef.current;
    if (next && trigger) {
      const thumbnail = trigger.querySelector("img");
      setPreview({
        src: thumbnail?.currentSrc || src,
        aspect: thumbnail?.naturalWidth ? thumbnail.naturalWidth / thumbnail.naturalHeight : 1
      });
    }
    setOrigin(trigger?.isConnected ? measure(trigger) : null);
    setOpen(next);
  };

  return (
    <DialogPrimitive.Root open={radixOpen} onOpenChange={onOpenChange}>
      <DialogPrimitive.Trigger
        ref={triggerRef}
        data-slot="image-lightbox-trigger"
        aria-label={`View full size: ${alt}`}
        className={["lb-trigger", className].filter(Boolean).join(" ")}
      >
        {children}
      </DialogPrimitive.Trigger>
      <AnimatePresence custom={origin} onExitComplete={onExitComplete}>
        {open && (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay forceMount className="lb-overlay">
              <motion.div
                initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                animate={{ opacity: 1, backdropFilter: "blur(6px)", transition: { duration: 0.3, ease: chewyEase } }}
                exit={{ opacity: 0, backdropFilter: "blur(0px)", transition: { duration: 0.4, ease: chewyEase } }}
                className="lb-scrim"
              />
            </DialogPrimitive.Overlay>
            <LightboxView src={src} alt={alt} origin={origin} preview={preview} onClose={() => onOpenChange(false)} />
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}

function LightboxView({ src, alt, origin, preview, onClose }) {
  const reduceMotion = useReducedMotion();
  const exitOrigin = usePresenceData();
  const imageRef = React.useRef(null);

  const [aspect, setAspect] = React.useState(preview.aspect);
  const [loaded, setLoaded] = React.useState(false);
  const [viewport, setViewport] = React.useState(() => ({ width: window.innerWidth, height: window.innerHeight }));

  React.useEffect(() => {
    const onResize = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const target = fit(aspect, viewport);
  const transition = reduceMotion ? { duration: 0.2 } : { duration: 0.4, ease: chewyEase };
  const from = origin && !reduceMotion ? origin : { ...target, opacity: 0 };
  const to = exitOrigin && !reduceMotion ? exitOrigin : { ...target, opacity: 0 };

  return (
    <DialogPrimitive.Content
      forceMount
      data-slot="image-lightbox"
      aria-describedby={undefined}
      onClick={(event) => {
        if (!imageRef.current?.contains(event.target) && !event.target.closest("button")) onClose();
      }}
      className="lb-stage"
    >
      <motion.div
        ref={imageRef}
        initial={{ opacity: 1, ...from }}
        animate={{ opacity: 1, ...target, transition }}
        exit={{ opacity: 1, ...to, transition }}
        className="lb-frame"
      >
        <img src={preview.src} alt="" draggable={false} />
        <motion.div initial={false} animate={{ opacity: loaded ? 1 : 0 }} className="lb-full">
          <img
            src={src}
            alt={alt}
            draggable={false}
            onLoad={(event) => {
              const image = event.currentTarget;
              if (image.naturalWidth) setAspect(image.naturalWidth / image.naturalHeight);
              setLoaded(true);
            }}
          />
        </motion.div>
      </motion.div>

      <motion.div {...overlayMotion} className="lb-topbar">
        <DialogPrimitive.Title className="lb-title">{alt}</DialogPrimitive.Title>
        <DialogPrimitive.Close asChild>
          <motion.button
            type="button"
            className="lb-close"
            whileTap={{ scale: 0.9 }}
            aria-label="Close"
          >
            <XClose />
          </motion.button>
        </DialogPrimitive.Close>
      </motion.div>
    </DialogPrimitive.Content>
  );
}

export { ImageLightbox };
