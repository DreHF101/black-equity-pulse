
import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { forumCategories } from "@/data/forumData";

interface BreadcrumbItem {
  name: string;
  href: string;
  current: boolean;
}

interface ForumNavBreadcrumbProps {
  categoryId?: number;
  topicTitle?: string;
}

const ForumNavBreadcrumb = ({ categoryId, topicTitle }: ForumNavBreadcrumbProps) => {
  const location = useLocation();
  const isForumRoot = location.pathname === "/forum";
  
  let breadcrumbs: BreadcrumbItem[] = [
    { name: "Home", href: "/", current: false },
    { name: "Forum", href: "/forum", current: isForumRoot }
  ];
  
  if (categoryId) {
    const category = forumCategories.find(c => c.id === categoryId);
    if (category) {
      breadcrumbs.push({
        name: category.name,
        href: `/forum/category/${categoryId}`,
        current: !topicTitle
      });
    }
  }
  
  if (topicTitle) {
    breadcrumbs.push({
      name: topicTitle,
      href: location.pathname,
      current: true
    });
  }
  
  return (
    <nav className="flex mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {breadcrumbs.map((item, index) => (
          <li key={item.href}>
            <div className="flex items-center">
              {index > 0 && (
                <ChevronRight className="h-4 w-4 text-gray-500 mx-1" aria-hidden="true" />
              )}
              {index === 0 && (
                <Home className="h-4 w-4 text-gray-500 mr-1" aria-hidden="true" />
              )}
              <Link
                to={item.href}
                className={`text-sm font-medium hover:underline ${
                  item.current ? "text-gray-700" : "text-gray-500 hover:text-gray-700"
                }`}
                aria-current={item.current ? "page" : undefined}
              >
                {item.name}
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default ForumNavBreadcrumb;
