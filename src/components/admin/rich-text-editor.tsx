"use client";

import { useState } from "react";
import { EditorContent, useEditor, useEditorState, type Editor, type JSONContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import {
  Bold,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  LoaderCircle,
  Minus,
  Quote,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { imageUrl } from "@/lib/images";
import { ACCEPTED_IMAGE_TYPES, compressImage, randomFileName, uploadToStorage } from "@/lib/upload";
import { cn } from "@/lib/utils";

interface Props {
  postId: string;
  initialContent: JSONContent | string | null;
  onChange: (html: string, json: JSONContent) => void;
  invalid?: boolean;
  labelledBy: string;
  describedBy?: string;
}

const SAFE_HREF = /^(https?:\/\/|mailto:|tel:|\/)/i;

export function RichTextEditor({ postId, initialContent, onChange, invalid, labelledBy, describedBy }: Props) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, autolink: true, defaultProtocol: "https" },
      }),
      Image.configure({ inline: false }),
    ],
    content: initialContent ?? "",
    editorProps: {
      attributes: {
        class: "prose-post min-h-80 px-4 py-3 focus:outline-none",
        role: "textbox",
        "aria-multiline": "true",
        "aria-labelledby": labelledBy,
        ...(describedBy ? { "aria-describedby": describedBy } : {}),
      },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML(), editor.getJSON()),
  });

  return (
    <div
      className={cn(
        "rounded-md border border-input bg-background focus-within:ring-[3px] focus-within:ring-ring/40",
        invalid && "border-destructive",
      )}
    >
      {editor ? <Toolbar editor={editor} postId={postId} /> : <div className="h-11 border-b" />}
      <EditorContent editor={editor} />
    </div>
  );
}

function Toolbar({ editor, postId }: { editor: Editor; postId: string }) {
  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      strike: e.isActive("strike"),
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      bullet: e.isActive("bulletList"),
      ordered: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      link: e.isActive("link"),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });

  const [linkOpen, setLinkOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkError, setLinkError] = useState("");

  const [fileInput, setFileInput] = useState<HTMLInputElement | null>(null);
  const [pendingImage, setPendingImage] = useState<{ file: File; preview: string } | null>(null);
  const [imageAlt, setImageAlt] = useState("");
  const [imageError, setImageError] = useState("");
  const [uploading, setUploading] = useState(false);

  const chain = () => editor.chain().focus();

  function openLinkDialog() {
    setLinkUrl(editor.getAttributes("link").href ?? "");
    setLinkError("");
    setLinkOpen(true);
  }

  function applyLink(e: React.FormEvent) {
    e.preventDefault();
    // Portalled dialogs still bubble React events to the post form; don't submit it.
    e.stopPropagation();
    const url = linkUrl.trim();
    if (!url) {
      chain().extendMarkRange("link").unsetLink().run();
      setLinkOpen(false);
      return;
    }
    if (!SAFE_HREF.test(url)) {
      setLinkError("Links must start with https://, http://, mailto:, tel: or /");
      return;
    }
    chain().extendMarkRange("link").setLink({ href: url }).run();
    setLinkOpen(false);
  }

  function chooseImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setPendingImage({ file, preview: URL.createObjectURL(file) });
    setImageAlt("");
    setImageError("");
  }

  async function insertImage(e: React.FormEvent) {
    e.preventDefault();
    // Portalled dialogs still bubble React events to the post form; don't submit it.
    e.stopPropagation();
    if (!pendingImage) return;
    if (imageAlt.trim().length < 3) {
      setImageError("Describe the image for people who can't see it.");
      return;
    }
    setUploading(true);
    try {
      const compressed = await compressImage(pendingImage.file, 1600);
      const path = `posts/${postId}/${randomFileName()}`;
      await uploadToStorage("blog-images", path, compressed);
      chain().setImage({ src: imageUrl(path, "blog-images"), alt: imageAlt.trim() }).run();
      URL.revokeObjectURL(pendingImage.preview);
      setPendingImage(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  }

  const buttons: { label: string; icon: React.ElementType; active?: boolean; disabled?: boolean; run: () => void }[] = [
    { label: "Heading 2", icon: Heading2, active: state.h2, run: () => chain().toggleHeading({ level: 2 }).run() },
    { label: "Heading 3", icon: Heading3, active: state.h3, run: () => chain().toggleHeading({ level: 3 }).run() },
    { label: "Bold", icon: Bold, active: state.bold, run: () => chain().toggleBold().run() },
    { label: "Italic", icon: Italic, active: state.italic, run: () => chain().toggleItalic().run() },
    { label: "Underline", icon: Underline, active: state.underline, run: () => chain().toggleUnderline().run() },
    { label: "Strikethrough", icon: Strikethrough, active: state.strike, run: () => chain().toggleStrike().run() },
    { label: "Bulleted list", icon: List, active: state.bullet, run: () => chain().toggleBulletList().run() },
    { label: "Numbered list", icon: ListOrdered, active: state.ordered, run: () => chain().toggleOrderedList().run() },
    { label: "Quote", icon: Quote, active: state.quote, run: () => chain().toggleBlockquote().run() },
    { label: "Divider", icon: Minus, run: () => chain().setHorizontalRule().run() },
    { label: "Link", icon: Link2, active: state.link, run: openLinkDialog },
    { label: "Insert image", icon: ImagePlus, run: () => fileInput?.click() },
    { label: "Undo", icon: Undo2, disabled: !state.canUndo, run: () => chain().undo().run() },
    { label: "Redo", icon: Redo2, disabled: !state.canRedo, run: () => chain().redo().run() },
  ];

  return (
    <>
      <div role="toolbar" aria-label="Formatting" className="flex flex-wrap gap-0.5 border-b bg-muted/60 p-1">
        {buttons.map(({ label, icon: Icon, active, disabled, run }) => (
          <Button
            key={label}
            type="button"
            variant="ghost"
            size="icon"
            title={label}
            aria-label={label}
            aria-pressed={active === undefined ? undefined : active}
            disabled={disabled}
            onClick={run}
            className={cn("size-9", active && "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground")}
          >
            <Icon aria-hidden="true" />
          </Button>
        ))}
        <input ref={setFileInput} type="file" accept={ACCEPTED_IMAGE_TYPES} className="hidden" onChange={chooseImage} tabIndex={-1} />
      </div>

      <Dialog open={linkOpen} onOpenChange={setLinkOpen}>
        <DialogContent>
          <form onSubmit={applyLink}>
            <DialogHeader>
              <DialogTitle>Link</DialogTitle>
              <DialogDescription>Paste a web address. Leave it empty to remove the link.</DialogDescription>
            </DialogHeader>
            <div className="my-4 space-y-2">
              <Label htmlFor="link-url">URL</Label>
              <Input
                id="link-url"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://"
                aria-invalid={linkError ? true : undefined}
                aria-describedby={linkError ? "link-url-error" : undefined}
                autoFocus
              />
              {linkError && <p id="link-url-error" className="text-sm text-destructive">{linkError}</p>}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setLinkOpen(false)}>Cancel</Button>
              <Button type="submit">Apply</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={pendingImage !== null}
        onOpenChange={(open) => {
          if (!open && !uploading) {
            if (pendingImage) URL.revokeObjectURL(pendingImage.preview);
            setPendingImage(null);
          }
        }}
      >
        <DialogContent>
          <form onSubmit={insertImage}>
            <DialogHeader>
              <DialogTitle>Insert image</DialogTitle>
              <DialogDescription>The image is resized and compressed before upload.</DialogDescription>
            </DialogHeader>
            {pendingImage && (
              // eslint-disable-next-line @next/next/no-img-element -- local blob preview
              <img src={pendingImage.preview} alt="" className="my-4 max-h-56 w-full rounded-md object-contain bg-muted" />
            )}
            <div className="space-y-2">
              <Label htmlFor="image-alt">Alt text (required)</Label>
              <Input
                id="image-alt"
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder="e.g. Officer checking visitor ID at reception"
                aria-invalid={imageError ? true : undefined}
                aria-describedby="image-alt-help"
                autoFocus
              />
              <p id="image-alt-help" className={cn("text-sm", imageError ? "text-destructive" : "text-muted-foreground")}>
                {imageError || "Describe what the image shows for people using screen readers."}
              </p>
            </div>
            <DialogFooter className="mt-4">
              <Button type="submit" disabled={uploading}>
                {uploading && <LoaderCircle aria-hidden="true" className="animate-spin" />}
                {uploading ? "Uploading…" : "Insert image"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
