"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { JSONContent } from "@tiptap/react";
import { ExternalLink, ImagePlus, LoaderCircle, Save, X } from "lucide-react";
import { toast } from "sonner";
import { deletePost, savePost } from "@/actions/posts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { imageUrl } from "@/lib/images";
import { slugify } from "@/lib/slugify";
import { ACCEPTED_IMAGE_TYPES, compressImage, randomFileName, uploadToStorage } from "@/lib/upload";
import { cn } from "@/lib/utils";
import { postSchema, type PostFormData, type PostFormInput } from "@/lib/validation/admin";
import { ConfirmDelete } from "./confirm-delete";
import { RichTextEditor } from "./rich-text-editor";

interface Props {
  isNew: boolean;
  initial: PostFormInput;
  /** Initial Tiptap content (JSON preferred, falls back to stored HTML). */
  initialContent: JSONContent | string | null;
  /** Public slug currently live (for the "View post" link). */
  liveSlug: string | null;
}

export function PostEditor({ isNew, initial, initialContent, liveSlug }: Props) {
  const router = useRouter();
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [coverUploading, setCoverUploading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const coverInput = useRef<HTMLInputElement>(null);

  const form = useForm<PostFormInput, unknown, PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: initial,
    mode: "onTouched",
  });
  const {
    register,
    control,
    handleSubmit,
    setValue,
    setError,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = form;

  const postId = initial.id;
  const [title, status, coverImage, excerpt, seoTitle, seoDescription] = useWatch({
    control,
    name: ["title", "status", "coverImage", "excerpt", "seoTitle", "seoDescription"],
  });

  // Warn before leaving with unsaved changes.
  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [isDirty]);

  async function onCoverChosen(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setCoverUploading(true);
    try {
      const compressed = await compressImage(file, 2000);
      const path = `posts/${postId}/cover-${randomFileName()}`;
      await uploadToStorage("blog-images", path, compressed);
      setValue("coverImage", path, { shouldDirty: true, shouldValidate: true });
      toast.success("Cover uploaded. Remember to save the post.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setCoverUploading(false);
    }
  }

  async function onSubmit(values: PostFormData) {
    setFormError(null);
    const res = await savePost(values);
    if (!res.ok) {
      setFormError(res.message);
      for (const [field, msgs] of Object.entries(res.fieldErrors ?? {})) {
        if (msgs?.[0]) setError(field as keyof PostFormInput, { message: msgs[0] }, { shouldFocus: true });
      }
      toast.error(res.message);
      return;
    }
    toast.success(values.status === "published" ? "Post published." : "Draft saved.");
    reset(values); // clear the dirty state
    if (isNew) router.replace(`/secured/admin/posts/${postId}`);
    else router.refresh();
  }

  const err = (k: keyof PostFormInput) => errors[k]?.message as string | undefined;
  const describe = (id: string, error?: string, hint?: boolean) =>
    [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-6 xl:grid-cols-[1fr_20rem]">
      <div className="min-w-0 space-y-6">
        {formError && (
          <p role="alert" className="rounded-md border border-destructive/40 bg-red-50 p-3 text-sm text-destructive">
            {formError}
          </p>
        )}

        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            {...register("title", {
              onChange: (e) => {
                if (!slugTouched) setValue("slug", slugify(e.target.value), { shouldDirty: true });
              },
            })}
            className="h-11 text-lg"
            aria-invalid={err("title") ? true : undefined}
            aria-describedby={describe("title", err("title"))}
          />
          <FieldError id="title" message={err("title")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="slug">URL slug</Label>
          <div className="flex items-center rounded-md border border-input bg-background focus-within:ring-[3px] focus-within:ring-ring/40">
            <span className="pl-3 text-sm text-muted-foreground" aria-hidden="true">/blog/</span>
            <input
              id="slug"
              {...register("slug", { onChange: () => setSlugTouched(true) })}
              className="h-9 min-w-0 flex-1 bg-transparent pr-3 text-sm outline-none"
              aria-invalid={err("slug") ? true : undefined}
              aria-describedby={describe("slug", err("slug"), true)}
            />
            {slugTouched && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSlugTouched(false);
                  setValue("slug", slugify(title), { shouldDirty: true, shouldValidate: true });
                }}
              >
                Regenerate
              </Button>
            )}
          </div>
          <p id="slug-hint" className="text-sm text-muted-foreground">
            {isNew
              ? "Created from the title. Lowercase letters, numbers and hyphens."
              : "Changing the slug of a published post breaks existing links to it."}
          </p>
          <FieldError id="slug" message={err("slug")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="excerpt">Excerpt</Label>
          <Textarea
            id="excerpt"
            rows={3}
            {...register("excerpt")}
            aria-invalid={err("excerpt") ? true : undefined}
            aria-describedby={describe("excerpt", err("excerpt"), true)}
          />
          <p id="excerpt-hint" className="text-sm text-muted-foreground">
            A one or two sentence summary shown on the blog index. {excerpt?.length ?? 0}/500
          </p>
          <FieldError id="excerpt" message={err("excerpt")} />
        </div>

        <div className="space-y-2">
          <p id="content-label" className="text-sm font-medium">Content</p>
          <RichTextEditor
            postId={postId}
            initialContent={initialContent}
            labelledBy="content-label"
            describedBy={err("contentHtml") ? "content-error" : undefined}
            invalid={!!err("contentHtml")}
            onChange={(html, json) => {
              setValue("contentHtml", html, { shouldDirty: true });
              setValue("contentJson", json, { shouldDirty: true });
            }}
          />
          <FieldError id="content" message={err("contentHtml")} />
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Publishing</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="status">Published</Label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Switch
                    id="status"
                    checked={field.value === "published"}
                    onCheckedChange={(on) => field.onChange(on ? "published" : "draft")}
                    aria-describedby="status-hint"
                  />
                )}
              />
            </div>
            <p id="status-hint" className="text-sm text-muted-foreground">
              {status === "published" ? "Visible on the website once saved." : "Draft: only visible to admins."}
            </p>
            <div className="space-y-2">
              <Label htmlFor="publishedDate">Publish date</Label>
              <Input
                id="publishedDate"
                type="date"
                {...register("publishedDate")}
                aria-invalid={err("publishedDate") ? true : undefined}
                aria-describedby={describe("publishedDate", err("publishedDate"), true)}
              />
              <p id="publishedDate-hint" className="text-sm text-muted-foreground">
                Leave empty to use today. A future date schedules the post (it may take up to an hour to appear).
              </p>
              <FieldError id="publishedDate" message={err("publishedDate")} />
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <Button type="submit" disabled={isSubmitting || coverUploading} className="flex-1">
                {isSubmitting ? <LoaderCircle aria-hidden="true" className="animate-spin" /> : <Save aria-hidden="true" />}
                {status === "published" ? "Save & publish" : "Save draft"}
              </Button>
              {liveSlug && (
                <Button asChild variant="outline">
                  <Link href={`/blog/${liveSlug}`} target="_blank">
                    <ExternalLink aria-hidden="true" /> View
                    <span className="sr-only"> post on the site (opens in a new tab)</span>
                  </Link>
                </Button>
              )}
            </div>
            {isDirty && <p className="text-sm text-amber-700" role="status">You have unsaved changes.</p>}
            {!isNew && (
              <div className="border-t pt-4">
                <ConfirmDelete
                  withText
                  itemLabel="this post"
                  description="The post and all images uploaded for it will be permanently deleted."
                  onConfirm={() => deletePost(postId)}
                  onDeleted={() => {
                    reset(initial); // avoid the unsaved-changes prompt
                    router.replace("/secured/admin/posts");
                  }}
                />
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Cover image</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {coverImage ? (
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element -- admin preview */}
                <img src={imageUrl(coverImage, "blog-images")} alt="" className="aspect-[16/9] w-full rounded-md bg-muted object-cover" />
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={() => setValue("coverImage", "", { shouldDirty: true, shouldValidate: true })}
                >
                  <X aria-hidden="true" />
                  <span className="sr-only">Remove cover image</span>
                </Button>
              </div>
            ) : (
              <p className="rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground">No cover image</p>
            )}
            <input ref={coverInput} type="file" accept={ACCEPTED_IMAGE_TYPES} className="hidden" onChange={onCoverChosen} tabIndex={-1} />
            <Button type="button" variant="outline" className="w-full" disabled={coverUploading} onClick={() => coverInput.current?.click()}>
              {coverUploading ? <LoaderCircle aria-hidden="true" className="animate-spin" /> : <ImagePlus aria-hidden="true" />}
              {coverUploading ? "Uploading…" : coverImage ? "Replace image" : "Upload image"}
            </Button>
            <p className="text-sm text-muted-foreground">JPEG, PNG, WebP or AVIF. Large photos are compressed automatically.</p>
            <FieldError id="coverImage" message={err("coverImage")} />
            {coverImage && (
              <div className="space-y-2">
                <Label htmlFor="coverImageAlt">Alt text (required)</Label>
                <Input
                  id="coverImageAlt"
                  {...register("coverImageAlt")}
                  aria-invalid={err("coverImageAlt") ? true : undefined}
                  aria-describedby={describe("coverImageAlt", err("coverImageAlt"))}
                />
                <FieldError id="coverImageAlt" message={err("coverImageAlt")} />
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Search engines</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="seoTitle">SEO title</Label>
              <Input
                id="seoTitle"
                {...register("seoTitle")}
                placeholder={title}
                aria-invalid={err("seoTitle") ? true : undefined}
                aria-describedby={describe("seoTitle", err("seoTitle"), true)}
              />
              <p id="seoTitle-hint" className={cn("text-sm", (seoTitle?.length ?? 0) > 60 ? "text-amber-700" : "text-muted-foreground")}>
                {seoTitle?.length ?? 0}/70. Defaults to the post title.
              </p>
              <FieldError id="seoTitle" message={err("seoTitle")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="seoDescription">SEO description</Label>
              <Textarea
                id="seoDescription"
                rows={3}
                {...register("seoDescription")}
                placeholder={excerpt}
                aria-invalid={err("seoDescription") ? true : undefined}
                aria-describedby={describe("seoDescription", err("seoDescription"), true)}
              />
              <p id="seoDescription-hint" className={cn("text-sm", (seoDescription?.length ?? 0) > 155 ? "text-amber-700" : "text-muted-foreground")}>
                {seoDescription?.length ?? 0}/170. Defaults to the excerpt.
              </p>
              <FieldError id="seoDescription" message={err("seoDescription")} />
            </div>
          </CardContent>
        </Card>
      </div>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={`${id}-error`} className="text-sm font-medium text-destructive">
      {message}
    </p>
  );
}
