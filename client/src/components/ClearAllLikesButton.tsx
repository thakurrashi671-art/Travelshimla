import React, { useEffect, useRef, useState } from "react";
import { HeartCrack, RotateCcw, X } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  ATTRACTION_LIKE_CATEGORIES,
  clearStoredAttractionLikes,
  restoreStoredAttractionLikes,
  type AttractionLikeCategory,
  type AttractionLikesSnapshot,
} from "./AttractionLikeButton";

const UNDO_DURATION_MS = 8000;
const ALL_CATEGORIES = [...ATTRACTION_LIKE_CATEGORIES];

export function ClearAllLikesButton() {
  const [selectedCategories, setSelectedCategories] =
    useState<AttractionLikeCategory[]>(ALL_CATEGORIES);
  const [undoSnapshot, setUndoSnapshot] =
    useState<AttractionLikesSnapshot | null>(null);
  const [undoCategories, setUndoCategories] = useState<
    AttractionLikeCategory[]
  >([]);
  const undoTimerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (undoTimerRef.current !== null)
        window.clearTimeout(undoTimerRef.current);
    },
    []
  );

  const dismissUndo = () => {
    if (undoTimerRef.current !== null)
      window.clearTimeout(undoTimerRef.current);
    undoTimerRef.current = null;
    setUndoSnapshot(null);
    setUndoCategories([]);
  };

  const handleDialogChange = (open: boolean) => {
    if (open) setSelectedCategories([...ALL_CATEGORIES]);
  };

  const toggleCategory = (category: AttractionLikeCategory) => {
    setSelectedCategories(current =>
      current.includes(category)
        ? current.filter(value => value !== category)
        : [...current, category]
    );
  };

  const handleClear = () => {
    const categoriesToClear = [...selectedCategories];
    const snapshot = clearStoredAttractionLikes(categoriesToClear);
    if (undoTimerRef.current !== null)
      window.clearTimeout(undoTimerRef.current);
    setUndoSnapshot(snapshot);
    setUndoCategories(categoriesToClear);
    undoTimerRef.current = window.setTimeout(dismissUndo, UNDO_DURATION_MS);
    toast.success(`Cleared likes in ${categoriesToClear.join(", ")}`);
  };

  const handleUndo = () => {
    if (!undoSnapshot) return;
    restoreStoredAttractionLikes(undoSnapshot);
    dismissUndo();
    toast.success("Restored liked attractions");
  };

  const categorySummary =
    undoCategories.length === ALL_CATEGORIES.length
      ? "all categories"
      : undoCategories.join(", ");

  return (
    <>
      <AlertDialog onOpenChange={handleDialogChange}>
        <AlertDialogTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className="w-full gap-2 border-rose-200 bg-background text-rose-700 hover:bg-rose-50 hover:text-rose-800 sm:w-auto"
          >
            <HeartCrack className="h-4 w-4" aria-hidden="true" />
            Clear all likes
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Clear liked attractions by category
            </AlertDialogTitle>
            <AlertDialogDescription>
              Choose the categories to remove from this browser. Your selected
              likes can be restored for a few seconds after clearing.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <fieldset className="grid gap-2 rounded-lg border border-border p-3">
            <legend className="px-1 text-sm font-semibold text-foreground">
              Categories to clear
            </legend>
            {ATTRACTION_LIKE_CATEGORIES.map(category => (
              <label
                key={category}
                className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm hover:bg-muted/60"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => toggleCategory(category)}
                  className="h-4 w-4 accent-rose-700"
                  aria-label={category}
                />
                <span>{category}</span>
              </label>
            ))}
          </fieldset>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep my likes</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleClear}
              disabled={selectedCategories.length === 0}
              className="bg-rose-700 text-white hover:bg-rose-800"
            >
              Clear selected categories
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {undoSnapshot && (
        <div
          role="status"
          aria-live="polite"
          className="mt-3 flex w-full items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-950 shadow-sm sm:w-auto sm:min-w-[20rem]"
        >
          <span>Likes in {categorySummary} cleared.</span>
          <div className="flex shrink-0 items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleUndo}
              className="gap-1 font-semibold text-emerald-800 hover:bg-emerald-100 hover:text-emerald-950"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Undo
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Dismiss undo notification"
              onClick={dismissUndo}
              className="h-8 w-8 text-emerald-800 hover:bg-emerald-100 hover:text-emerald-950"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
