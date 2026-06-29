import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function ErrorMessage({
  message,
  isOpen,
  onClose,
}: {
  message: string;
  isOpen: boolean;
  onClose: (open: boolean) => void;
}) {
  return (
    <Dialog onOpenChange={onClose} open={isOpen}>
      <DialogContent className="sm:max-w-md bg-white p-8 rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-3xl">Important Message!</DialogTitle>
          <DialogDescription className="py-4">{message}</DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-start border-none bg-white">
          <DialogClose asChild>
            <Button type="button" className="primary-btn">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
