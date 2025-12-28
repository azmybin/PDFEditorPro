import { useMemo } from "react";
import { cn } from "@/lib/utils";

interface PagePreviewProps {
  pageImages: string[];
  currentPage: number;
  onPageSelect: (page: number) => void;
}

export const PagePreview = ({ pageImages, currentPage, onPageSelect }: PagePreviewProps) => {
  const thumbnails = useMemo(() => pageImages, [pageImages]);

  if (thumbnails.length === 0) {
    return (
      <div className="w-48 bg-editor-sidebar border-r border-editor-border p-4 text-editor-text-muted overflow-y-auto scrollbar-editor">
        <h3 className="font-semibold text-editor-text mb-4 text-sm">Pages</h3>
        <p className="text-xs">Loading pages...</p>
      </div>
    );
  }

  return (
    <div className="w-48 bg-editor-sidebar border-r border-editor-border overflow-y-auto scrollbar-editor">
      <div className="p-3 border-b border-editor-border">
        <h3 className="font-semibold text-editor-text text-sm">Pages</h3>
        <p className="text-xs text-editor-text-muted">{thumbnails.length} page(s)</p>
      </div>
      
      <div className="p-3 space-y-3">
        {thumbnails.map((image, index) => (
          <button
            key={index}
            onClick={() => onPageSelect(index + 1)}
            className={cn(
              "w-full rounded-lg overflow-hidden border-2 transition-all",
              currentPage === index + 1
                ? "border-primary ring-2 ring-primary/30"
                : "border-editor-border hover:border-editor-text-muted"
            )}
          >
            <div className="relative">
              <img
                src={image}
                alt={`Page ${index + 1}`}
                className="w-full h-auto"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-editor-toolbar/90 text-editor-text text-xs py-1 text-center">
                {index + 1}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
