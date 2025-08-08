import conf from '../conf/conf.js';
import { Client, ID, Databases, Storage, Query } from "appwrite";

class Service {
    client = new Client();
    databases;
    bucket;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);

        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }

    // Create a new post
    async createPost({ title, slug, content, featuredimage, status, userId }) {
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredimage,
                    status,
                    userId
                }
            );
        } catch (error) {
            console.error("❌ createPost error:", error.message);
            throw new Error("Could not create post");
        }
    }

    // Update existing post
    async updatePost(slug, { title, content, featuredimage, status }) {
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    featuredimage,
                    status
                }
            );
        } catch (error) {
            console.error("❌ updatePost error:", error.message);
            throw new Error("Could not update post");
        }
    }

    // Delete post
    async deletePost(slug) {
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            );
            return true;
        } catch (error) {
            console.error("❌ deletePost error:", error.message);
            return false;
        }
    }

    // Get a single post by slug (ID)
    async getPost(slug) {
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            );
        } catch (error) {
            console.error("❌ getPost error:", error.message);
            return null;
        }
    }

    // List all active posts
    async getPosts(queries = [Query.equal("status", "active")]) {
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                queries
            );
        } catch (error) {
            console.error("❌ getPosts error:", error.message);
            return [];
        }
    }

    // (Optional) List posts by a specific user
    async listPostsByUser(userId) {
        try {
            return await this.getPosts([
                Query.equal("userId", userId),
                Query.equal("status", "active")
            ]);
        } catch (error) {
            console.error("❌ listPostsByUser error:", error.message);
            return [];
        }
    }

    // Upload file
    async uploadFile(file) {
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            );
        } catch (error) {
            console.error("❌ uploadFile error:", error.message);
            return null;
        }
    }

    // Delete file
    async deleteFile(fileId) {
        try {
            await this.bucket.deleteFile(conf.appwriteBucketId, fileId);
            return true;
        } catch (error) {
            console.error("❌ deleteFile error:", error.message);
            return false;
        }
    }

    // Get preview of uploaded file (URL)
    getFilePreview(fileId) {
        return this.bucket.getFilePreview(conf.appwriteBucketId, fileId);
    }
}

const service = new Service();
export default service;
