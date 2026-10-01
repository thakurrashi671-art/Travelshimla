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
  clearStoredAttractionLikes,
  restoreStoredAttractionLikes,
  type AttractionLikesSnapshot,
} from "./AttractionLikeButton";

const UNDO_DURATION_MS = 8000;

export function ClearAllLikesButton() {
  const [undoSnapshot, setUndoSnapshot] =
    useState<AttractionLikesSnapshot | null>(null);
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
  };

  const handleClear = () => {
    const snapshot = clearStoredAttractionLikes();
    if (undoTimerRef.current !== null)
      window.clearTimeout(undoTimerRef.current);
    setUndoSnapshot(snapshot);
    undoTimerRef.current = window.setTimeout(dismissUndo, UNDO_DURATION_MS);
    toast.success("Cleared all liked attractions");
  };

  const handleUndo = () => {
    if (!undoSnapshot) return;
    restoreStoredAttractionLikes(undoSnapshot);
    dismissUndo();
    toast.success("Restored liked attractions");
  };

  return (
    <>
      <AlertDialog>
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
            <AlertDialogTitle>Clear all liked attractions?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes every saved attraction like and resets the first-like
              celebration history from this browser. You will have a few seconds
              to undo this action.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep my likes</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleClear}
              className="bg-rose-700 text-white hover:bg-rose-800"
            >
              Clear all likes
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
          <span>Liked attractions cleared.</span>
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
