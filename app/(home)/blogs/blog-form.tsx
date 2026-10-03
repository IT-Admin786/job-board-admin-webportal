"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FileText, ImageIcon, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";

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

import { BLOG_EXCERPT_MAX_LENGTH, PATHS } from "@/lib/constants";
import {
  Blog,
  BlogFormValues,
  blogSchema,
  blogsDefaultValues,
} from "@/lib/schemas/blogs";
import { debugLog, slugify, stripHtml } from "@/lib/utils";

interface BlogFormProps {
  defaultValues?: Blog;
}

const BlogForm = ({ defaultValues }: BlogFormProps) => {
  const isEdit = defaultValues !== undefined;
  const operation = isEdit ? "Edit" : "Create";
  const router = useRouter();

  const {
    reset,
    handleSubmit,
    control,
    getValues,
    setValue,
    formState: { isSubmitting },
  } = useForm<BlogFormValues>({
    resolver: zodResolver(blogSchema),
    defaultValues: defaultValues ?? blogsDefaultValues,
  });

  const setFieldsFromTitle = () => {
    const title = getValues("title").trim();

    if (!title) return;

    setValue("slug", slugify(title), { shouldValidate: true });
    setValue("meta_title", title, { shouldValidate: true });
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

    setValue("meta_description", excerpt, { shouldValidate: true });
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

  const onSubmit = (payload: BlogFormValues) => {
    debugLog.info("Blog Form Payload", payload);

    if (isEdit) {
      router.push(PATHS.BLOG_MANAGEMENT.BLOGS);
      return;
    }

    reset(blogsDefaultValues);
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
      <form onSubmit={handleSubmit(onSubmit)} className="w-full p-6">
        <div className="grid grid-cols-12 gap-4 items-start">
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
                      containerClassName="lg:col-span-12"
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
                      className="lg:col-span-12"
                      editorProps={{
                        ref: field.ref,
                        value: field.value,
                        onChange: field.onChange,
                        onBlur: () => {
                          field.onBlur();
                          setExcerptFromContent();
                        },
                        variant: "full",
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
                        className="lg:col-span-12"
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
                    name="featured_image"
                    control={control}
                    render={({ field, fieldState }) => (
                      <FileUpload
                        label="Featured Image"
                        accept="image/*"
                        file={field.value ?? undefined}
                        onFileChange={(file) => field.onChange(file)}
                        loading={isSubmitting}
                        containerClassName="lg:col-span-12"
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
                    name="meta_title"
                    control={control}
                    render={({ field, fieldState }) => (
                      <InputWithLabel
                        label="Meta Title"
                        containerClassName="lg:col-span-12"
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
                    name="meta_keywords"
                    control={control}
                    render={({ field, fieldState }) => (
                      <InputWithLabel
                        label="Meta Keywords"
                        containerClassName="lg:col-span-12"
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
                        containerClassName="lg:col-span-12"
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
                    name="meta_description"
                    control={control}
                    render={({ field, fieldState }) => (
                      <TextareaWithLabel
                        label="Meta Description"
                        className="lg:col-span-12"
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
          <Button type="submit" loading={isSubmitting}>
            Submit
          </Button>
        </div>
      </form>
    </>
  );
};

export { BlogForm };
