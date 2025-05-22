
// This file now exports all forum data from modular files
import { forumCategories } from "./forum/categories";
import { forumTopics } from "./forum/topics";
import { forumPosts } from "./forum/posts";
import { 
  getTopicsByCategory,
  getRecentTopics,
  getMostActiveTopics,
  getPinnedTopics,
  getPostsByTopicId,
  searchTopics
} from "./forum/utils";

// Re-export everything for backward compatibility
export {
  forumCategories,
  forumTopics,
  forumPosts,
  getTopicsByCategory,
  getRecentTopics,
  getMostActiveTopics,
  getPinnedTopics,
  getPostsByTopicId,
  searchTopics
};
