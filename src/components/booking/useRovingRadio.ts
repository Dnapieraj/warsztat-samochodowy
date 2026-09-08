import { useCallback, useRef } from "react";

type ArrowKey =
  | "ArrowRight"
  | "ArrowLeft"
  | "ArrowDown"
  | "ArrowUp"
  | "Home"
  | "End";

const ARROW_KEYS: ArrowKey[] = [
  "ArrowRight",
  "ArrowLeft",
  "ArrowDown",
  "ArrowUp",
  "Home",
  "End",
];

/**
 * Which option a key press should move to, given the currently-enabled ones.
 * Pure so it can be unit-tested without a DOM.
 */
export function nextRadioValue<T>(enabled: T[], current: T | null, key: ArrowKey): T | null {
  if (enabled.length === 0) return null;
  if (key === "Home") return enabled[0];
  if (key === "End") return enabled[enabled.length - 1];

  const forward = key === "ArrowRight" || key === "ArrowDown";
  const idx = current === null ? -1 : enabled.indexOf(current);
  if (idx === -1) return forward ? enabled[0] : enabled[enabled.length - 1];

  const step = forward ? 1 : -1;
  return enabled[(idx + step + enabled.length) % enabled.length];
}

/**
 * WAI-ARIA radio-group keyboard behaviour for a set of `<button role="radio">`.
 *
 * - the group is a single Tab stop (roving tabindex)
 * - arrows / Home / End move selection *and* focus, skipping disabled options
 *
 * `values` is the list in DOM order; `isDisabled` marks options arrows skip over.
 */
export function useRovingRadio<T extends string | number>({
  values,
  selected,
  onSelect,
  isDisabled,
}: {
  values: T[];
  selected: T | null;
  onSelect: (value: T) => void;
  isDisabled?: (value: T) => boolean;
}) {
  const nodeRef = useRef<HTMLElement | null>(null);
  const setGroupNode = useCallback((node: HTMLElement | null) => {
    nodeRef.current = node;
  }, []);

  const focusValue = useCallback((value: T) => {
    const buttons = nodeRef.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]');
    const target = buttons && Array.from(buttons).find((b) => b.dataset.value === String(value));
    if (!target) return;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, []);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLElement>) => {
      if (!ARROW_KEYS.includes(event.key as ArrowKey)) return;
      event.preventDefault();

      const enabled = values.filter((v) => !isDisabled?.(v));
      const next = nextRadioValue(enabled, selected, event.key as ArrowKey);
      if (next === null) return;
      if (next === selected) {
        focusValue(next);
        return;
      }
      onSelect(next);
      requestAnimationFrame(() => focusValue(next));
    },
    [values, selected, isDisabled, onSelect, focusValue],
  );

  const firstEnabled = values.find((v) => !isDisabled?.(v)) ?? null;

  /** Spread onto each option button. */
  const getRadioProps = (value: T) => {
    const disabled = isDisabled?.(value) ?? false;
    const tabbable = selected !== null ? value === selected : value === firstEnabled;
    return {
      role: "radio" as const,
      "aria-checked": value === selected,
      "data-value": String(value),
      tabIndex: disabled ? -1 : tabbable ? 0 : -1,
    };
  };

  return {
    /** Spread onto the wrapping element (includes a callback `ref`). */
    groupProps: { role: "radiogroup" as const, ref: setGroupNode, onKeyDown },
    getRadioProps,
  };
}
