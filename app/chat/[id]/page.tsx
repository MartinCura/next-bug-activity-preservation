import Link from "next/link";

export default async function ChatDetailPage(props: PageProps<"/chat/[id]">) {
  const { id } = await props.params;

  return (
    <div data-panel-open="" className="p-4 flex flex-col gap-5">
      <Link href="/chat" className="rounded-md flex items-end gap-2">
        <span className="text-3xl">←</span> Close
      </Link>
      Opened chat {id}
    </div>
  );
}
