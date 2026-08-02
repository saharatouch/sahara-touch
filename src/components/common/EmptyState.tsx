import Button from "./Button";

interface EmptyStateProps {
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
}

export default function EmptyState({
  title,
  description,
  actionText,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed p-12 text-center">

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

      <p className="mt-3 text-gray-500">
        {description}
      </p>

      {actionText && (
        <Button
          className="mt-6"
          onClick={onAction}
        >
          {actionText}
        </Button>
      )}

    </div>
  );
}