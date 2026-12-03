"use client";

import { deletePost } from "@/actions/posts";
import { ConfirmDelete } from "./confirm-delete";

export function PostRowActions({ id, title }: { id: string; title: string }) {
  return (
    <ConfirmDelete
      itemLabel={`“${title}”`}
      description="The post and all images uploaded for it will be permanently deleted."
      onConfirm={() => deletePost(id)}
    />
  );
}
