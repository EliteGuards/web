"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImagePlus, LoaderCircle, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { galleryCategories } from "@content/gallery";
import { addGalleryItems } from "@/actions/gallery";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";
import { ACCEPTED_IMAGE_TYPES, compressImage, imageDimensions, randomFileName, uploadToStorage } from "@/lib/upload";
import { cn } from "@/lib/utils";
import { galleryMetaSchema } from "@/lib/validation/admin";

const formSchema = z.object({
  items: z.array(galleryMetaSchema.extend({ key: z.string() })),
});
type FormInput = z.input<typeof formSchema>;
type FormData = z.output<typeof formSchema>;

interface Staged {
  file: File; // already compressed
  preview: string;
  width: number | null;
  height: number | null;
}

const selectClass =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm aria-[invalid=true]:border-destructive";

export function GalleryUploader() {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const [staged, setStaged] = useState<Record<string, Staged>>({});
  // Mirror for cleanup on unmount (effects may read refs).
  const stagedForCleanup = useRef(staged);
  useEffect(() => {
    stagedForCleanup.current = staged;
  }, [staged]);
  const [processing, setProcessing] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const { control, register, handleSubmit, reset, formState: { errors } } = useForm<FormInput, unknown, FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { items: [] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items", keyName: "fieldId" });

  // Free object URLs on unmount.
  useEffect(() => {
    const ref = stagedForCleanup;
    return () => Object.values(ref.current).forEach((s) => URL.revokeObjectURL(s.preview));
  }, []);

  async function addFiles(files: FileList | File[]) {
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (list.length === 0) return;
    setProcessing((n) => n + list.length);
    for (const original of list) {
      try {
        const file = await compressImage(original, 2000);
        const dims = await imageDimensions(file);
        const key = crypto.randomUUID();
        const entry: Staged = {
          file,
          preview: URL.createObjectURL(file),
          width: dims?.width ?? null,
          height: dims?.height ?? null,
        };
        setStaged((prev) => ({ ...prev, [key]: entry }));
        append({ key, alt: "", caption: "", category: "" }, { shouldFocus: false });
      } catch (err) {
        toast.error(err instanceof Error ? err.message : `Couldn't process ${original.name}.`);
      } finally {
        setProcessing((n) => n - 1);
      }
    }
  }

  function discard(index: number, key: string) {
    const s = staged[key];
    if (s) URL.revokeObjectURL(s.preview);
    setStaged((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
    remove(index);
  }

  async function onSubmit({ items }: FormData) {
    setUploading(true);
    const uploaded: string[] = [];
    try {
      const records = [];
      for (const item of items) {
        const s = staged[item.key];
        if (!s) continue;
        const path = `items/${randomFileName()}`;
        await uploadToStorage("gallery", path, s.file);
        uploaded.push(path);
        records.push({
          imagePath: path,
          alt: item.alt,
          caption: item.caption,
          category: item.category,
          width: s.width,
          height: s.height,
        });
      }
      const res = await addGalleryItems(records);
      if (!res.ok) throw new Error(res.message);

      toast.success(`${records.length} photo${records.length === 1 ? "" : "s"} added to the gallery.`);
      Object.values(staged).forEach((s) => URL.revokeObjectURL(s.preview));
      setStaged({});
      reset({ items: [] });
      router.refresh();
    } catch (err) {
      // Remove any files that made it to Storage before the failure.
      if (uploaded.length) await createClient().storage.from("gallery").remove(uploaded);
      toast.error(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Add photos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            addFiles(e.dataTransfer.files);
          }}
          className={cn(
            "flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-8 text-center",
            dragOver && "border-primary bg-muted",
          )}
        >
          <ImagePlus aria-hidden="true" className="size-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Drag photos here, or choose files. Photos are resized and compressed before upload, so large phone photos are fine.
          </p>
          <input
            ref={fileInput}
            id="gallery-files"
            aria-label="Choose photos to upload"
            type="file"
            multiple
            accept={ACCEPTED_IMAGE_TYPES}
            className="sr-only"
            onChange={(e) => {
              if (e.target.files) addFiles(e.target.files);
              e.target.value = "";
            }}
          />
          <Button type="button" variant="outline" onClick={() => fileInput.current?.click()} disabled={uploading}>
            Choose photos
          </Button>
          {processing > 0 && (
            <p role="status" className="flex items-center gap-2 text-sm">
              <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> Compressing {processing} photo
              {processing === 1 ? "" : "s"}…
            </p>
          )}
        </div>

        {fields.length > 0 && (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Add alt text and a category for each photo. Alt text describes the photo for people using screen
              readers and is required.
            </p>
            <ul className="space-y-3">
              {fields.map((field, index) => {
                const s = staged[field.key];
                const e = errors.items?.[index];
                const id = (name: string) => `staged-${field.key}-${name}`;
                return (
                  <li key={field.fieldId} className="grid gap-3 rounded-lg border p-3 sm:grid-cols-[8rem_1fr_auto]">
                    {s && (
                      // eslint-disable-next-line @next/next/no-img-element -- local blob preview
                      <img src={s.preview} alt="" className="aspect-[4/3] w-full rounded-md bg-muted object-cover sm:w-32" />
                    )}
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="space-y-1 sm:col-span-2">
                        <Label htmlFor={id("alt")}>Alt text (required)</Label>
                        <Input
                          id={id("alt")}
                          {...register(`items.${index}.alt`)}
                          placeholder="e.g. Two officers patrolling a car park at night"
                          aria-invalid={e?.alt ? true : undefined}
                          aria-describedby={e?.alt ? id("alt-error") : undefined}
                        />
                        {e?.alt && <p id={id("alt-error")} className="text-sm text-destructive">{e.alt.message}</p>}
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor={id("caption")}>Caption (optional)</Label>
                        <Input id={id("caption")} {...register(`items.${index}.caption`)} />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor={id("category")}>Category</Label>
                        <select
                          id={id("category")}
                          {...register(`items.${index}.category`)}
                          className={selectClass}
                          aria-invalid={e?.category ? true : undefined}
                          aria-describedby={e?.category ? id("category-error") : undefined}
                        >
                          <option value="">Choose…</option>
                          {galleryCategories.map((c) => (
                            <option key={c.value} value={c.value}>{c.label}</option>
                          ))}
                        </select>
                        {e?.category && <p id={id("category-error")} className="text-sm text-destructive">{e.category.message}</p>}
                      </div>
                    </div>
                    <Button type="button" variant="ghost" size="icon" onClick={() => discard(index, field.key)} disabled={uploading}>
                      <X aria-hidden="true" />
                      <span className="sr-only">Remove photo {index + 1} from upload</span>
                    </Button>
                  </li>
                );
              })}
            </ul>
            <Button type="submit" disabled={uploading || processing > 0}>
              {uploading ? <LoaderCircle aria-hidden="true" className="animate-spin" /> : <Upload aria-hidden="true" />}
              {uploading ? "Uploading…" : `Upload ${fields.length} photo${fields.length === 1 ? "" : "s"}`}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
