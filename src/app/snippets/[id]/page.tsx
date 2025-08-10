// src>app>snippets>[id]>page.tsx
import { db } from "@/db";
import { sleep } from "@/utils";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
// import SnippetDelButton from "@/components/snippet-del-button";
import { deleteSnippet } from "@/actions";

interface SnippetShowPageProps {
  params: { id: string };
}

export default async function Page(props: SnippetShowPageProps) {
  await sleep(3000);
  const id = props.params.id;

  const snippet = await db.snippet.findFirst({
    where: { id: parseInt(id) },
  });
  const deleteSnippetWithId = deleteSnippet.bind(null, +id);
  if (!snippet) {
    return notFound();
  }
  return (
    <>
      <div className="flex items-center justify-between mt-10">
        <h1 className="font-bold text-lg">{snippet.title}</h1>
        <div className="flex gap-4">
          <Link
            className="p-2 border border-teal-500 rounded"
            href={`/snippets/${id}/edit`}
          >
            Edit
          </Link>
          {/* <SnippetDelButton id={+id} /> */}
          <form action={deleteSnippetWithId}>
            <button className="p-2 border border-teal-500 rounded">
              Delete
            </button>
          </form>
        </div>
      </div>
      <textarea
        name="code"
        defaultValue={snippet.code}
        rows={8}
        className="w-full mt-3 p-3 border border-teal-500 rounded bg-white font-mono text-sm resize-y"
        placeholder="在这里输入代码，按 Enter 换行…"
      />
    </>
  );
}

export async function generateStaticParams() {
  const snippets = await db.snippet.findMany();
  return snippets.map((snippet) => ({
    id: snippet?.id.toString(),
  }));
}
