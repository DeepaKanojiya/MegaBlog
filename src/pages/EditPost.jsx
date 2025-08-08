import React, { useEffect, useState } from 'react';
import { Container, PostForm } from '../component';
import appwriteService from '../appwrite/config';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

function EditPost() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const { slug } = useParams();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  useEffect(() => {
    if (slug) {
      appwriteService.getPost(slug).then((fetchedPost) => {
        if (fetchedPost) {
          if (fetchedPost.userId === userData?.$id) {
            setPost(fetchedPost);
          } else {
            // Not authorized
            navigate('/');
          }
        } else {
          setNotFound(true);
        }
        setLoading(false);
      });
    } else {
      navigate('/');
    }
  }, [slug, navigate, userData]);

  return (
    <div className="py-8">
      <Container>
        {loading && (
          <div className="text-center text-gray-600 text-lg">Loading...</div>
        )}

        {notFound && !loading && (
          <div className="text-center text-red-500 text-lg">
            Post not found or has been deleted.
          </div>
        )}

        {!loading && post && (
          <PostForm post={post} />
        )}
      </Container>
    </div>
  );
}

export default EditPost;
