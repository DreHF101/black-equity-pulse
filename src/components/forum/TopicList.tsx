
import { ForumTopic } from "@/types/forum";
import TopicRow from "./TopicRow";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TopicListProps {
  title: string;
  topics: ForumTopic[];
  emptyMessage?: string;
}

const TopicList = ({ title, topics, emptyMessage = "No topics found." }: TopicListProps) => {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {topics.length > 0 ? (
          <div className="divide-y">
            {topics.map(topic => (
              <TopicRow key={topic.id} topic={topic} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            {emptyMessage}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TopicList;
