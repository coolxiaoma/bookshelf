"use client";

import { memo, useCallback, useRef, useState } from "react";
import LibraryOverlay from "@/components/LibraryOverlay";
import ShelfStage from "@/components/ShelfStage";

type ShelfHandle = {
  destroy: () => void;
  setLibraryOpen: (open: boolean) => void;
};

const StableShelf = memo(ShelfStage);

export default function Bookshelf() {
  const handleRef = useRef<ShelfHandle | null>(null);
  const [open, setOpen] = useState(false);

  const openList = useCallback(() => {
    handleRef.current?.setLibraryOpen(true);
    document.getElementById("btn-library")?.setAttribute("aria-expanded", "true");
    setOpen(true);
  }, []);

  const closeList = useCallback(() => {
    handleRef.current?.setLibraryOpen(false);
    document.getElementById("btn-library")?.setAttribute("aria-expanded", "false");
    setOpen(false);
  }, []);

  return (
    <>
      <StableShelf handleRef={handleRef} onOpen={openList} />
      {open ? <LibraryOverlay onClose={closeList} /> : null}
    </>
  );
}
