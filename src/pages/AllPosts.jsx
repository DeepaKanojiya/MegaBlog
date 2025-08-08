import React, { useState, useEffect } from 'react';
import { Container, PostCard } from '../component';
import appwriteService from '../appwrite/config';

function AllPosts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    appwriteService.getPosts([]).then((posts) => {
      if (posts) {
        setPosts(posts.documents);
      }
    });
  }, []); // Only run once on component mount

  return (
    <div className="w-full py-8">
      <Container>
        <h1 className="text-2xl font-bold mb-6">All Posts</h1>
        <div className="flex flex-wrap -mx-2">
          {posts.length > 0 ? (
            posts.map((post) => (
              <div key={post.$id} className="p-2 w-full sm:w-1/2 lg:w-1/4">
                <PostCard {...post} />
              </div>
            ))
          ) : (
            <p className="text-center w-full text-gray-500">No posts found.</p>
          )}
        </div>
      </Container>
    </div>
  );
}

export default AllPosts;
