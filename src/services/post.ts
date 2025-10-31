import { api } from "./config";

export interface Post {
  id: number;
  title: string;
  content: string;
  user_id: number;
  created_at: string;
  updated_at: string;
}

export const postService = {
  getPosts: async (): Promise<Post[]> => {
    const response = await api.get<Post[]>("/posts");
    return response.data;
  },

  getMyPosts: async (): Promise<Post[]> => {
    const response = await api.get<Post[]>("/my-posts");
    return response.data;
  },

  createPost: async (
    postData: Omit<Post, "id" | "user_id" | "created_at" | "updated_at">
  ): Promise<Post> => {
    const response = await api.post<Post>("/posts", postData);
    return response.data;
  },

  updatePost: async (id: number, postData: Partial<Post>): Promise<Post> => {
    const response = await api.put<Post>(`/posts/${id}`, postData);
    return response.data;
  },

  deletePost: async (id: number): Promise<void> => {
    await api.delete(`/posts/${id}`);
  },
};
