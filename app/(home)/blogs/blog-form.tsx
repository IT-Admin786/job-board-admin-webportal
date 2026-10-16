"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, ImageIcon, Search } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { FileUpload, HtmlEditorWithLabel } from "@/components/common";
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

import { createBlog, updateBlog } from "@/lib/api/blog-management/blogs";
import { BLOG_EXCERPT_MAX_LENGTH, PATHS } from "@/lib/constants";
import {
  Blog,
  BlogFormValues,
  blogSchema,
  blogsDefaultValues,
} from "@/lib/schemas/blogs";
import { BlogStatus } from "@/lib/types/blog-management";
import { debugLog, getApiMessage, slugify, stripHtml } from "@/lib/utils";

interface BlogFormProps {
  defaultValues?: Blog;
}

const BlogForm = ({ defaultValues }: BlogFormProps) => {
  const isEdit = defaultValues !== undefined;
  const [isPublished] = useState<boolean>(
    defaultValues?.status === BlogStatus.PUBLISHED,
  );
  const [existingImageName, setExistingImageName] = useState(
    defaultValues?.featuredImage?.split("/").pop(),
  );
  const operation = isEdit ? "Edit" : "Create";
  const router = useRouter();
  const params = useParams();
  const {
    handleSubmit,
    control,
    getValues,
    setValue,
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

  const formatMetaKeywordsOnEnter = (
    event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
    value: string,
    onChange: (value: string) => void,
  ) => {
    if (event.key !== "Enter") return;

    event.preventDefault();
    const keywords = value?.trim() ?? "";

    if (keywords && !keywords.endsWith(",")) {
      onChange(`${keywords}, `);
    }
  };

  const onSubmit = async (payload: BlogFormValues, status: BlogStatus) => {
    if (isEdit) {
      const blogId = params.blogId as string;
      debugLog.info("Blog Form Payload", blogId, payload);
      const response = await updateBlog(blogId, { ...payload, status });
      if (response.success) {
        toast.success(getApiMessage(response));
        router.push(PATHS.BLOG_MANAGEMENT.BLOGS);
      } else {
        toast.error(getApiMessage(response));
      }
      return;
    }

    const response = await createBlog({ ...payload, status });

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
                      <FileUpload
                        label="Featured Image"
                        accept="image/*"
                        file={field.value ?? undefined}
                        fileName={existingImageName}
                        onFileChange={(file) => {
                          field.onChange(file);
                          setExistingImageName(undefined);
                        }}
                        loading={isSubmitting}
                        containerClassName="col-span-11 lg:col-span-12"
                        error={fieldState.error?.message}
                      />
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
                    name="metaKeywords"
                    control={control}
                    render={({ field, fieldState }) => (
                      <InputWithLabel
                        label="Meta Keywords"
                        containerClassName="col-span-11 lg:col-span-12"
                        inputProps={{
                          ...field,
                          placeholder: "e.g. special education, teaching",
                          autoComplete: "off",
                          disabled: isSubmitting,
                          onKeyDown: (event) => {
                            formatMetaKeywordsOnEnter(
                              event,
                              field.value,
                              field.onChange,
                            );
                          },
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
    </>
  );
};

export { BlogForm };
