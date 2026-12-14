export type ReadBook = {
  rank: number;
  title: string;
  author: string;
  publisher: string;
  published: string;
  rating: number;
  votes: number;
  cover: string;
};

let booksPromise: Promise<ReadBook[]> | null = null;

export function asset(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function loadReadBooks() {
  if (!booksPromise) {
    booksPromise = fetch(asset("/library.json"))
      .then((response) => {
        if (!response.ok) throw new Error("book list");
        return response.json() as Promise<ReadBook[]>;
      })
      .catch((error) => {
        booksPromise = null;
        throw error;
      });
  }
  return booksPromise;
}

export function votesText(count: number) {
  if (count >= 10000) {
    const wan = (count / 10000).toFixed(count >= 100000 ? 0 : 1);
    return `${wan.replace(/\.0$/, "")} 万人评价`;
  }
  return `${count} 人评价`;
}
