/* Japan Manga Otaku - Client-only React App */
(() => {
  const { useState, useEffect, useMemo } = React;

  const SAMPLE_MANGA = [
    { id: 'op', title: 'ONE PIECE', author: '尾田 栄一郎', emoji: '🏴‍☠️', tags: ['冒険', '海賊', '友情'] },
    { id: 'aot', title: '進撃の巨人', author: '諫山 創', emoji: '🛡️', tags: ['ダーク', 'サスペンス'] },
    { id: 'ds', title: '鬼滅の刃', author: '吾峠 呼世晴', emoji: '🗡️', tags: ['和風', 'アクション'] },
    { id: 'jjk', title: '呪術廻戦', author: '芥見 下々', emoji: '🌀', tags: ['バトル', 'ダーク'] },
    { id: 'bc', title: 'ブルーロック', author: '金城 宗幸 / 野村 優介', emoji: '⚽', tags: ['スポーツ', '心理'] },
    { id: 'haikyu', title: 'ハイキュー!!', author: '古舘 春一', emoji: '🏐', tags: ['スポーツ', '青春'] },
    { id: 'ngnl', title: 'よふかしのうた', author: 'コトヤマ', emoji: '🌙', tags: ['恋愛', '夜'] },
    { id: 'ber', title: 'ベルセルク', author: '三浦 建太郎', emoji: '⚔️', tags: ['ダーク', 'ファンタジー'] },
  ];

  const RECOMMENDED = [
    { id: 'reco-op', title: 'ONE PIECE', author: '尾田 栄一郎', emoji: '🏴‍☠️', blurb: '壮大な海の冒険と仲間の物語。世界の謎へ挑む王道少年漫画。' },
    { id: 'reco-ds', title: '鬼滅の刃', author: '吾峠 呼世晴', emoji: '🗡️', blurb: '家族への想いと強さ。美しい和風世界で織りなす鬼狩り譚。' },
    { id: 'reco-haikyu', title: 'ハイキュー!!', author: '古舘 春一', emoji: '🏐', blurb: '熱量とテンポが光る青春スポーツ。チームの化学反応が最高。' },
    { id: 'reco-ber', title: 'ベルセルク', author: '三浦 建太郎', emoji: '⚔️', blurb: '圧倒的画力とダークファンタジー。重厚な運命と抗いの叙事詩。' },
  ];

  const load = (key, fallback) => {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
  };
  const save = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  };

  const Stars = ({ value = 0 }) => {
    const rounded = Math.round(value * 2) / 2;
    const stars = [1,2,3,4,5].map(i => {
      const diff = rounded - i;
      return diff >= 0 ? '★' : diff === -0.5 ? '☆' : '☆';
    }).join('');
    return React.createElement('span', { className: 'stars', title: `${value.toFixed(2)} / 5` }, stars);
  };

  const Header = ({ tab, setTab, query, setQuery, onToggleTheme }) => (
    React.createElement('header', { className: 'site-header' },
      React.createElement('div', { className: 'header-inner' },
        React.createElement('div', { className: 'logo' },
          React.createElement('div', { className: 'logo-badge' }, '📚'),
          React.createElement('div', { className: 'logo-title' }, 'Japan Manga Otaku')
        ),
        tab === 'popular'
          ? React.createElement('div', { className: 'searchbar' },
              React.createElement('input', {
                type: 'text', placeholder: 'タイトル・作者・タグで検索…',
                value: query, onChange: e => setQuery(e.target.value)
              }),
              React.createElement('button', { className: 'ghost-btn', onClick: () => setQuery('') }, 'クリア')
            )
          : React.createElement('nav', { className: 'tabs-spacer' }),
        React.createElement('div', { className: 'toolbar' },
          React.createElement('nav', { className: 'tabs' },
            React.createElement('button', { className: 'tab-btn' + (tab === 'intro' ? ' active' : ''), onClick: () => setTab('intro') }, '紹介・リンク'),
            React.createElement('button', { className: 'tab-btn' + (tab === 'popular' ? ' active' : ''), onClick: () => setTab('popular') }, '人気漫画')
          ),
          React.createElement('button', { className: 'ghost-btn', onClick: onToggleTheme }, 'テーマ切替')
        )
      )
    )
  );

  const MangaCard = ({ item, avg, onOpen }) => (
    React.createElement('div', { className: 'card' },
      React.createElement('div', { className: 'cover' }, item.emoji),
      React.createElement('div', { className: 'card-body' },
        React.createElement('div', { className: 'title' }, item.title),
        React.createElement('div', { className: 'meta' }, item.author),
        React.createElement('div', { className: 'tags' }, item.tags.map(t => React.createElement('span', { key: t, className: 'tag' }, t))),
        React.createElement('div', { className: 'card-actions' },
          React.createElement('button', { className: 'primary', onClick: () => onOpen(item) }, '詳細・感想を書く'),
          React.createElement(Stars, { value: avg || 0 })
        )
      )
    )
  );

  const IntroPage = () => {
    const [intro, setIntro] = useState(() => load('jmo.intro', 'ここにあなたの紹介文を保存できます。編集→保存で反映されます。')); 
    const [editing, setEditing] = useState(false);
    useEffect(() => save('jmo.intro', intro), [intro]);

    const amazonSearch = (title) => `https://www.amazon.co.jp/s?k=${encodeURIComponent(title + ' コミック')}`;

    return React.createElement('section', { className: 'intro' },
      React.createElement('h2', null, 'はじめに'),
      editing
        ? React.createElement('div', { className: 'editor' },
            React.createElement('textarea', {
              value: intro,
              onChange: (e) => setIntro(e.target.value),
              placeholder: 'あなたの最初の文章をここに書いて保存できます。'
            }),
            React.createElement('div', { className: 'editor-actions' },
              React.createElement('button', { className: 'primary', onClick: () => setEditing(false) }, '保存')
            )
          )
        : React.createElement('div', { className: 'intro-text' }, intro.split('\n').map((p, i) => React.createElement('p', { key: i }, p))),
      !editing && React.createElement('div', { style: { marginTop: 8 } },
        React.createElement('button', { className: 'ghost-btn', onClick: () => setEditing(true) }, '編集')
      ),

      React.createElement('h2', { style: { marginTop: 24 } }, 'おすすめの漫画'),
      React.createElement('div', { className: 'grid reco-grid' },
        RECOMMENDED.map(r => React.createElement('div', { key: r.id, className: 'card' },
          React.createElement('div', { className: 'cover' }, r.emoji),
          React.createElement('div', { className: 'card-body' },
            React.createElement('div', { className: 'title' }, r.title),
            React.createElement('div', { className: 'meta' }, r.author),
            React.createElement('div', { className: 'meta', style: { marginTop: 6 } }, r.blurb),
            React.createElement('div', { className: 'card-actions' },
              React.createElement('a', { className: 'primary', href: amazonSearch(r.title), target: '_blank', rel: 'noopener noreferrer' }, 'Amazonで探す')
            )
          )
        ))
      )
    );
  };

  const ReviewForm = ({ onAdd }) => {
    const [author, setAuthor] = useState('');
    const [rating, setRating] = useState(5);
    const [text, setText] = useState('');
    return React.createElement('form', {
      className: 'review',
      onSubmit: (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        onAdd({ id: crypto.randomUUID(), author: author || '匿名', rating: Number(rating), text: text.trim(), createdAt: Date.now() });
        setText('');
      }
    },
      React.createElement('div', { className: 'row' },
        React.createElement('input', { placeholder: '名前（任意）', value: author, onChange: e => setAuthor(e.target.value) }),
      ),
      React.createElement('div', { className: 'row' },
        React.createElement('select', { value: rating, onChange: e => setRating(e.target.value) },
          [5,4,3,2,1].map(v => React.createElement('option', { key: v, value: v }, `${v} ★`))
        )
      ),
      React.createElement('textarea', { placeholder: 'ここに感想を書く…', value: text, onChange: e => setText(e.target.value) }),
      React.createElement('button', { className: 'primary', type: 'submit' }, '投稿する')
    );
  };

  const ReviewList = ({ items }) => {
    if (!items?.length) return React.createElement('div', { className: 'empty' }, 'まだ感想はありません。最初の感想を投稿しましょう！');
    return React.createElement('div', { className: 'review-list' },
      items.map(rv => React.createElement('div', { key: rv.id, className: 'review-item' },
        React.createElement('div', { className: 'review-head' },
          React.createElement('div', { className: 'review-author' }, rv.author),
          React.createElement(Stars, { value: rv.rating })
        ),
        React.createElement('div', null, rv.text)
      ))
    );
  };

  const Drawer = ({ open, onClose, children }) => {
    if (!open) return null;
    return React.createElement('div', { className: 'drawer', role: 'dialog', 'aria-modal': true },
      React.createElement('div', { className: 'overlay', onClick: onClose }),
      React.createElement('div', { className: 'panel' }, children)
    );
  };

  const App = () => {
    const [query, setQuery] = useState('');
    const [tab, setTab] = useState('intro');
    const [selected, setSelected] = useState(null);
    const [reviews, setReviews] = useState(() => load('jmo.reviews', {})); // { [mangaId]: Review[] }
    const [theme, setTheme] = useState(() => load('jmo.theme', 'dark'));

    useEffect(() => save('jmo.reviews', reviews), [reviews]);
    useEffect(() => {
      save('jmo.theme', theme);
      document.documentElement.dataset.theme = theme;
    }, [theme]);

    const data = SAMPLE_MANGA;
    const filtered = useMemo(() => {
      const q = query.trim().toLowerCase();
      if (!q) return data;
      const match = (s) => (s || '').toLowerCase().includes(q);
      return data.filter(m => match(m.title) || match(m.author) || m.tags.some(t => match(t)));
    }, [query]);

    const avgOf = (id) => {
      const arr = reviews[id] || [];
      if (!arr.length) return 0;
      return arr.reduce((s, r) => s + (r.rating || 0), 0) / arr.length;
    };

    const addReview = (id, rv) => {
      setReviews(prev => ({ ...prev, [id]: [rv, ...(prev[id] || [])] }));
    };

    return React.createElement('div', { className: 'container' },
      React.createElement(Header, { tab, setTab, query, setQuery, onToggleTheme: () => setTheme(t => t === 'dark' ? 'light' : 'dark') }),
      React.createElement('main', null,
        tab === 'popular'
          ? React.createElement('div', { className: 'grid' },
              filtered.map(item => React.createElement(MangaCard, {
                key: item.id, item, onOpen: setSelected, avg: avgOf(item.id)
              }))
            )
          : React.createElement(IntroPage, null)
      ),
      React.createElement(Drawer, { open: !!selected, onClose: () => setSelected(null) }, selected && (
        React.createElement(React.Fragment, null,
          React.createElement('div', { className: 'detail-cover' }, selected.emoji),
          React.createElement('div', { className: 'detail-title' }, selected.title),
          React.createElement('div', { className: 'detail-meta' }, selected.author),
          React.createElement('div', { className: 'detail-tags' }, selected.tags.map(t => React.createElement('span', { key: t, className: 'tag' }, t))),
          React.createElement('div', { className: 'pill' }, `平均評価: ${avgOf(selected.id).toFixed(2)} / 5`),
          React.createElement('h3', { style: { marginTop: 16 } }, '感想を投稿'),
          React.createElement(ReviewForm, { onAdd: (rv) => addReview(selected.id, rv) }),
          React.createElement('h3', { style: { marginTop: 16 } }, 'みんなの感想'),
          React.createElement(ReviewList, { items: (reviews[selected.id] || []) })
        )
      ))
    );
  };

  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(React.createElement(App));
})();
