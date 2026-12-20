const byId = (id) => document.getElementById(id);
const channels = {
  ai: {
    label: 'AI 前沿', summary: '新模型、新工具、创作演示和真实上手。', field: 'category', filter: '题材',
    placeholder: '搜模型、工具或创作场景', includes: (item) => item.category !== '硬科技', collection: window.EDITIONS,
  },
  hardware: {
    label: '硬科技', summary: '看机器人、无人驾驶、未来座舱和新硬件走到哪一步。', field: 'topic', filter: '方向',
    placeholder: '搜机器人、汽车或硬件', includes: (item) => item.category === '硬科技', collection: window.EDITIONS,
  },
  companies: {
    label: '公司大事', summary: '看科技公司的人事、经营和监管变化，找到值得讲的角度。', field: 'region', filter: '地区',
    placeholder: '搜公司、人物或事件', includes: () => true, collection: window.COMPANY_EDITIONS,
  },
  ideas: {
    label: '观点选题', summary: '从历史爆款图文找角度，也收录能马上试的 AI 实用技巧。',
    field: 'category', filter: '题材', placeholder: '搜问题、观点、公司或出处', includes: () => true,
    collection: window.VIEWPOINT_EDITIONS, radar: false,
  },
};

for (const channel of Object.values(channels)) {
  channel.editions = (channel.collection ?? []).map(({ date, items }) => ({ date, items: items.filter(channel.includes) }))
    .filter(({ items }) => items.length > 0).sort((left, right) => right.date.localeCompare(left.date));
}

const storageKey = 'daily-ai-source-bookmarks-v2';
const legacyStorageKey = 'daily-ai-source-bookmarks-v1';
const pickIndex = new Map();
for (const [channel, { editions }] of Object.entries(channels)) {
  for (const { items } of editions) {
    for (const item of items) {
      const key = 'pick:' + item.id;
      if (!pickIndex.has(key)) pickIndex.set(key, { channel, item });
    }
  }
}
let saved = loadBookmarks();

const preferences = Object.fromEntries(Object.entries(channels).map(([key, { editions }]) =>
  [key, { date: editions[0]?.date, category: '', query: '' }]));
let channelId = 'ai';
let activeView = 'picks';
const dateSelect = byId('edition');
const search = byId('search');
const precedentOnly = byId('precedent-only');
const sourceDialog = byId('sources');
const categoryList = byId('categories');
const cardList = byId('cards');
const savedFilter = byId('saved-channel');
let toastTimer;

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function safeHttps(url) {
  return typeof url === 'string' && /^https:\/\//i.test(url);
}

function canEmbed(url) {
  return typeof url === 'string' && /^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]{11}$/.test(url);
}

function externalLink(label, url, className) {
  const link = element('a', label, className);
  if (safeHttps(url)) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  return link;
}

function formatDate(date) {
  if (!date) return '';
  const [year, month, day] = date.split('-').map(Number);
  return `${year} 年 ${month} 月 ${day} 日`;
}

function precedentMeta({ platform, creator, published, observed, count, metric, qualifier }) {
  const value = count.toLocaleString('zh-CN');
  const display = qualifier === 'lower-bound' ? (count % 10000 === 0 ? count / 10000 + ' 万+' : value + '+')
    : qualifier === 'approximate' ? '约 ' + value : value;
  return `${platform} · ${creator} · ${published} 发布 · ${display} ${metric}（${observed} 快照）`;
}

function announce(message) {
  const toast = byId('toast');
  (byId('pick-dialog').open ? byId('pick-dialog') : document.body).append(toast);
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
}

async function copyMaterial(item) {
  const lines = item.claim ? [
    item.title,
    ...(item.precedent ? [
      `历史图文　${item.precedent.title} · ${precedentMeta(item.precedent)}`,
      `图文出处　${item.precedent.url}`,
      `数据出处　${item.precedent.metricsUrl}`,
      ...(item.precedent.readingUrl ? [`可读备份　${item.precedent.readingUrl}`] : []),
      `可借鉴　${item.precedent.pattern}`,
      `为什么现在讲　${item.precedent.whyNow}`,
    ] : []),
    `观点　${item.claim}`,
    `依据　${item.fact}`,
    ...(item.tryIt ? [`马上试　${item.tryIt}`] : []),
    `开场与拍法　${item.angle}`,
    `判断边界　${item.limit}`,
    ...item.links.map(({ label, url }) => `${label} ${url}`),
  ] : [
    item.title,
    `发生或发布 ${item.eventDate}　发现 ${item.foundDate}（北京时间）`,
    item.fact,
    ...(item.analysis ? [`解读假设　${item.analysis}`, `与国内从业者的关系　${item.impact}`, `下一步看什么　${item.watch}`] : []),
    ...(item.stage ? [`进展阶段　${item.stage}`] : []),
    `可拍角度　${item.angle}`,
    `核实状态　${item.limit}`,
    `热度　${item.heat}`,
    ...item.links.map(({ label, url }) => `${label} ${url}`),
    ...(item.media || []).map(({ label, source }) => `${label}出处 ${source}`)
  ];
  const b = item.brief;
  const value = b ? [item.title, b.creator, '特点　' + b.feature, '亮点　' + b.highlight,
    '看点　' + b.reason, '第一镜　' + item.angle, ...b.questions, b.access, item.limit,
    ...(item.media ?? []).flatMap(m => [m.label + ' ' + m.url, ...(m.audio ? ['试听 ' + m.audio] : [])]),
    ...item.links.map(l => l.label + ' ' + l.url)].join('\n') : lines.join('\n');
  try {
    await navigator.clipboard.writeText(value);
    announce('已复制素材与出处');
  } catch {
    const field = element('textarea');
    field.value = value;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    (byId('pick-dialog').open ? byId('pick-dialog') : document.body).append(field);
    field.select();
    try {
      announce(document.execCommand('copy') ? '已复制素材与出处' : '浏览器限制复制，请直接打开原文链接');
    } catch {
      announce('浏览器限制复制，请直接打开原文链接');
    } finally {
      field.remove();
    }
  }
}

function loadBookmarks() {
  try {
    const current = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(current)) {
      return new Map(current.filter((record) => Array.isArray(record) && typeof record[0] === 'string'));
    }
    const legacy = JSON.parse(localStorage.getItem(legacyStorageKey));
    if (Array.isArray(legacy)) {
      return new Map(legacy.filter((id) => typeof id === 'string').map((id) => ['pick:' + id, null]));
    }
  } catch {
    // Keep the desk usable when local storage is unavailable.
  }
  return new Map();
}

function setSaveButton(button, key) {
  const active = saved.has(key);
  button.textContent = active ? '★ 已收藏' : '☆ 收藏';
  button.setAttribute('aria-pressed', String(active));
  button.title = active ? '从我的收藏移除' : '保存到我的收藏';
}

function bookmarkButton(item, channel, kind = 'pick') {
  const key = kind + ':' + (kind === 'radar' ? item.key : item.id);
  const button = element('button', '', 'quiet save');
  button.type = 'button';
  button.dataset.bookmark = key;
  setSaveButton(button, key);
  button.addEventListener('click', () => {
    const removing = saved.has(key);
    if (removing) saved.delete(key);
    else saved.set(key, kind === 'radar' ? { channel, item } : null);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...saved]));
      announce(removing ? '已取消收藏' : '已保存到我的收藏');
    } catch {
      announce('浏览器限制存储，本次收藏仅在页面打开时有效');
    }
    for (const control of document.querySelectorAll('[data-bookmark]')) {
      if (control.dataset.bookmark === key) setSaveButton(control, key);
    }
    if (activeView === 'saved' && !byId('pick-dialog').open) {
      const index = [...byId('saved-cards').querySelectorAll('[data-bookmark]')].indexOf(button);
      updateSaved();
      const remaining = byId('saved-cards').querySelectorAll('[data-bookmark]');
      (remaining[Math.min(index, remaining.length - 1)] ?? byId('open-saved')).focus();
    } else {
      setSaveButton(button, key);
      updateSaved();
    }
  });
  return button;
}

function bookmarkEntries() {
  return [...saved].reverse().flatMap(([key, snapshot]) => {
    if (key.startsWith('pick:')) {
      const pick = pickIndex.get(key);
      return pick ? [{ ...pick, kind: 'pick' }] : [];
    }
    if (key.startsWith('radar:') && snapshot?.item?.key && snapshot.item.title &&
        Object.hasOwn(channels, snapshot.channel) && Number.isFinite(Date.parse(snapshot.item.publishedAt)) &&
        globalThis.radarCollector.publicUrl(snapshot.item.url)) {
      return [{ ...snapshot, kind: 'radar' }];
    }
    return [];
  });
}

function updateSaved() {
  const entries = bookmarkEntries();
  const badge = byId('saved-badge');
  badge.hidden = entries.length === 0;
  badge.textContent = String(entries.length);
  if (activeView !== 'saved') return;
  const matches = entries.filter(({ channel }) => !savedFilter.value || savedFilter.value === channel);
  byId('saved-toolbar').hidden = entries.length === 0;
  byId('saved-count').textContent = matches.length + ' 条收藏';
  const list = byId('saved-cards');
  list.replaceChildren(...matches.map(({ channel, item, kind }) => kind === 'pick'
    ? buildCard(item, channel, true)
    : globalThis.buildRadarCard(item, channel, true)));
  if (!matches.length) {
    list.append(element('p', entries.length
      ? '这个频道还没有收藏，可切回全部频道。'
      : '还没有收藏。遇到想拍的选题或想继续核查的线索，点卡片右上角的星标。', 'empty'));
  }
}

function buildMediaGallery(media) {
  const gallery = element('div', '', 'media-gallery');
  for (const preview of media) {
    if (!safeHttps(preview.url) || !safeHttps(preview.source)) continue;
    const isVideo = preview.kind === 'video';
    const figure = element('figure', '', 'preview');
    const frame = element('div', '', 'preview-frame');
    const asset = element(isVideo ? 'video' : 'img');
    if (isVideo) {
      asset.controls = true;
      asset.playsInline = true;
      asset.preload = 'metadata';
      asset.setAttribute('aria-label', preview.alt);
      if (safeHttps(preview.poster)) {
        asset.poster = preview.poster;
        asset.preload = 'none';
      }
    } else {
      asset.alt = preview.alt;
      asset.loading = 'lazy';
      asset.decoding = 'async';
    }
    asset.addEventListener('error', () => {
      const showSource = () => {
        frame.replaceChildren(externalLink('预览暂不可用，打开原素材 ↗', preview.source, 'preview-fallback'));
      };
      if (isVideo && safeHttps(preview.poster)) {
        const posterLink = externalLink('', preview.source, 'preview-poster');
        const poster = element('img');
        poster.alt = '打开视频原帖';
        poster.addEventListener('error', showSource, { once: true });
        posterLink.append(poster);
        frame.replaceChildren(posterLink);
        poster.src = preview.poster;
      } else {
        showSource();
      }
    }, { once: true });
    frame.append(asset);
    asset.src = preview.url;
    const caption = element('figcaption');
    const bili = /^BV[0-9A-Za-z]{10}$/.test(preview.bvid ?? '');
    if (location.protocol === 'https:' && (canEmbed(preview.embed) || bili)) {
      const play = element('button', '卡内播放', 'quiet preview-play');
      play.type = 'button';
      play.addEventListener('click', () => {
        const player = element('iframe');
        player.title = preview.alt;
        player.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
        player.referrerPolicy = 'strict-origin-when-cross-origin';
        player.allowFullscreen = true;
        player.src = bili ? 'https://player.bilibili.com/player.html?bvid=' + preview.bvid + '&autoplay=1' : preview.embed + '?autoplay=1';
        frame.replaceChildren(player);
        player.focus();
        play.remove();
      });
      caption.append(play);
    }
    caption.append(externalLink(`${preview.label} ↗`, preview.source));
    figure.append(frame, caption);
    gallery.append(figure);
  }
  return gallery;
}

const pickDialog = byId('pick-dialog');
function pickButton(label, css, run) {
  const button = element('button', label, css);
  button.type = 'button';
  button.addEventListener('click', run);
  return button;
}

function pickTags(item, channel, savedView = false) {
  const meta = element('div', '', 'card-head');
  if (savedView) meta.append(element('span', channels[channel].label, 'bookmark-channel'));
  meta.append(element('span', item.topic || item.company || item.category, 'tag'));
  if (item.stage) meta.append(element('span', item.stage, 'stage'));
  if (item.archiveOnly) meta.append(element('span', '未入选', 'meta'));
  return meta;
}

function posterFor(preview) {
  return preview.kind === 'image' ? preview.url : preview.poster;
}

function buildCard(item, channel, fromSaved = false) {
  if (channel === 'ideas') return buildViewpointCard(item, fromSaved);
  const card = element('article', '', 'card pick-card');
  const info = element('div', '', 'pick-info');
  const header = element('div', '', 'card-top');
  const show = () => showPick(item, channel);
  header.append(pickTags(item, channel, fromSaved), bookmarkButton(item, channel));
  const title = element('h2');
  title.append(pickButton(item.title, 'pick-title', show));
  info.append(header, title, element('p', item.brief?.reason || item.impact || item.fact, 'pick-summary'));
  const actions = element('div', '', 'card-actions');
  actions.append(pickButton('展开选题', 'pick-open', show));
  const lead = item.media?.[0];
  if (lead) {
    const launch = pickButton('', 'cover', show);
    launch.setAttribute('aria-label', '查看素材 · ' + item.title);
    const poster = posterFor(lead);
    const asset = element(poster ? 'img' : 'video');
    asset.setAttribute('aria-hidden', 'true');
    if (poster) {
      asset.loading = 'lazy';
      asset.alt = '';
    } else {
      asset.muted = true;
      asset.playsInline = true;
      asset.preload = 'metadata';
    }
    asset.onerror = () => launch.classList.add('cover-failed');
    asset.src = poster || lead.url;
    const count = item.media.length;
    launch.append(asset, element('span', lead.audio ? count + ' 段试听' : count + ' 份素材', 'cover-count'));
    card.append(launch);
    card.classList.add('illustrated');
  }
  actions.append(externalLink(lead?.audio ? '原站盲听' : '原始出处', item.links[0].url, 'pick-link'),
    element('span', item.foundDate, 'meta'));
  info.append(actions);
  card.append(info);
  return card;
}

function stopPlayers(root) {
  for (const media of root.querySelectorAll('video,audio')) {
    media.pause();
    media.removeAttribute('src');
    media.load();
  }
  root.querySelectorAll('iframe').forEach(player => player.remove());
}

function pickGallery(media) {
  const box = element('section', '', 'pick-gallery');
  const tabs = element('div', '', 'pick-strip');
  const focus = element('div', '', 'pick-focus');
  const links = element('div', '', 'pick-links');
  const buttons = media.map((m, index) => {
    const label = m.audio ? '试听 ' + 'ABCDEF'[index] : m.kind === 'video' || m.embed || m.bvid ? '视频' : /\.gif($|\?)/i.test(m.url) ? '动图' : '图片';
    const tab = pickButton('', 'pick-thumb', () => select(index));
    tab.title = m.label;
    tab.setAttribute('aria-label', label + ' · ' + m.label);
    const poster = posterFor(m);
    if (poster && !m.audio) {
      const image = element('img');
      image.alt = '';
      image.loading = 'lazy';
      image.onerror = () => image.remove();
      image.src = poster;
      tab.append(image);
    }
    tab.append(element('span', m.audio ? label : label + ' ' + (index + 1)));
    return tab;
  });
  function select(index) {
    stopPlayers(focus);
    const m = media[index];
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
    const frame = buildMediaGallery([m]);
    const caption = frame.querySelector('figcaption');
    if (caption) {
      caption.querySelector('a')?.remove();
      if (!caption.children.length) caption.remove();
    }
    const picture = frame.querySelector('.preview-frame > img');
    if (picture) {
      picture.loading = 'eager';
      picture.fetchPriority = 'high';
      const zoom = externalLink('', m.url, 'pick-zoom');
      zoom.title = '打开原图';
      if (!picture.complete) {
        zoom.classList.add('loading-picture');
        const ready = () => zoom.classList.remove('loading-picture');
        picture.addEventListener('load', ready, { once: true });
        picture.decode().then(ready, ready);
      }
      picture.replaceWith(zoom);
      zoom.append(picture);
    }
    focus.replaceChildren(frame);
    if (m.audio && safeHttps(m.audio)) {
      const player = element('audio');
      player.controls = true;
      player.preload = 'none';
      player.setAttribute('aria-label', m.label);
      player.addEventListener('error', () => {
        if (player.hasAttribute('src')) player.replaceWith(externalLink('试听加载失败，去原站盲听', m.source, 'pick-link'));
      }, { once: true });
      player.src = m.audio;
      focus.append(player);
    }
    links.replaceChildren(element('span', m.label), externalLink(m.kind === 'video' ? '打开原片' : '查看原图', m.url),
      externalLink(m.audio ? '去原站盲听' : m.embed || m.bvid ? '原站视频' : '素材出处', m.source));
  }
  tabs.append(...buttons);
  box.append(focus, links);
  if (buttons.length > 1) box.append(tabs);
  select(0);
  return box;
}

function showPick(item, channel) {
  const b = item.brief;
  const top = element('header', '', 'pick-top');
  const row = element('div', '', 'pick-row');
  const close = pickButton('关闭', 'quiet', () => pickDialog.close());
  close.autofocus = true;
  row.append(pickTags(item, channel), bookmarkButton(item, channel), close);
  const title = element('h2', item.title);
  title.id = 'pick-heading';
  top.append(row, title, element('p', [item.foundDate + ' 收录', b?.creator || item.evidence].join('  ·  '), 'meta'));
  const body = element('div', '', 'pick-body');
  if (item.media?.length) body.append(pickGallery(item.media));
  if (b?.comparison) {
    const chart = element('div', '', 'pick-compare');
    for (const [when, ...rows] of b.comparison) {
      const column = element('div');
      column.append(element('strong', when), ...rows.map(r => element('p', r)));
      chart.append(column);
    }
    body.append(chart);
  }
  function note(label, heading, content, tone) {
    if (!content) return;
    const panel = element('section', '', 'pick-note ' + tone);
    const head = element('h3', heading);
    head.prepend(element('span', label));
    panel.append(head, element('p', content));
    body.append(panel);
  }
  note('特点', item.company ? '发生了什么' : '它能做什么', b?.feature || item.fact, 'basic');
  note('亮点', item.company ? '变化在哪' : '特别在哪一步', b?.highlight || item.analysis, 'contrast');
  note('看点', b ? [b.use, b.emotion].filter(Boolean).join(' · ') : (item.impact ? '谁会在意' : '第一镜怎么拍'),
    b?.reason || item.impact || item.angle, 'audience');
  function section(label, content) {
    if (content) body.append(element('h3', label), element('p', content));
  }
  if (b?.questions?.length) {
    const list = element('ul');
    list.append(...b.questions.map(q => element('li', q)));
    body.append(element('h3', '值得追问'), list);
  }
  if (b || item.impact) section('第一镜怎么拍', item.angle);
  section(item.company ? '进展与依据' : '怎么体验 · 成本与进展', b?.access);
  section('还要核实', item.limit);
  if (!b) section('下一步看什么', item.watch);
  const refs = element('div', '', 'pick-sources');
  refs.append(element('h3', '原始资料'), element('p', item.eventDate, 'meta'));
  for (const link of item.links) refs.append(externalLink(link.label, link.url, 'pick-link'));
  const actions = element('div', '', 'card-actions');
  actions.append(pickButton('复制选题与素材链接', 'pick-open', () => copyMaterial(item)),
    pickButton('分享这条选题', 'quiet', async () => {
      const url = new URL('https://xuwn0623.github.io/cantonese-daily-practice/tech-desk/');
      url.searchParams.set('topic', channel);
      url.searchParams.set('pick', item.id);
      try {
        await navigator.clipboard.writeText(url.href);
        announce('已复制选题详情链接');
      } catch {
        window.prompt('复制选题详情链接', url.href);
      }
    }));
  body.append(refs, actions);
  pickDialog.replaceChildren(top, body);
  pickDialog.showModal();
  pickDialog.scrollTop = 0;
}
pickDialog.addEventListener('close', () => {
  stopPlayers(pickDialog);
  const toast = byId('toast');
  toast.hidden = true;
  document.body.append(toast);
  pickDialog.replaceChildren();
  const url = new URL(location.href);
  if (url.searchParams.has('pick')) {
    url.searchParams.delete('pick');
    history.replaceState(null, '', url);
  }
});
pickDialog.addEventListener('click', event => {
  if (event.target !== pickDialog) return;
  const r = pickDialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) pickDialog.close();
});

function buildViewpointCard(item, fromSaved) {
  const card = element('article', '', 'card viewpoint-card');
  const header = element('div', '', 'card-top');
  const meta = element('div', '', 'card-head');
  if (fromSaved) meta.append(element('span', channels.ideas.label, 'bookmark-channel'));
  meta.append(element('span', item.category, 'tag'), element('span', item.evidence, 'meta'));
  header.append(meta, bookmarkButton(item, 'ideas'));

  const fields = element('dl', '', 'viewpoint-fields');
  const entries = [['观点', item.claim], ['依据', item.fact]];
  if (item.tryIt) entries.push(['马上试', item.tryIt]);
  entries.push(['开场与拍法', item.angle], ['判断边界', item.limit]);
  for (const [label, value] of entries) {
    fields.append(element('dt', label), element('dd', value));
  }
  const actions = element('div', '', 'card-actions');
  for (const { label, url } of item.links) actions.append(externalLink(label, url, 'action-link'));
  const copy = element('button', '复制选题', 'quiet copy');
  copy.type = 'button';
  copy.addEventListener('click', () => copyMaterial(item));
  actions.append(copy);
  card.append(header, element('h2', item.title));
  if (item.precedent) {
    const reference = item.precedent;
    const panel = element('section', '', 'viewpoint-precedent');
    const title = element('p', '', 'precedent-title');
    title.append(element('strong', '爆款图文参照　'), externalLink(reference.title, reference.url));
    const meta = element('p', precedentMeta(reference), 'meta');
    meta.append(document.createTextNode(' · '), externalLink('数据出处', reference.metricsUrl));
    if (reference.readingUrl) meta.append(document.createTextNode(' · '), externalLink('可读备份', reference.readingUrl));
    const notes = element('dl', '', 'viewpoint-fields');
    notes.append(element('dt', '可借鉴'), element('dd', reference.pattern),
      element('dt', '为什么现在讲'), element('dd', reference.whyNow));
    panel.append(title, meta, notes);
    card.append(panel);
  }
  card.append(fields, actions);
  return card;
}

function buildFilters(container, labels, selected, onChange) {
  container.replaceChildren(...labels.map(([value, label]) => {
    const button = element('button', label, 'filter');
    button.type = 'button';
    button.setAttribute('aria-pressed', String(selected === value));
    button.addEventListener('click', () => {
      onChange(value);
      container.querySelector('[aria-pressed="true"]')?.focus();
    });
    return button;
  }));
}

function render() {
  const channel = channels[channelId];
  const state = preferences[channelId];
  const { editions, field } = channel;
  const edition = editions.find(({ date }) => date === state.date);
  const allRobots = channelId === 'hardware' && state.date === 'robots';
  const pool = allRobots ? [...new Map(editions.flatMap(e => e.items)
    .filter(item => item.robotDemo || (/机器人|机械手|机械臂|机器狗/.test(item.topic + item.title) &&
      item.media?.some(m => m.kind === 'video' || m.embed || m.bvid))).map(item => [item.id, item])).values()] : edition?.items ?? [];
  const isIdeas = channelId === 'ideas';
  byId('archive-control').hidden = !pool.some(item => item.archiveOnly);
  const base = pool.filter(item => !item.archiveOnly || byId('include-archive').checked);
  if (isIdeas) {
    const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format();
    const latest = editions[0]?.date;
    const status = byId('view-description');
    status.hidden = latest === today;
    status.textContent = latest
      ? `今日更新待发布，最新一期为 ${formatDate(latest)}。`
      : '首期待发布。';
  }
  byId('precedent-control').hidden = !isIdeas;
  const onlyPrecedents = isIdeas && precedentOnly.checked;
  const categories = ['', ...new Set(base.map((item) => item[field]).filter(Boolean))];
  if (!categories.includes(state.category)) state.category = '';
  byId('topic-label').textContent = channel.filter;
  byId('topic-control').hidden = categories.length < 3;
  categoryList.replaceChildren(...categories.map((category) => new Option(category || '全部', category)));
  categoryList.value = state.category;

  const query = state.query.trim().toLowerCase();
  const matches = base.filter((item) => (
    (!state.category || item[field] === state.category) &&
    (!onlyPrecedents || item.precedent) &&
    [item.title, item.category, item.evidence, item.eventDate, item.claim, item.fact, item.angle, item.tryIt, item.company, item.region, item.topic, item.stage, item.analysis, item.impact,
      ...Object.values(item.brief ?? {}).flat(), ...(item.media ?? []).map(m => m.label),
      item.precedent?.title, item.precedent?.creator, item.precedent?.whyNow, ...item.links.map(({ label }) => label)]
      .some((value) => typeof value === 'string' && value.toLowerCase().includes(query))
  ));
  const totalLabel = `${matches.length} 条${channelId === 'companies' ? '事件' : '选题'}`;
  byId('count').textContent = isIdeas && !onlyPrecedents
    ? `${totalLabel} · ${matches.filter(({ precedent }) => precedent).length} 条有爆款图文参照` : totalLabel;
  cardList.replaceChildren(...matches.map((item) => buildCard(item, channelId)));
  if (!matches.length) {
    const message = query || state.category || onlyPrecedents ? '没有符合筛选条件的选题。' : '这个频道暂时没有选题。';
    cardList.append(element('p', message, 'empty'));
  }
}

function routeHref(key, view) {
  if (view === 'saved') return './index.html?view=saved';
  const params = new URLSearchParams();
  if (key !== 'ai') params.set('topic', key);
  if (view === 'radar' && channels[key].radar !== false) {
    params.set('view', 'radar');
    const current = new URLSearchParams(location.search);
    for (const filter of ['range', 'day']) {
      if (current.has(filter)) params.set(filter, current.get(filter));
    }
  }
  return './index.html' + (params.size ? '?' + params : '');
}

const shareDesk = byId('share-desk');
shareDesk?.addEventListener('click', async () => {
  const url = new URL('https://xuwn0623.github.io/cantonese-daily-practice/tech-desk/');
  url.search = new URL(routeHref(channelId, activeView), url).search;
  if (channelId === 'hardware' && activeView === 'picks' && preferences.hardware.date === 'robots') url.searchParams.set('archive', 'robots');
  try {
    await navigator.clipboard.writeText(url.href);
    announce('已复制当前栏目的公开链接，朋友无需登录');
  } catch {
    window.prompt('请复制当前栏目的公开链接', url.href);
  }
});

function renderRoute() {
  if (byId('pick-dialog').open) byId('pick-dialog').close();
  const params = new URLSearchParams(location.search);
  const requested = params.get('topic');
  channelId = Object.hasOwn(channels, requested) ? requested : 'ai';
  const requestedView = params.get('view');
  const channel = channels[channelId];
  activeView = requestedView === 'saved' || (requestedView === 'radar' && channel.radar !== false)
    ? requestedView : 'picks';
  const viewingSaved = activeView === 'saved';
  if (shareDesk) shareDesk.hidden = viewingSaved;
  const state = preferences[channelId];
  const opened = activeView === 'picks' && channelId !== 'ideas' && params.get('pick');
  const issue = opened && channel.editions.find(e => e.items.some(i => i.id === opened));
  const chosen = issue && issue.items.find(i => i.id === opened);
  if (chosen) {
    state.date = issue.date;
    state.category = state.query = '';
    byId('include-archive').checked = !!chosen.archiveOnly;
  }
  if (channelId === 'hardware' && activeView === 'picks' && params.get('archive') === 'robots') state.date = 'robots';
  document.body.dataset.channel = channelId;
  const title = viewingSaved ? '我的收藏' : channel.label;
  document.title = title + (activeView === 'radar' ? ' · 热点雷达' : '') + ' · 每日科技溯源台';
  byId('desk-heading').textContent = title;
  byId('edition-summary').textContent = viewingSaved ? '把想拍的选题和待核的线索留在这里。收藏保存在当前浏览器。' : channel.summary;
  byId('channel-views').hidden = viewingSaved || channel.radar === false;
  const description = byId('view-description');
  description.hidden = viewingSaved || channel.radar === false;
  description.textContent = activeView === 'radar'
    ? '按北京时间的收录日期回看。跨天重复的线索合并显示，卡片保留原帖或信源时间。'
    : '';
  if (activeView === 'picks') description.hidden = true;
  if (activeView === 'picks' && channelId === 'hardware') {
    description.hidden = false;
    const see = element('a', '跨日期看机器人演示 →');
    see.href = routeHref('hardware', 'picks') + '&archive=robots';
    description.append(see);
  }
  for (const link of document.querySelectorAll('a[data-channel], a[data-view]')) {
    const selected = link.dataset.channel ? !viewingSaved && link.dataset.channel === channelId : link.dataset.view === activeView;
    link.href = routeHref(link.dataset.channel ?? channelId, link.dataset.view ?? (viewingSaved ? 'picks' : activeView));
    if (selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  byId('picks-panel').hidden = activeView !== 'picks';
  byId('radar-panel').hidden = activeView !== 'radar';
  byId('saved-panel').hidden = !viewingSaved;
  dateSelect.replaceChildren(...channel.editions.map(({ date }) => new Option(formatDate(date), date)));
  if (channelId === 'hardware') dateSelect.prepend(new Option('机器人演示 · 跨日期', 'robots'));
  if (!channel.editions.length) dateSelect.append(new Option('暂无归档', ''));
  dateSelect.disabled = channel.editions.length === 0;
  dateSelect.value = state.date ?? '';
  search.value = state.query;
  search.placeholder = channel.placeholder;
  search.setAttribute('aria-label', channel.placeholder);
  if (activeView === 'picks') render();
  if (chosen) showPick(chosen, channelId);
  updateSaved();
  document.dispatchEvent(new CustomEvent('desknavigate', { detail: { channel: channelId, view: activeView } }));
}

for (const link of document.querySelectorAll('a[data-channel], a[data-view]')) {
  link.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.getAttribute('aria-current') === 'page') return;
    history.pushState(null, '', link.href);
    renderRoute();
  });
}
window.addEventListener('popstate', renderRoute);
dateSelect.addEventListener('change', () => {
  const state = preferences[channelId];
  state.date = dateSelect.value;
  if (channelId === 'hardware' && location.protocol === 'https:') {
    const url = new URL(location.href);
    if (state.date === 'robots') url.searchParams.set('archive', 'robots');
    else url.searchParams.delete('archive');
    history.replaceState(null, '', url);
  }
  state.category = '';
  render();
});
categoryList.addEventListener('change', () => {
  preferences[channelId].category = categoryList.value;
  render();
});
precedentOnly.addEventListener('change', render);
byId('include-archive').addEventListener('change', render);
search.addEventListener('input', () => {
  preferences[channelId].query = search.value;
  render();
});
savedFilter.addEventListener('change', updateSaved);
window.addEventListener('storage', (event) => {
  if (event.key !== null && event.key !== storageKey && event.key !== legacyStorageKey) return;
  saved = loadBookmarks();
  for (const button of document.querySelectorAll('[data-bookmark]')) setSaveButton(button, button.dataset.bookmark);
  updateSaved();
});
const sourceSearch = byId('source-search');
const sourceCreators = byId('source-creators');
const sourceList = byId('source-list');
const sourceFilters = byId('source-filters');
const sourceAreas = [['', '全部'], ...Object.entries(channels).map(([key, { label }]) => [key, label])];
let sourceArea = 'ai';
function renderSourceFilters() {
  buildFilters(sourceFilters, sourceAreas, sourceArea, (area) => {
    sourceArea = area;
    renderSourceFilters();
    renderSources();
  });
}
byId('open-sources').addEventListener('click', () => {
  sourceArea = activeView === 'saved' ? '' : channelId;
  sourceSearch.value = '';
  sourceCreators.checked = false;
  renderSourceFilters();
  renderSources();
  sourceDialog.showModal();
});
function renderSources() {
  const query = sourceSearch.value.trim().toLowerCase();
  const isIdeas = sourceArea === 'ideas';
  const catalog = (isIdeas ? window.VIEWPOINT_SOURCES : window.SOURCES) ?? [];
  const sources = catalog.filter(({ name, group, purpose, area, kind, aliases = [] }) =>
    (isIdeas || !sourceArea || (area || 'ai') === sourceArea) &&
    (!sourceCreators.checked || kind === 'creator') &&
    [name, group, purpose, ...aliases].some((value) => value.toLowerCase().includes(query))
  );
  const references = sources.filter((source) => source.watch === 'reference').length;
  byId('source-count').textContent = `${sources.length - references} 个信源` + (references ? ` · ${references} 份参考资料` : '');
  const groups = new Map();
  for (const source of sources) {
    let section = groups.get(source.group);
    if (!section) {
      section = element('section', '', 'source-group');
      section.append(element('h3', source.group));
      groups.set(source.group, section);
    }
    const row = element('div', '', 'feed');
    const mode = source.channelSearch ? '视频号待核' : source.scan && !source.feed ? '自动查新' : source.feed || source.watch === 'automatic' ? '自动订阅' :
      source.watch === 'priority' ? '每轮核查' : source.watch === 'reference' ? '溯源资料' : '轮查';
    row.append(source.channelSearch ? element('strong', source.name) : externalLink(source.name, source.url), element('span', mode, 'source-mode'), element('p', source.purpose));
    if (source.channelSearch) row.append(externalLink('检索同名图文 ↗', source.url));
    if (source.links?.length) {
      const links = element('div', '', 'source-links');
      for (const { label, url } of source.links) links.append(externalLink(label, url));
      row.append(links);
    }
    section.append(row);
  }
  sourceList.replaceChildren(...groups.values());
  if (!sources.length) sourceList.append(element('p', '没有符合条件的信源。', 'empty'));
}
sourceSearch.addEventListener('input', renderSources);
sourceCreators.addEventListener('change', renderSources);
renderRoute();
