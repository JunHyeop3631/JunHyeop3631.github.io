'use strict';

// shortcut: notes are listed manually in notes/list.json; upgrade to a build script when note count grows past ~30.
const listView = document.getElementById('note-list-view');
const filtersEl = document.getElementById('category-filters');
const noteListEl = document.getElementById('note-list');
const readerEl = document.getElementById('note-reader');
const readerMetaEl = document.getElementById('reader-meta');
const readerTitleEl = document.getElementById('reader-title');
const readerBodyEl = document.getElementById('reader-body');
const backBtn = document.getElementById('back-to-list');

let notes = [];
let activeCategory = '전체';

function renderFilters() {
  const categories = ['전체', ...new Set(notes.map(n => n.category))];
  filtersEl.replaceChildren();
  for (const cat of categories) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = cat;
    btn.setAttribute('aria-pressed', String(cat === activeCategory));
    btn.addEventListener('click', () => {
      activeCategory = cat;
      renderFilters();
      renderList();
    });
    filtersEl.appendChild(btn);
  }
}

function renderList() {
  const visible = activeCategory === '전체'
    ? notes
    : notes.filter(n => n.category === activeCategory);

  noteListEl.replaceChildren();
  if (!visible.length) {
    const empty = document.createElement('p');
    empty.className = 'meta';
    empty.textContent = '아직 등록된 학습 기록이 없습니다.';
    noteListEl.appendChild(empty);
    return;
  }

  for (const note of visible) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'note-item';

    const meta = document.createElement('p');
    meta.className = 'meta';
    meta.textContent = `${note.category} · ${note.date}`;

    const title = document.createElement('h3');
    title.textContent = note.title;

    const summary = document.createElement('p');
    summary.textContent = note.summary;

    btn.append(meta, title, summary);
    btn.addEventListener('click', () => {
      location.hash = `#note/${note.slug}`;
    });
    noteListEl.appendChild(btn);
  }
}

function showList() {
  readerEl.hidden = true;
  listView.hidden = false;
}

async function showNote(slug) {
  // Only load files explicitly registered in notes/list.json.
  const note = notes.find(n => n.slug === slug);
  if (!note) {
    showList();
    return;
  }

  listView.hidden = true;
  readerEl.hidden = false;
  readerMetaEl.textContent = `${note.category} · ${note.date}`;
  readerTitleEl.textContent = note.title;
  readerBodyEl.textContent = '불러오는 중...';

  try {
    const res = await fetch(`notes/${note.file}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const md = await res.text();

    if (window.marked && window.DOMPurify) {
      readerBodyEl.innerHTML = window.DOMPurify.sanitize(window.marked.parse(md));
      // Resolve relative image paths against the markdown file's folder so Obsidian & web paths match.
      const noteBase = new URL(`notes/${note.file}`, location.href);
      readerBodyEl.querySelectorAll('img[src]').forEach(img => {
        const raw = img.getAttribute('src');
        if (raw && !/^(https?:|data:|\/)/i.test(raw)) {
          img.src = new URL(raw, noteBase).href;
        }
      });
      if (window.hljs) {
        readerBodyEl.querySelectorAll('pre code').forEach(el => window.hljs.highlightElement(el));
      }
    } else {
      readerBodyEl.textContent = md;
    }
    readerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (err) {
    readerBodyEl.textContent = `노트를 불러오지 못했습니다 (${err.message}).`;
  }
}

function syncRoute() {
  const match = location.hash.match(/^#note\/([a-zA-Z0-9_-]+)$/);
  if (match) showNote(match[1]);
  else showList();
}

backBtn.addEventListener('click', () => {
  location.hash = '#notes';
});

window.addEventListener('hashchange', syncRoute);

async function init() {
  try {
    const res = await fetch('notes/list.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    notes = await res.json();
    renderFilters();
    renderList();
    syncRoute();
  } catch (err) {
    const msg = document.createElement('p');
    msg.className = 'meta';
    msg.textContent = location.protocol === 'file:'
      ? '로컬 파일을 직접 열면 브라우저 보안 정책으로 노트를 읽지 못합니다. GitHub Pages에 올리거나 로컬 웹 서버로 열어 확인해 주세요.'
      : `노트 목록을 불러오지 못했습니다 (${err.message}).`;
    noteListEl.replaceChildren(msg);
  }
}

init();
