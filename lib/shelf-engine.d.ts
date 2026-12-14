export function mountShelf(root: HTMLElement): {
  destroy: () => void;
  setLibraryOpen: (open: boolean) => void;
};
