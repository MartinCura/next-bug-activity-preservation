import Link from "next/link";

import { ActivityProof } from "@/components/activity-proof";

export default async function ChatDetailPage(props: PageProps<"/chat/[id]">) {
  const { id } = await props.params;

  return (
    // important part 2: the DOM element that is used to determine the presence of the panel
    <ActivityProof
      className="p-4 flex flex-col gap-5"
      data-conversation-open
      data-foo="bar"
    >
      <Link href="/chat" className="rounded-md flex items-end gap-2">
        <ActivityProof as="span" className="text-3xl" data-chat-id={id}>
          ←
        </ActivityProof>{" "}
        Close
      </Link>
      Opened chat {id}
    </ActivityProof>
  );
}
