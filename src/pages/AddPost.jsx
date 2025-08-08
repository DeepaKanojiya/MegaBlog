import React from 'react';
import { Container, PostForm } from '../component';

function AddPost() {
  return (
    <div className="py-8">
      <Container>
        <h1 className="text-2xl font-bold mb-6">Create a New Post</h1>
        <PostForm />
      </Container>
    </div>
  );
}

export default AddPost;
