import { Suspense } from "react";
import Link from "next/link";

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex h-screen group/chat divide-x divide-zinc-200 dark:divide-zinc-800">
      {/* important part 1: CSS selectors that depend on the presence of DOM elements */}
      <div className="flex-1 p-4 max-md:group-has-data-conversation-open/chat:hidden">
        <span className="italic max-md:hidden">
          Note: make the breakpoint smaller to see the problem.
        </span>
        <ChatList />
      </div>
      <div className="flex-1 max-md:group-not-has-data-conversation-open/chat:hidden">
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
      </div>
    </main>
  );
}

export function ChatList() {
  return (
    <ul className="flex md:mt-3 flex-col gap-2 list-none overflow-y-auto">
      {Array.from({ length: 10 }).map((_, index) => {
        const n = index + 1;
        return (
          <li key={n}>
            <Link
              href={`/chat/${n}`}
              className="group-has-data-[chat-id=4]/chat:text-red-500 underline"
            >
              Chat {n}
            </Link>
            {n === 4 && " *"}
          </li>
        );
      })}
    </ul>
  );
}
