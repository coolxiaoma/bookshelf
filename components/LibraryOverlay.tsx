"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { asset, loadReadBooks, votesText, type ReadBook } from "@/lib/books";

export default function LibraryOverlay({ onClose }: { onClose: () => void }) {
  const [books, setBooks] = useState<ReadBook[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ReadBook | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    let alive = true;
    loadReadBooks()
      .then((list) => {
        if (alive) setBooks(list);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const visible = useMemo(() => {
    if (!books) return [];
    const keyword = query.trim();
    if (!keyword) return books;
    return books.filter((book) => `${book.title}${book.author}${book.publisher}`.includes(keyword));
  }, [books, query]);

  return (
    <section className="library" aria-labelledby="library-title">
      <div className="library-head">
        <div>
          <p className="kicker">已读</p>
          <h2 className="library-title" id="library-title">看过的书</h2>
          <p className="library-note">这二十七本看过的书，封面是平面图片。</p>
        </div>
        <button className="round" type="button" aria-label="关闭书单" onClick={onClose}>×</button>
      </div>
      <div className="library-tools">
        <input
          className="library-search"
          type="search"
          placeholder="搜索书名或作者"
          aria-label="搜索看过的书"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <p className="library-count">{books ? `${visible.length} 本` : ""}</p>
      </div>
      <div className="library-grid">
        {failed ? <p className="library-status">书单没有打开</p> : null}
        {!failed && !books ? <p className="library-status">正在把看过的书摊开</p> : null}
        {books && !visible.length ? <p className="library-status">没有找到这一本</p> : null}
        {visible.map((book) => (
          <BookCard key={book.rank} book={book} onOpen={setSelected} />
        ))}
      </div>
      {selected ? <BookDetail book={selected} onBack={() => setSelected(null)} /> : null}
    </section>
  );
}

function BookCard({ book, onOpen }: { book: ReadBook; onOpen: (book: ReadBook) => void }) {
  const open = () => onOpen(book);
  return (
    <div
      className="book-card"
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      }}
    >
      <LazyCover src={asset(book.cover)} rank={book.rank} rating={book.rating} />
      <p className="book-name">{book.title}</p>
      <p className="book-by">{book.author}</p>
    </div>
  );
}

function LazyCover({ src, rank, rating }: { src: string; rank: number; rating: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const root = element.closest(".library-grid");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { root: root instanceof Element ? root : null, rootMargin: "40px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span className="book-cover" ref={ref}>
      {visible ? <img src={src} alt="" decoding="async" /> : null}
      <span className="book-rank">{String(rank).padStart(2, "0")}</span>
      <span className="book-score">{rating.toFixed(1)}</span>
    </span>
  );
}

function BookDetail({ book, onBack }: { book: ReadBook; onBack: () => void }) {
  return (
    <aside className="library-detail">
      <button className="text-btn" type="button" onClick={onBack}>返回书墙</button>
      <p className="detail-kicker">书单第 {book.rank} 本</p>
      <img src={asset(book.cover)} alt={book.title} />
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p className="detail-rating">豆瓣 {book.rating.toFixed(1)} 分 · {votesText(book.votes)}</p>
      <p>{[book.publisher, book.published].filter(Boolean).join(" · ")}</p>
    </aside>
  );
}
