"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, ImageIcon, Images, Search } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  FileUpload,
  HtmlEditorWithLabel,
  KeywordInputWithLabel,
  MediaPickerModal,
} from "@/components/common";
import InputWithLabel from "@/components/common/input-with-label";
import { TextareaWithLabel } from "@/components/common/textarea-with-label";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FieldLegend, FieldSet } from "@/components/ui/field";
import { BlogJobCategoryField } from "@/app/(home)/blogs/blog-job-category-field";
import { BlogTagsField } from "@/app/(home)/blogs/blog-tags-field";

import { createBlog, updateBlog } from "@/lib/api/blog-management/blogs";
import { BLOG_EXCERPT_MAX_LENGTH, PATHS } from "@/lib/constants";
import {
  Blog,
  BlogFormValues,
  blogSchema,
  blogsDefaultValues,
} from "@/lib/schemas/blogs";
import { BlogRequestPayload, BlogStatus } from "@/lib/types/blog-management";
import { MediaType } from "@/lib/types/master-management";
import { debugLog, getApiMessage, slugify, stripHtml } from "@/lib/utils";
import { getContentMediaIds } from "@/lib/utils/blog-management";

interface BlogFormProps {
  defaultValues?: Blog;
}

interface FeaturedImagePreview {
  name?: string;
  url: string;
}

function getFeaturedImagePreview(url?: string | null) {
  return url ? { name: url.split(/[\\/]/).pop(), url } : undefined;
}

const BlogForm = ({ defaultValues }: BlogFormProps) => {
  const isEdit = defaultValues !== undefined;
  const [isPublished] = useState<boolean>(
    defaultValues?.status === BlogStatus.PUBLISHED,
  );
  const [featuredImagePreview, setFeaturedImagePreview] = useState<
    FeaturedImagePreview | undefined
  >(getFeaturedImagePreview(defaultValues?.featuredImage));
  const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);
  const operation = isEdit ? "Edit" : "Create";
  const router = useRouter();
  const params = useParams();
  const {
    handleSubmit,
    control,
    getValues,
    setValue,
    getFieldState,
    formState: { isSubmitting },
  } = useForm<BlogFormValues>({
    resolver: zodResolver(blogSchema),
    defaultValues: defaultValues
      ? {
          ...defaultValues,
          excerpt: defaultValues.excerpt ?? "",
          featuredImage: undefined,
          metaTitle: defaultValues.metaTitle ?? "",
          metaDescription: defaultValues.metaDescription ?? "",
          metaKeywords: defaultValues.metaKeywords ?? "",
          tags: defaultValues.categories ?? [],
          jobCategoryId: defaultValues.jobCategoryId ?? null,
          featuredMediaId: null,
        }
      : blogsDefaultValues,
  });

  const setFieldsFromTitle = () => {
    const title = getValues("title").trim();

    if (!title) return;

    setValue("slug", slugify(title), { shouldValidate: true });
    setValue("metaTitle", title, { shouldValidate: true });
  };

  const setExcerptFromContent = () => {
    const excerpt = stripHtml(getValues("content")).slice(
      0,
      BLOG_EXCERPT_MAX_LENGTH,
    );

    if (!excerpt) return;

    setValue("excerpt", excerpt, { shouldValidate: true });
    setMetaDescriptionFromExcerpt();
  };

  const setMetaDescriptionFromExcerpt = () => {
    const excerpt = getValues("excerpt").trim();

    if (!excerpt) return;

    setValue("metaDescription", excerpt, { shouldValidate: true });
  };

  // Tags are only known on edit when the blog response includes them. When it
  // doesn't, tagIds is sent only if the author changed the tags, so unseen
  // tags aren't replaced by accident.
  const areBlogTagsKnown = !isEdit || defaultValues.categories !== undefined;

  const toRequestPayload = (
    { tags, ...values }: BlogFormValues,
    status: BlogStatus,
  ): BlogRequestPayload => {
    const hasFeaturedImage = Boolean(
      values.featuredImage || values.featuredMediaId || featuredImagePreview,
    );
    const shouldSendTags = areBlogTagsKnown || getFieldState("tags").isDirty;

    return {
      ...values,
      status,
      featuredMediaId: values.featuredImage ? null : values.featuredMediaId,
      tagIds: shouldSendTags ? tags.map(({ tagId }) => tagId) : undefined,
      contentMediaIds: getContentMediaIds(
        values.content,
        defaultValues?.blogMedia,
      ),
      removeFeaturedMedia:
        isEdit && Boolean(defaultValues.featuredImage) && !hasFeaturedImage
          ? true
          : undefined,
    };
  };

  const onSubmit = async (values: BlogFormValues, status: BlogStatus) => {
    const payload = toRequestPayload(values, status);

    if (isEdit) {
      const blogId = params.blogId as string;
      debugLog.info("Blog Form Payload", blogId, payload);
      const response = await updateBlog(blogId, payload);
      if (response.success) {
        toast.success(getApiMessage(response));
        router.push(PATHS.BLOG_MANAGEMENT.BLOGS);
      } else {
        toast.error(getApiMessage(response));
      }
      return;
    }

    const response = await createBlog(payload);

    if (!response.success) {
      toast.error(getApiMessage(response));
      return;
    }

    toast.success(getApiMessage(response));
    router.push(PATHS.BLOG_MANAGEMENT.BLOGS);
  };

  const handleOnSubmit = (status: BlogStatus) => {
    return handleSubmit((values) => onSubmit(values, status));
  };

  return (
    <>
      <FieldLegend className="w-full">
        {operation} Blog
        <p className="text-muted-foreground text-sm">
          {isEdit
            ? "Update the details of this blog."
            : "Fill out the form below to create a new blog."}
        </p>
      </FieldLegend>
      <form onSubmit={(e) => e.preventDefault()} className="w-full px-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:items-start">
          <Card className="col-span-12 lg:col-span-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="size-4 text-muted-foreground" />
                Blog Content
              </CardTitle>
              <CardDescription>
                Write the title and main content of your blog.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FieldSet className="gap-6">
                <Controller
                  name="title"
                  control={control}
                  render={({ field, fieldState }) => (
                    <InputWithLabel
                      label="Title"
                      containerClassName="col-span-11 lg:col-span-12"
                      inputProps={{
                        ...field,
                        placeholder: "Enter blog title",
                        autoComplete: "off",
                        disabled: isSubmitting,
                        onBlur: () => {
                          field.onBlur();
                          setFieldsFromTitle();
                        },
                      }}
                      error={fieldState.error?.message}
                      required
                    />
                  )}
                />
                <Controller
                  name="content"
                  control={control}
                  render={({ field, fieldState }) => (
                    <HtmlEditorWithLabel
                      label="Content"
                      required
                      className="col-span-11 lg:col-span-12"
                      editorProps={{
                        ref: field.ref,
                        value: field.value,
                        onChange: field.onChange,
                        onBlur: () => {
                          field.onBlur();
                          setExcerptFromContent();
                        },
                        variant: "full",
                        allowImageUpload: true,
                        allowVideoUpload: true,
                        allowYoutubeEmbed: true,
                        disabled: isSubmitting,
                        placeholder: "Write the blog content...",
                        editorClassName: "tiptap--template",
                      }}
                      error={fieldState.error?.message}
                    />
                  )}
                />
                <Controller
                  name="jobCategoryId"
                  control={control}
                  render={({ field, fieldState }) => (
                    <BlogJobCategoryField
                      value={field.value}
                      defaultOption={
                        defaultValues?.jobCategory
                          ? {
                              label: defaultValues.jobCategory.name,
                              value: defaultValues.jobCategory.jobCategoryId,
                            }
                          : null
                      }
                      onChange={field.onChange}
                      disabled={isSubmitting}
                      error={fieldState.error?.message}
                      containerClassName="col-span-11 lg:col-span-12"
                    />
                  )}
                />
                <Controller
                  name="tags"
                  control={control}
                  render={({ field }) => (
                    <BlogTagsField
                      value={field.value}
                      onChange={field.onChange}
                      disabled={isSubmitting}
                      containerClassName="col-span-11 lg:col-span-12"
                    />
                  )}
                />
              </FieldSet>
            </CardContent>
          </Card>

          <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="size-4 text-muted-foreground" />
                  Excerpt & Image
                </CardTitle>
                <CardDescription>
                  Add a short summary and a cover image for your blog.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldSet className="gap-6">
                  <Controller
                    name="excerpt"
                    control={control}
                    render={({ field, fieldState }) => (
                      <TextareaWithLabel
                        label="Excerpt"
                        className="col-span-11 lg:col-span-12"
                        textareaProps={{
                          ...field,
                          placeholder:
                            "Generated from content, you can edit it",
                          autoComplete: "off",
                          disabled: isSubmitting,
                          className: "min-h-34",
                          onBlur: () => {
                            field.onBlur();
                            setMetaDescriptionFromExcerpt();
                          },
                        }}
                        error={fieldState.error?.message}
                        required
                      />
                    )}
                  />
                  <Controller
                    name="featuredImage"
                    control={control}
                    render={({ field, fieldState }) => (
                      <div className="col-span-11 lg:col-span-12 space-y-2">
                        <FileUpload
                          label="Featured Image"
                          accept="image/*"
                          file={field.value ?? undefined}
                          fileName={featuredImagePreview?.name}
                          previewUrl={featuredImagePreview?.url}
                          imagePreview
                          onFileChange={(file) => {
                            field.onChange(file);
                            setValue("featuredMediaId", null);
                            setFeaturedImagePreview(undefined);
                          }}
                          loading={isSubmitting}
                          error={fieldState.error?.message}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="w-full"
                          disabled={isSubmitting}
                          onClick={() => setIsMediaPickerOpen(true)}
                        >
                          <Images />
                          Choose from Media
                        </Button>
                      </div>
                    )}
                  />
                </FieldSet>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="size-4 text-muted-foreground" />
                  SEO
                </CardTitle>
                <CardDescription>
                  Help search engines find and display your blog.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FieldSet className="gap-6">
                  <Controller
                    name="metaTitle"
                    control={control}
                    render={({ field, fieldState }) => (
                      <InputWithLabel
                        label="Meta Title"
                        containerClassName="col-span-11 lg:col-span-12"
                        inputProps={{
                          ...field,
                          placeholder: "Enter a Meta Title",
                          autoComplete: "off",
                          disabled: isSubmitting,
                        }}
                        error={fieldState.error?.message}
                        required
                      />
                    )}
                  />
                  <Controller
                    name="slug"
                    control={control}
                    render={({ field, fieldState }) => (
                      <InputWithLabel
                        label="Slug"
                        containerClassName="col-span-11 lg:col-span-12"
                        inputProps={{
                          ...field,
                          placeholder: "Enter slug for the blog",
                          autoComplete: "off",
                          disabled: isSubmitting,
                        }}
                        error={fieldState.error?.message}
                        required
                      />
                    )}
                  />
                  <Controller
                    name="metaDescription"
                    control={control}
                    render={({ field, fieldState }) => (
                      <TextareaWithLabel
                        label="Meta Description"
                        className="col-span-11 lg:col-span-12"
                        textareaProps={{
                          ...field,
                          placeholder: "Enter Meta Description",
                          autoComplete: "off",
                          disabled: isSubmitting,
                          className: "min-h-34",
                        }}
                        error={fieldState.error?.message}
                        required
                      />
                    )}
                  />
                  <Controller
                    name="metaKeywords"
                    control={control}
                    render={({ field, fieldState }) => (
                      <KeywordInputWithLabel
                        label="Meta Keywords"
                        containerClassName="col-span-11 lg:col-span-12"
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="e.g. special education"
                        disabled={isSubmitting}
                        error={fieldState.error?.message}
                        required
                      />
                    )}
                  />
                </FieldSet>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="flex justify-end mt-4">
          {isEdit && isPublished ? (
            <Button
              type="button"
              loading={isSubmitting}
              onClick={handleOnSubmit(BlogStatus.PUBLISHED)}
            >
              Save Changes
            </Button>
          ) : (
            <div className="space-x-2">
              <Button
                type="button"
                variant="outline"
                loading={isSubmitting}
                onClick={handleOnSubmit(BlogStatus.DRAFT)}
              >
                Save as Draft
              </Button>
              <Button
                type="button"
                loading={isSubmitting}
                onClick={handleOnSubmit(BlogStatus.PUBLISHED)}
              >
                Save and Publish
              </Button>
            </div>
          )}
        </div>
      </form>
      {isMediaPickerOpen && (
        <MediaPickerModal
          isOpen
          mediaType={MediaType.IMAGE}
          onClose={() => setIsMediaPickerOpen(false)}
          defaultSelectedUrls={
            featuredImagePreview ? [featuredImagePreview.url] : []
          }
          onSelect={({ added: [media] }) => {
            setIsMediaPickerOpen(false);
            if (!media) return;
            setValue("featuredImage", null);
            setValue("featuredMediaId", media.mediaId);
            setFeaturedImagePreview({
              name: media.altText || media.fileName,
              url: media.fileUrl,
            });
          }}
        />
      )}
    </>
  );
};

export { BlogForm };
