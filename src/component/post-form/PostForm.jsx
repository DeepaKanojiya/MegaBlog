import React, { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "..";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PostForm({ post }) {
    const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);

    const slugTransform = useCallback((value) => {
        return value
            ?.trim()
            .toLowerCase()
            .replace(/[^a-zA-Z\d\s]+/g, "-")
            .replace(/\s+/g, "-");
    }, []);

    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title" && !post) {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });
        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue, post]);

    const submit = async (data) => {
        try {
            if (post) {
                const file = data.image?.[0] ? await appwriteService.uploadFile(data.image[0]) : null;
                if (file && post.featuredimage) {
                    await appwriteService.deleteFile(post.featuredimage);
                }

                const updatedPost = await appwriteService.updatePost(post.$id, {
                    ...data,
                    featuredimage: file ? file.$id : post.featuredimage,
                });

                if (updatedPost) navigate(`/post/${updatedPost.$id}`);
            } else {
                const file = await appwriteService.uploadFile(data.image[0]);
                if (!file) return alert("Image upload failed");

                const dbPost = await appwriteService.createPost({
                    ...data,
                    featuredimage: file.$id,
                    userId: userData?.$id,
                });

                if (dbPost) navigate(`/post/${dbPost.$id}`);
            }
        } catch (error) {
            console.error("Form submission error:", error);
            alert("Something went wrong!");
        }
    };

    return (
       <form onSubmit={handleSubmit(submit)} className="flex flex-col md:flex-row flex-wrap">
  {/* Left Column - Title, Slug, Content */}
  <div className="w-full md:w-2/3 px-2">
    <Input
      label="Title :"
      placeholder="Title"
      className="mb-4"
      {...register("title", { required: true })}
    />
    <Input
      label="Slug :"
      placeholder="Slug"
      className="mb-4"
      {...register("slug", { required: true })}
      onInput={(e) =>
        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true })
      }
    />
    <RTE
      label="Content :"
      name="content"
      control={control}
      defaultValue={getValues("content")}
    />
  </div>

  {/* Right Column - Image, Status, Button */}
  <div className="w-full md:w-1/3 px-2 mt-6 md:mt-0">
    <Input
      label="Featured Image :"
      type="file"
      className="mb-4"
      accept="image/png, image/jpg, image/jpeg, image/gif"
      {...register("image", { required: !post })}
    />

    {post?.featuredimage && (
      <div className="w-full mb-4">
        <img
          src={appwriteService.getFilePreview(post.featuredimage)}
          alt={post.title}
          className="rounded-lg w-full object-cover"
        />
      </div>
    )}

    <Select
      options={["active", "inactive"]}
      label="Status"
      className="mb-4"
      {...register("status", { required: true })}
    />

    <Button
      type="submit"
      bgColor={post ? "bg-green-500" : undefined}
      className="w-full"
    >
      {post ? "Update" : "Submit"}
    </Button>
  </div>
</form>

    );
}
