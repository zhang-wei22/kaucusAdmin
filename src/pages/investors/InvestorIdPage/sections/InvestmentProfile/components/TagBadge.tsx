import { Tag } from "lucide-react";

interface TagBadgeProps {
  label: string;
}

/**
 * Reusable component for displaying tag badges
 */
export const TagBadge: React.FC<TagBadgeProps> = ({ label }) => (
  <span className="px-3 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20 inline-flex items-center gap-1">
    <Tag className="w-3 h-3" />
    {label}
  </span>
);
