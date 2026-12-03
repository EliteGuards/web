"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, LoaderCircle, Pencil } from "lucide-react";
import { toast } from "sonner";
import { galleryCategories, galleryCategoryLabel } from "@content/gallery";
import { deleteGalleryItem, reorderGallery, updateGalleryItem } from "@/actions/gallery";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { galleryMetaSchema, type GalleryMetaInput } from "@/lib/validation/admin";
import { ConfirmDelete } from "./confirm-delete";

export interface AdminGalleryItem {
  id: string;
  url: string;
  alt: string;
  caption: string | null;
  category: string;
}

export function GalleryGridAdmin({ items: initial }: { items: AdminGalleryItem[] }) {
  // Local order for optimistic drag-and-drop; resynced when the server sends new items.
  const [items, setItems] = useState(initial);
  const [prevInitial, setPrevInitial] = useState(initial);
  if (initial !== prevInitial) {
    setPrevInitial(initial);
    setItems(initial);
  }
  const [saving, startSaving] = useTransition();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  function onDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return;
    const before = items;
    const from = items.findIndex((i) => i.id === active.id);
    const to = items.findIndex((i) => i.id === over.id);
    const next = arrayMove(items, from, to);
    setItems(next);
    startSaving(async () => {
      const res = await reorderGallery(next.map((i) => i.id));
      if (res.ok) toast.success("Order saved.");
      else {
        setItems(before);
        toast.error(res.message);
      }
    });
  }

  if (items.length === 0) {
    return <p className="rounded-lg border bg-card p-8 text-center text-muted-foreground">No photos yet.</p>;
  }

  const labelFor = (id: string | number) => {
    const i = items.findIndex((x) => x.id === id);
    return i >= 0 ? `photo ${i + 1}, ${items[i].alt}` : "photo";
  };

  return (
    <div>
      <p className="mb-3 flex items-center gap-2 text-sm text-muted-foreground" role="status">
        {saving ? (
          <>
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> Saving order…
          </>
        ) : (
          "Drag the handle to reorder. With a keyboard: focus a handle, press Space, use the arrow keys, then Space again."
        )}
      </p>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={onDragEnd}
        accessibility={{
          announcements: {
            onDragStart: ({ active }) => `Picked up ${labelFor(active.id)}.`,
            onDragOver: ({ active, over }) =>
              over ? `${labelFor(active.id)} is over position ${items.findIndex((i) => i.id === over.id) + 1}.` : undefined,
            onDragEnd: ({ active, over }) =>
              over ? `Dropped ${labelFor(active.id)} at position ${items.findIndex((i) => i.id === over.id) + 1}.` : "Dropped.",
            onDragCancel: ({ active }) => `Moving ${labelFor(active.id)} was cancelled.`,
          },
        }}
      >
        <SortableContext items={items.map((i) => i.id)} strategy={rectSortingStrategy}>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 2xl:grid-cols-4">
            {items.map((item, index) => (
              <SortableCard key={item.id} item={item} position={index + 1} />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </div>
  );
}

function SortableCard({ item, position }: { item: AdminGalleryItem; position: number }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id: item.id,
  });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn("overflow-hidden rounded-lg border bg-card", isDragging && "relative z-10 shadow-lg ring-2 ring-ring")}
    >
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element -- admin thumbnail */}
        <img src={item.url} alt={item.alt} loading="lazy" className="aspect-[4/3] w-full bg-muted object-cover" />
        <button
          ref={setActivatorNodeRef}
          type="button"
          {...attributes}
          {...listeners}
          aria-label={`Reorder photo ${position}: ${item.alt}`}
          className="absolute top-2 left-2 inline-flex size-9 cursor-grab touch-none items-center justify-center rounded-md bg-background/90 shadow active:cursor-grabbing"
        >
          <GripVertical aria-hidden="true" className="size-4" />
        </button>
      </div>
      <div className="flex items-start gap-1 p-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium" title={item.caption ?? item.alt}>
            {item.caption || <span className="text-muted-foreground italic">No caption</span>}
          </p>
          <p className="text-xs text-muted-foreground">{galleryCategoryLabel(item.category)}</p>
        </div>
        <EditItemDialog item={item} />
        <ConfirmDelete
          itemLabel={`photo ${position}`}
          description="The photo will be removed from the gallery and its file deleted from storage."
          onConfirm={() => deleteGalleryItem(item.id)}
        />
      </div>
    </li>
  );
}

function EditItemDialog({ item }: { item: AdminGalleryItem }) {
  const [open, setOpen] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<GalleryMetaInput>({
    resolver: zodResolver(galleryMetaSchema),
    defaultValues: { alt: item.alt, caption: item.caption ?? "", category: item.category as GalleryMetaInput["category"] },
  });
  const id = (n: string) => `edit-${item.id}-${n}`;

  async function onSubmit(values: GalleryMetaInput) {
    const res = await updateGalleryItem(item.id, values);
    if (res.ok) {
      toast.success("Photo updated.");
      setOpen(false);
    } else toast.error(res.message);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (o) reset({ alt: item.alt, caption: item.caption ?? "", category: item.category as GalleryMetaInput["category"] });
      }}
    >
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Pencil aria-hidden="true" />
          <span className="sr-only">Edit details for {item.alt}</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <DialogHeader>
            <DialogTitle>Edit photo details</DialogTitle>
            <DialogDescription>Changes appear on the public gallery straight away.</DialogDescription>
          </DialogHeader>
          {/* eslint-disable-next-line @next/next/no-img-element -- admin preview */}
          <img src={item.url} alt="" className="my-4 max-h-48 w-full rounded-md bg-muted object-contain" />
          <div className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor={id("alt")}>Alt text (required)</Label>
              <Input id={id("alt")} {...register("alt")} aria-invalid={errors.alt ? true : undefined} aria-describedby={errors.alt ? id("alt-error") : undefined} />
              {errors.alt && <p id={id("alt-error")} className="text-sm text-destructive">{errors.alt.message}</p>}
            </div>
            <div className="space-y-1">
              <Label htmlFor={id("caption")}>Caption (optional)</Label>
              <Input id={id("caption")} {...register("caption")} />
            </div>
            <div className="space-y-1">
              <Label htmlFor={id("category")}>Category</Label>
              <select
                id={id("category")}
                {...register("category")}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                aria-invalid={errors.category ? true : undefined}
              >
                {galleryCategories.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
              {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
            </div>
          </div>
          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <LoaderCircle aria-hidden="true" className="animate-spin" />} Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
