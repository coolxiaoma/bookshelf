export function mountShelf(root: HTMLElement, assetBase?: string): {
  destroy: () => void;
  setLibraryOpen: (open: boolean) => void;
};
