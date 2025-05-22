
export interface ForumCategory {
  id: number;
  name: string;
  description: string;
  iconName: string;
}

export interface ForumTopic {
  id: number;
  categoryId: number;
  title: string;
  description: string;
  createdAt: string;
  author: {
    id: number;
    name: string;
    avatar: string;
  };
  stats: {
    posts: number;
    views: number;
    participants: number;
  };
  lastPost?: {
    author: string;
    date: string;
  };
  pinned?: boolean;
  tags?: string[];
}

export interface ForumPost {
  id: number;
  topicId: number;
  content: string;
  createdAt: string;
  author: {
    id: number;
    name: string;
    avatar: string;
    role: string;
    postCount: number;
    joinDate: string;
  };
  likes: number;
  isLiked?: boolean;
  isReported?: boolean;
}
