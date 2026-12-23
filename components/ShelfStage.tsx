"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import { mountShelf } from "@/lib/shelf-engine";

type ShelfHandle = {
  destroy: () => void;
  setLibraryOpen: (open: boolean) => void;
};

export default function ShelfStage({
  handleRef,
  onOpen,
}: {
  handleRef: MutableRefObject<ShelfHandle | null>;
  onOpen: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const handle = mountShelf(root, process.env.NEXT_PUBLIC_BASE_PATH || "");
    handleRef.current = handle;
    return () => {
      handle.destroy();
      handleRef.current = null;
    };
  }, [handleRef]);

  return (
    <div className="experience" ref={rootRef}>
      <canvas id="scene" aria-label="七本书的书架" />
      <header className="mast">
        <div>
          <h1 className="brand-name">纸上七卷</h1>
          <p className="brand-kicker">七本可以拿下来翻开的书</p>
        </div>
        <div className="mast-side">
          <p className="edition">想象的布面版 · 二零二六<br />从架上取下一本，再把书页翻过去</p>
          <button className="list-btn" id="btn-library" type="button" aria-label="看过的书" aria-expanded="false" onClick={onOpen}>
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 6h12M8 12h12M8 18h12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="4" cy="6" r="1.1" fill="currentColor" />
              <circle cx="4" cy="12" r="1.1" fill="currentColor" />
              <circle cx="4" cy="18" r="1.1" fill="currentColor" />
            </svg>
          </button>
        </div>
      </header>
      <div className="sound">
        <button id="btn-mute" type="button" aria-pressed="false" aria-label="关闭声音">声</button>
        <input id="vol" type="range" min="0" max="1" step="0.01" defaultValue="0.55" aria-label="音量" />
      </div>
      <footer className="shelf-bar">
        <div>
          <p className="idx" id="idx">01 / 07</p>
          <h2 className="shelf-title" id="book-title">活着</h2>
          <p className="shelf-sub" id="book-sub">余华 · 1993</p>
        </div>
        <div className="nav" role="group" aria-label="书架">
          <button className="round" id="btn-prev" type="button" aria-label="上一本">‹</button>
          <button className="pill" id="btn-open" type="button">打开</button>
          <button className="round" id="btn-next" type="button" aria-label="下一本">›</button>
        </div>
        <div>
          <ul className="dots" id="dots" role="tablist" aria-label="书目" />
          <p className="micro">滚轮 · 方向键 · 点选</p>
        </div>
      </footer>
      <aside className="detail" aria-hidden="true">
        <div className="detail-head">
          <p className="kicker" id="d-kicker">卷一 · 余华</p>
          <button className="round" id="btn-close" type="button" aria-label="放回书架">×</button>
        </div>
        <h2 className="detail-title" id="d-title">活着</h2>
        <p className="blurb" id="d-blurb" />
        <dl className="specs">
          <div><dt>装帧</dt><dd id="d-binding" /></div>
          <div><dt>开本</dt><dd id="d-format" /></div>
          <div><dt>主题</dt><dd id="d-theme" /></div>
          <div><dt>纹样</dt><dd id="d-motif" /></div>
        </dl>
        <div className="pager">
          <button className="round" id="btn-page-prev" type="button" aria-label="上一页">‹</button>
          <div>
            <p className="page-name" id="page-name">合上</p>
            <p className="page-count" id="page-count">单击封面翻开</p>
          </div>
          <button className="round" id="btn-page-next" type="button" aria-label="下一页">›</button>
        </div>
        <div className="actions">
          <button className="text-btn" id="btn-toggle" type="button">翻开本书</button>
          <button className="text-btn" id="btn-reset" type="button">重置视角</button>
        </div>
        <p className="hint" id="hint">拖动封面或单击翻开 · 空白处拖动可旋转</p>
      </aside>
      <div className="loader" id="loader">
        <div className="mark" aria-hidden="true" />
        <p id="loader-text">正在装订这套书</p>
      </div>
      <p className="sr" id="live" aria-live="polite" />
    </div>
  );
}
