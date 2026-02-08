import Link from "next/link";

import { ActivityProof } from "@/components/activity-proof";

export default async function ChatDetailPage(props: PageProps<"/chat/[id]">) {
  const { id } = await props.params;

  return (
    // important part 2: the DOM element that is used to determine the presence of the panel
    <ActivityProof
      data-conversation-open=""
      className="p-4 flex flex-col gap-5"
    >
      <Link href="/chat" className="rounded-md flex items-end gap-2">
        <span className="text-3xl">←</span> Close
      </Link>
      Opened chat {id}
    </ActivityProof>
  );
}
