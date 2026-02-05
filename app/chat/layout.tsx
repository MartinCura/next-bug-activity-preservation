import { Suspense } from "react";
import Link from "next/link";

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex h-screen group/chat divide-x divide-zinc-200 dark:divide-zinc-800">
      {/* critical stuff for my bug that breaks because of preservation of DOM elements */}
      <div className="flex-1 max-md:group-has-data-panel-open/chat:hidden">
        <ChatList />
      </div>
      <div className="flex-1 max-md:group-not-has-data-panel-open/chat:hidden">
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
      </div>
    </main>
  );
}

export function ChatList() {
  return (
    <ul className="flex flex-col gap-2 p-4 list-none overflow-y-auto h-full">
      {Array.from({ length: 10 }).map((_, index) => (
        <li key={index}>
          <Link href={`/chat/${index + 1}`}>Chat {index + 1}</Link>
        </li>
      ))}
    </ul>
  );
}
