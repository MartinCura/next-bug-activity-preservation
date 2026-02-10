"use client";

type ActivityProofProps<T extends React.ElementType = "div"> = {
  as?: T;
} & Omit<React.ComponentPropsWithoutRef<T>, "as">;

export function ActivityProof<T extends React.ElementType = "div">({
  as,
  ...props
}: ActivityProofProps<T>) {
  const Comp = as ?? "div";

  const dataAttrs = Object.entries(props).filter(([key]) =>
    key.startsWith("data-"),
  );

  function refCallback(node: HTMLElement | null) {
    if (!node) return;
    const keys = dataAttrs.map(([key, value]) => {
      node.setAttribute(key, String(value ?? ""));
      return key;
    });
    return () => {
      for (const key of keys) {
        node.removeAttribute(key);
      }
    };
  }

  return <Comp ref={refCallback} {...props} />;
}
