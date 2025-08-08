import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../component";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth.userData);
  const isAuthor = post && userData ? post.userId === userData.$id : false;

  useEffect(() => {
    if (slug) {
      appwriteService.getPost(slug).then((post) => {
        if (post) setPost(post);
        else navigate("/");
      });
    } else navigate("/");
  }, [slug, navigate]);

  const deletePost = () => {
    appwriteService.deletePost(post.$id).then((status) => {
      if (status) {
        appwriteService.deleteFile(post.featuredimage);
        navigate("/");
      }
    });
  };

  console.log(appwriteService.getFilePreview(post.featuredimage))

  return post ? (
    <div className="py-8">
      <Container>
        <div className="w-full mb-6 relative border rounded-xl p-2 flex flex-col items-center">
          <img
            src={appwriteService.getFilePreview(post.featuredimage)}
            alt={post.title}
            className="rounded-xl w-full max-w-3xl object-cover"
          />

          {isAuthor && (
            <div className="absolute top-4 right-4 flex flex-col sm:flex-row gap-2">
              <Link to={`/edit-post/${post.$id}`}>
                <Button bgColor="bg-green-500" className="w-full">
                  Edit
                </Button>
              </Link>
              <Button
                bgColor="bg-red-500"
                onClick={deletePost}
                className="w-full"
              >
                Delete
              </Button>
            </div>
          )}
        </div>

        <div className="w-full max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-4 text-center sm:text-left">
            {post.title}
          </h1>
          <div className="prose prose-sm sm:prose lg:prose-lg max-w-none">
            {parse(post.content)}
          </div>
        </div>
      </Container>
    </div>
  ) : null;
}
