
import { ForumTopic, ForumPost } from "@/types/forum";
import { forumCategories } from "./categories";
import { forumTopics } from "./topics";
import { forumPosts } from "./posts";

/**
 * Get all forum topics belonging to a specific category
 */
export const getTopicsByCategory = (categoryId: number): ForumTopic[] => {
  return forumTopics.filter(topic => topic.categoryId === categoryId);
};

/**
 * Get the most recent forum topics, limited to a specific count
 */
export const getRecentTopics = (limit: number = 5): ForumTopic[] => {
  return [...forumTopics]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
};

/**
 * Get the most active forum topics based on post count, limited to a specific count
 */
export const getMostActiveTopics = (limit: number = 5): ForumTopic[] => {
  return [...forumTopics]
    .sort((a, b) => b.stats.posts - a.stats.posts)
    .slice(0, limit);
};

/**
 * Get all pinned topics
 */
export const getPinnedTopics = (): ForumTopic[] => {
  return forumTopics.filter(topic => topic.pinned);
};

/**
 * Get all posts for a specific topic ID
 */
export const getPostsByTopicId = (topicId: number): ForumPost[] => {
  return forumPosts[topicId] || [];
};

/**
 * Search topics based on a query string
 */
export const searchTopics = (query: string): ForumTopic[] => {
  const lowerCaseQuery = query.toLowerCase();
  return forumTopics.filter(topic => 
    topic.title.toLowerCase().includes(lowerCaseQuery) || 
    topic.description.toLowerCase().includes(lowerCaseQuery) ||
    topic.tags?.some(tag => tag.toLowerCase().includes(lowerCaseQuery))
  );
};
