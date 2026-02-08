"use client";

import { useRef, useLayoutEffect } from "react";

type ActivityProofProps<T extends React.ElementType = "div"> = {
  as?: T;
} & Omit<React.ComponentPropsWithoutRef<T>, "as">;

export function ActivityProof<T extends React.ElementType = "div">({
  as,
  ...props
}: ActivityProofProps<T>) {
  const Comp: React.ElementType = as || "div";
  const dataAttrKey = Object.keys(props)
    .filter((k) => k.startsWith("data-"))
    .join(",");

  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;
    const node = ref.current;
    const keys = dataAttrKey
      .split(",")
      .filter(Boolean)
      .map((attr) => toDatasetKey(attr.slice(5)));
    keys.forEach((key) => {
      // node.dataset[key] = props[`data-${key}` as keyof typeof props] || "";
      node.dataset[key] = ""; // Only supports simple boolean data attrs
    });
    return () => {
      keys.forEach((key) => {
        delete node.dataset[key];
      });
    };
  }, [dataAttrKey]);

  return <Comp ref={ref} {...props} />;
}

// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset#name_conversion
function toDatasetKey(kebab: string) {
  return kebab.replaceAll(/-([a-z])/g, (_, c) => c.toUpperCase());
}
