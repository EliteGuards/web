import { z } from "zod";
import { galleryCategories } from "@content/gallery";
import { RESERVED_SLUGS } from "@/lib/slugify";

const uuid = z.uuid("Invalid id.");

/** Storage path for a post image: posts/<postId>/<file>, or a /seed/ placeholder. */
export const postImagePath = (postId: string) =>
  new RegExp(`^(posts/${postId}/[\\w.-]+|/seed/[\\w.-]+)$`);

export const postSchema = z
  .object({
    id: uuid,
    title: z.string().trim().min(3, "Title must be at least 3 characters.").max(200, "Title is too long."),
    slug: z
      .string()
      .trim()
      .min(3, "Slug must be at least 3 characters.")
      .max(80, "Slug must be 80 characters or fewer.")
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens only.")
      .refine((s) => !RESERVED_SLUGS.includes(s), "This slug is reserved. Please choose another."),
    excerpt: z.string().trim().max(500, "Excerpt must be 500 characters or fewer."),
    contentJson: z.unknown(),
    contentHtml: z.string().max(500_000, "Post is too long."),
    coverImage: z.string().trim(),
    coverImageAlt: z.string().trim().max(200, "Alt text must be 200 characters or fewer."),
    status: z.enum(["draft", "published"]),
    /** YYYY-MM-DD; empty = now when publishing. */
    publishedDate: z
      .string()
      .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Please enter a valid date."),
    seoTitle: z.string().trim().max(70, "SEO title must be 70 characters or fewer."),
    seoDescription: z.string().trim().max(170, "SEO description must be 170 characters or fewer."),
  })
  .superRefine((v, ctx) => {
    if (v.coverImage && !postImagePath(v.id).test(v.coverImage)) {
      ctx.addIssue({ code: "custom", path: ["coverImage"], message: "Invalid cover image." });
    }
    if (v.coverImage && !v.coverImageAlt) {
      ctx.addIssue({
        code: "custom",
        path: ["coverImageAlt"],
        message: "Describe the cover image for people who can't see it.",
      });
    }
  });

export type PostFormInput = z.input<typeof postSchema>;
export type PostFormData = z.output<typeof postSchema>;

const categoryValues = galleryCategories.map((c) => c.value) as [string, ...string[]];

export const galleryMetaSchema = z.object({
  alt: z
    .string()
    .trim()
    .min(3, "Alt text is required: describe what the photo shows.")
    .max(200, "Alt text must be 200 characters or fewer."),
  caption: z.string().trim().max(200, "Caption must be 200 characters or fewer."),
  category: z.enum(categoryValues, { error: "Choose a category." }),
});

export type GalleryMetaInput = z.input<typeof galleryMetaSchema>;

export const newGalleryItemSchema = galleryMetaSchema.extend({
  imagePath: z.string().regex(/^items\/[\w.-]+$/, "Invalid image path."),
  width: z.number().int().positive().max(20000).nullable(),
  height: z.number().int().positive().max(20000).nullable(),
});

export type NewGalleryItem = z.input<typeof newGalleryItemSchema>;

export const submissionStatusSchema = z.enum(["new", "read", "handled"]);
export const submissionTypeSchema = z.enum(["service_request", "contact"]);
