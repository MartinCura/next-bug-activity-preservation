"use client";

import { useRef, useLayoutEffect } from "react";

export function ConversationWrapper(
  props: React.ComponentPropsWithoutRef<"div">,
) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!ref.current) return;
    const node = ref.current;
    node.dataset.conversationOpen = "";
    return () => {
      delete node.dataset.conversationOpen;
    };
  }, []);

  return <div ref={ref} data-conversation-open="" {...props} />;
}
