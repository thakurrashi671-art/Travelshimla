import React from "react";
import { HeartCrack } from "lucide-react";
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
import { clearStoredAttractionLikes } from "./AttractionLikeButton";

export function ClearAllLikesButton() {
  const handleClear = () => {
    clearStoredAttractionLikes();
    toast.success("Cleared all liked attractions");
  };

  return (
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
            celebration history from this browser. This action cannot be undone.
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
  );
}
