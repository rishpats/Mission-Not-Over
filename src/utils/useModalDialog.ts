import { useEffect, useRef } from 'react';

interface UseModalDialogOptions {
  isOpen: boolean;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Provides WAI-ARIA modal keyboard accessibility for fullscreen lightboxes:
 * - Captures the trigger element that had focus before opening and restores focus on close.
 * - Moves initial focus to the modal Close button on open.
 * - Traps Tab and Shift+Tab strictly inside the modal container so background content cannot receive focus.
 * - Handles Escape to close and optional ArrowLeft / ArrowRight navigation.
 */
export function useModalDialog({
  isOpen,
  onClose,
  onPrev,
  onNext,
}: UseModalDialogOptions) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  const onCloseRef = useRef(onClose);
  const onPrevRef = useRef(onPrev);
  const onNextRef = useRef(onNext);

  useEffect(() => {
    onCloseRef.current = onClose;
    onPrevRef.current = onPrev;
    onNextRef.current = onNext;
  });

  useEffect(() => {
    if (!isOpen) return;

    // 1. Capture element that triggered the modal for focus restoration
    const activeEl = document.activeElement;
    if (activeEl instanceof HTMLElement) {
      previousActiveElementRef.current = activeEl;
    }

    // 2. Focus the Close button when the modal mounts
    const focusTimer = window.setTimeout(() => {
      if (closeButtonRef.current) {
        closeButtonRef.current.focus();
      } else if (dialogRef.current) {
        dialogRef.current.focus();
      }
    }, 0);

    // 3. Keyboard handler for Escape, Arrow navigation, and Tab focus trapping
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key === 'ArrowLeft' && onPrevRef.current) {
        e.preventDefault();
        onPrevRef.current();
        return;
      }

      if (e.key === 'ArrowRight' && onNextRef.current) {
        e.preventDefault();
        onNextRef.current();
        return;
      }

      if (e.key === 'Tab') {
        const container = dialogRef.current;
        if (!container) return;

        const focusableNodes = Array.from(
          container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);

        if (focusableNodes.length === 0) {
          e.preventDefault();
          container.focus();
          return;
        }

        const firstEl = focusableNodes[0];
        const lastEl = focusableNodes[focusableNodes.length - 1];
        const currentFocus = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!currentFocus || !container.contains(currentFocus) || currentFocus === firstEl) {
            e.preventDefault();
            lastEl.focus();
          }
        } else {
          if (!currentFocus || !container.contains(currentFocus) || currentFocus === lastEl) {
            e.preventDefault();
            firstEl.focus();
          }
        }
      }
    };

    // 4. Prevent focus from escaping into background document via programmatic/pointer focus
    const handleFocusIn = (e: FocusEvent) => {
      const container = dialogRef.current;
      if (!container) return;
      if (e.target instanceof Node && !container.contains(e.target)) {
        if (closeButtonRef.current) {
          closeButtonRef.current.focus();
        } else {
          container.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('focusin', handleFocusIn);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('focusin', handleFocusIn);

      // Restore focus to the original trigger element
      const prevEl = previousActiveElementRef.current;
      if (prevEl && document.contains(prevEl)) {
        prevEl.focus();
      }
    };
  }, [isOpen]);

  return { dialogRef, closeButtonRef };
}
