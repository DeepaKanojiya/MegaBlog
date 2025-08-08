import React from 'react';
import { Link } from 'react-router-dom';
import appwriteService from '../appwrite/config';

function PostCard({ $id, title, featuredimage }) {
    const imageUrl = featuredimage ? appwriteService.getFilePreview(featuredimage) : null;
    console.log(imageUrl)

    return (
        <Link to={`/post/${$id}`}>
            <div className="w-full bg-gray-100 rounded-xl p-4 hover:shadow-md transition-shadow duration-300">
                <div className="w-full flex justify-center mb-4">
                    {imageUrl ? (
                        <img
                            src="https://cdn.pixabay.com/photo/2021/12/12/20/00/play-6865967_640.jpg"
                            alt={title}
                            className="rounded-xl max-h-64 object-cover w-full"
                        />
                    ) : (
                        <div className="bg-gray-300 h-64 w-full flex items-center justify-center rounded-xl text-gray-600 text-sm">
                            No Image Available
                        </div>
                    )}
                </div>
                <h2 className="text-xl font-bold text-center">{title}</h2>
            </div>
        </Link>
    );
}

export default PostCard;
