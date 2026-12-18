(() => {
  const collector = globalThis.radarCollector;
  const time = document.querySelector('#radar-time');
  const result = document.querySelector('#radar-result');
  const cards = document.querySelector('#radar-cards');
  const coverage = document.querySelector('#radar-coverage');
  const sourceLinks = document.querySelector('#radar-source-links');
  const panel = document.querySelector('#radar-panel');
  const refresh = document.querySelector('#refresh-radar');
  const buttons = document.querySelectorAll('[data-lane]');
  const view = document.querySelector('#radar-view');
  const format = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  });
  const cacheKey = 'tech-source-desk-radar-v1';
  let loadingBriefs = false;
  function loadBriefs() {
    if (window.RADAR_BRIEFS || loadingBriefs) return;
    loadingBriefs = true;
    const script = document.createElement('script');
    script.src = './radar-briefs.js';
    script.onload = script.onerror = () => {
      loadingBriefs = false;
      script.remove();
      render();
      if (!document.getElementById('saved-panel').hidden) updateSaved();
    };
    document.head.append(script);
  }
  const hasChinese = (value) => /\p{Script=Han}/u.test(value ?? '');
  const dayInput = document.querySelector('#radar-day');
  const query = document.querySelector('#radar-search');
  const more = document.querySelector('#radar-more');
  const archiveStatus = document.querySelector('#archive-status');
  const beijingDay = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' });
  const pageSize = 24;
  const pending = new Map();
  window.RADAR_HISTORY ??= {};
  let lane = '24';
  let shown = pageSize;
  let revision = 0;
  let loadingArchive = false;
  let failedArchive = false;
  let historyRows = [];
  let batches = window.RADAR_BATCHES ?? [];
  let channel = document.body.dataset.channel || 'ai';
  const sidebarSources = {
    ai: ['GitHub Trending', 'Show HN', 'XHunt · 全球 AI 热榜', 'Simon Willison'],
    hardware: ['宇树科技 Unitree', 'Boston Dynamics 视频库', 'Waymo 官方博客', '小鹏汽车资讯中心'],
    companies: ['港交所披露易', 'SEC EDGAR', '字节跳动新闻中心', '晚点 LatePost'],
  };
  const scopedFeeds = {
    ai: new Set(['hn-hot', 'hn-new', 'github-ai', 'releases', 'simon', 'xhunt-global', 'xhunt-cn', 'openai-rss', 'x-list', 'aihot']),
    hardware: new Set(['hn-hot', 'hn-new', 'github-ai', 'github-robotics', 'releases', 'xhunt-global', 'xhunt-cn', 'x-list', 'aihot']),
    companies: new Set(['hn-hot', 'xhunt-global', 'xhunt-cn', 'openai-rss', 'x-list', 'aihot']),
  };

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function link(label, url, className) {
    const address = collector.publicUrl(url);
    const node = element(address ? 'a' : 'span', label, className);
    if (address) {
      node.href = address.href;
      node.target = '_blank';
      node.rel = 'noopener noreferrer';
    }
    return node;
  }

  function buildRadarCard(item, area, fromSaved = false) {
    const brief = window.RADAR_BRIEFS?.[item.key] ?? item.brief;
    const title = brief?.title ?? (hasChinese(item.title) ? item.title : '新线索，待整理中文标题');
    const description = hasChinese(item.description) && item.description !== item.title ? item.description : '';
    const card = element('article', '', 'card radar-card');
    card.id = 'radar-' + encodeURIComponent(item.key);
    const header = element('div', '', 'card-top');
    const head = element('div', '', 'card-head');
    const actions = element('div', '', 'card-actions');
    if (fromSaved) head.append(element('span', channels[area].label, 'bookmark-channel'), element('span', '雷达线索', 'tag'));
    const timeLabel = item.source === 'Hacker News' || item.source === 'Show HN' ? 'HN 收录 ' : '';
    head.append(element('span', item.source, fromSaved ? 'meta' : 'tag'),
      element('time', timeLabel + format.format(new Date(item.publishedAt)), 'meta'));
    head.lastChild.dateTime = item.publishedAt;
    if (item.metric) head.append(element('span', item.metric, 'meta'));
    const change = item.change ?? collector.changeFor(item);
    if (change) head.append(element('span', change.label + ' +' + change.amount + ' · ' +
      format.format(new Date(change.from)) + ' 至 ' + format.format(new Date(change.to)), 'tag'));
    header.append(head, bookmarkButton(brief ? { ...item, brief } : item, area, 'radar'));
    card.append(header, element('h2', title));
    const placeholder = loadingBriefs ? '正在加载中文摘要…' :
      window.RADAR_BRIEFS ? '这条线索刚收录，中文摘要待补。' : '中文摘要暂时无法加载，可查看原文。';
    card.append(element('p', brief?.summary || description || placeholder, 'radar-summary'));
    if (brief?.check) {
      const check = element('p', '', 'radar-check');
      check.append(element('strong', '选题判断'), brief.check);
      card.append(check);
    }
    if (brief?.media?.length) card.append(buildMediaGallery(brief.media));
    if (brief?.demo) actions.append(link(brief.demo.label, brief.demo.url, 'action-link radar-demo'));
    if (brief?.source && brief.source.url !== item.url) actions.append(link(brief.source.label, brief.source.url, 'action-link'));
    actions.append(link(item.sourceLabel, item.url, 'action-link'));
    if (item.project && item.project !== brief?.demo?.url) actions.append(link('原帖附的项目或演示', item.project, 'action-link'));
    if (item.discussion) actions.append(link('看 HN 讨论', item.discussion, 'action-link'));
    if (item.via) actions.append(link(item.discovery ? 'AIHOT 发现页' : 'XHunt 榜单', item.via, 'action-link'));
    card.append(actions);
    const notes = element('details', '', 'radar-original');
    notes.append(element('summary', brief?.basis === 'source' ? '摘要依据 · 已读出处' :
      brief ? '摘要依据 · 信源标题或简介' : '查看信源原始文字'));
    if (item.title !== title) notes.append(element('p', item.title));
    if (item.description && item.description !== description && item.description !== brief?.summary) {
      notes.append(element('p', item.description));
    }
    if (notes.childElementCount === 1) {
      const caption = element('p');
      caption.append(link(item.sourceLabel, item.url));
      notes.append(caption);
    }
    card.append(notes);
    return card;
  }
  globalThis.buildRadarCard = buildRadarCard;

  function loadScript(path) {
    if (pending.has(path)) return pending.get(path);
    const task = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = path;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    }).finally(() => pending.delete(path));
    pending.set(path, task);
    return task;
  }

  const isHistory = () => lane !== '24' && lane !== '6';

  async function loadArchive() {
    const request = ++revision;
    historyRows = [];
    failedArchive = false;
    loadingArchive = isHistory();
    render();
    if (!loadingArchive) return;
    try {
      if (!window.RADAR_ARCHIVE) await loadScript('./radar-history/index.js');
      if (request !== revision) return;
      const today = beijingDay.format(Date.now());
      const last = dayInput.value || today;
      let first = dayInput.value;
      if (lane === '7d' || lane === '30d') {
        first = beijingDay.format(Date.now() - (parseInt(lane, 10) - 1) * 86400000);
      }
      const months = Object.entries(window.RADAR_ARCHIVE)
        .filter(([id, entry]) => id.endsWith('-' + channel) &&
          entry.days.some(day => day >= first && day <= last));
      const results = await Promise.allSettled(months.map(async ([id, entry]) => {
        if (!window.RADAR_HISTORY[id]) {
          await loadScript('./radar-history/' + id + '.js?v=' + entry.version);
        }
        return Object.entries(window.RADAR_HISTORY[id])
          .filter(([day]) => day >= first && day <= last)
          .flatMap(([day, entries]) => Object.entries(entries).map(([key, item]) => ({ ...item, key, day })));
      }));
      if (request !== revision) return;
      failedArchive = results.some(part => part.status === 'rejected');
      historyRows = results.flatMap(part => part.value ?? [])
        .sort((a, b) => b.observed.localeCompare(a.observed) || b.publishedAt.localeCompare(a.publishedAt));
    } catch {
      if (request === revision) failedArchive = true;
    } finally {
      if (request === revision) {
        loadingArchive = false;
        render();
      }
    }
  }

  function matchingItems() {
    const rows = isHistory() ? historyRows : collector.shortlist(batches, Number(lane), Date.now(), view.value, channel);
    const keywords = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = new Map();
    for (const row of rows) {
      if (matches.has(row.key)) continue;
      if (isHistory() && view.value !== 'all' && !row.filters.includes(view.value)) continue;
      if (keywords.length) {
        const brief = window.RADAR_BRIEFS?.[row.key];
        const text = [row.title, row.description, row.source, row.url, row.project,
          brief?.title, brief?.summary, brief?.check, brief?.source?.label, brief?.source?.url,
          brief?.demo?.label].join(' ').toLowerCase();
        if (!keywords.every(word => text.includes(word))) continue;
      }
      matches.set(row.key, row);
    }
    return [...matches.values()];
  }

  function selectRange(value, day = '', updateUrl = true) {
    lane = value;
    shown = pageSize;
    dayInput.value = day;
    for (const option of buttons) option.setAttribute('aria-pressed', String(option.dataset.lane === lane));
    refresh.hidden = isHistory();
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.delete('range');
      url.searchParams.delete('day');
      if (day) url.searchParams.set('day', day);
      else if (lane !== '24') url.searchParams.set('range', lane);
      history.replaceState(null, '', url);
      for (const link of document.querySelectorAll('a[data-channel], a[data-view="radar"]')) {
        link.href = routeHref(link.dataset.channel ?? channel, 'radar');
      }
    }
    loadArchive();
  }

  function showCards(items) {
    const list = document.createDocumentFragment();
    let day;
    for (const item of items.slice(0, shown)) {
      if (item.day && day !== item.day) {
        day = item.day;
        list.append(element('h2', formatDate(day) + ' 收录', 'archive-day'));
      }
      list.append(buildRadarCard(item, channel));
    }
    cards.replaceChildren(list);
    more.hidden = items.length <= shown;
    more.textContent = '加载更多（还剩 ' + Math.max(0, items.length - shown) + ' 条）';
  }

  function render() {
    if (panel.hidden) return;
    const feeds = batches.filter(({ id }) => scopedFeeds[channel].has(id) || id === 'sources-' + channel ||
      (channel === 'hardware' && id === 'sources-robots'));
    const last = feeds.map(({ attemptedAt }) => attemptedAt).sort().at(-1);
    time.textContent = last ? '最近扫描 ' + format.format(new Date(last)) : '';
    const items = matchingItems();
    archiveStatus.hidden = !failedArchive;
    if (failedArchive) {
      archiveStatus.textContent = '部分归档未能加载，搜索结果可能不完整。';
      const retry = element('button', '重试', 'quiet');
      retry.addEventListener('click', loadArchive);
      archiveStatus.append(retry);
    }
    if (isHistory() && historyRows.length) {
      const oldest = historyRows.at(-1).day;
      const newest = historyRows[0].day;
      time.textContent = oldest === newest ? oldest + ' 收录' : oldest + ' 至 ' + newest;
    } else if (isHistory()) time.textContent = '';
    const summarized = items.filter((item) => window.RADAR_BRIEFS?.[item.key]?.summary).length;
    result.textContent = loadingArchive ? '正在加载历史线索…' :
      !isHistory() && refresh.disabled ? '正在扫描公开信源…' : items.length + ' 条候选' +
      (items.length ? ' · ' + summarized + ' 条有中文摘要' : '');
    if (!loadingArchive && !refresh.disabled && !window.RADAR_BRIEFS) {
      result.textContent = items.length + ' 条候选 · ';
      if (loadingBriefs) {
        result.append('正在加载中文摘要…');
      } else {
        const retry = element('button', '重新加载中文摘要', 'quiet');
        retry.type = 'button';
        retry.addEventListener('click', () => {
          loadBriefs();
          render();
        });
        result.append(retry);
      }
    }
    if (query.value.trim() && lane !== 'all') {
      const expand = element('button', '搜全部历史', 'quiet');
      expand.addEventListener('click', () => selectRange('all'));
      result.append(expand);
    }
    showCards(items);
    coverage.replaceChildren();
    sourceLinks.replaceChildren();

    if (!items.length && !loadingArchive && !failedArchive && !loadingBriefs) {
      const message = query.value.trim() ? '没有匹配的线索，试试其他关键词或扩大时间范围。' :
        isHistory() ? '这段时间没有符合条件的归档，可调整日期或线索类型。' :
        view.value === 'change' ? '需要两次间隔至少 10 分钟的有效快照，才会显示同一条线索的互动增量。' :
        '当前时段没有符合条件的线索。可以切换时间范围，或打开本频道信源。';
      cards.append(element('p', message, 'empty'));
    }
    for (const name of sidebarSources[channel]) {
      const source = window.SOURCES?.find((item) => item.name === name);
      if (!source) continue;
      const entry = element('li');
      entry.append(link(source.name, source.url));
      sourceLinks.append(entry);
    }
    for (const batch of feeds) {
      let status = batch.state === 'ok' ? '本轮读取 ' + batch.scanned + ' 条' + (batch.capped ? '，抽样' : '') : batch.detail;
      if (batch.state === 'ok' && batch.detail) status += ' · ' + batch.detail;
      if (batch.state === 'ok') status += ' · ' + format.format(new Date(batch.observedAt));
      if (batch.state === 'error' && batch.observedAt) status += ' · 暂显示 ' + format.format(new Date(batch.observedAt)) + ' 的缓存';
      const entry = element('li');
      entry.append(element('strong', batch.label), element('small', status));
      coverage.append(entry);
    }
    for (const [id, title, status, url] of [
      ['x-list', '自选 X List', '等待读取授权与公开 List', 'https://x.com/i/lists'],
      ['aihot', 'AIHOT 中文线索', '编辑端扫描，点此查看最新公开精选', 'https://aihot.news/'],
      ['wechat', '公众号 / 语鲸', '语鲸订阅与原文核查', 'https://lingowhale.com/help'],
      ['domestic', '微博 / B 站 / 小红书', '按主题人工补查'],
    ]) {
      if (channel !== 'ai') continue;
      if (batches.some((batch) => batch.id === id)) continue;
      const entry = element('li');
      entry.append(url ? link(title, url) : element('strong', title), element('small', status));
      coverage.append(entry);
    }
  }

  async function refreshPublic() {
    if (refresh.disabled || refresh.hidden) return;
    refresh.disabled = true;
    render();
    try {
      const freshest = new Map(batches.map((batch) => [batch.id, batch]));
      try {
        const cached = JSON.parse(localStorage.getItem(cacheKey));
        for (const batch of Array.isArray(cached) ? cached : []) {
          if (!freshest.has(batch.id) || batch.attemptedAt > freshest.get(batch.id).attemptedAt) freshest.set(batch.id, batch);
        }
      } catch { /* Optional. */ }
      const live = await collector.collect([...freshest.values()]);
      const refreshed = new Set(live.map((batch) => batch.id));
      batches = [...live, ...batches.filter((batch) => !refreshed.has(batch.id))];
      try {
        localStorage.setItem(cacheKey, JSON.stringify(batches.filter((batch) => collector.publicIds.includes(batch.id))));
      } catch { /* Optional. */ }
    } finally {
      refresh.disabled = false;
      render();
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', () => selectRange(button.dataset.lane));
  }
  dayInput.max = beijingDay.format(Date.now());
  dayInput.addEventListener('change', () => {
    if (dayInput.reportValidity()) selectRange(dayInput.value ? 'day' : 'all', dayInput.value);
  });
  more.addEventListener('click', () => {
    shown += pageSize;
    showCards(matchingItems());
  });
  function filterRows() {
    shown = pageSize;
    render();
  }
  query.addEventListener('input', filterRows);
  refresh.addEventListener('click', refreshPublic);
  view.addEventListener('change', filterRows);
  if (location.protocol === 'file:') {
    const editorial = document.createElement('script');
    editorial.src = './radar-editorial.js';
    editorial.addEventListener('load', () => {
      batches = [...batches, ...(window.RADAR_EDITORIAL ?? [])];
      view.add(new Option('AIHOT 与公众号', 'editorial'));
      render();
    });
    document.head.append(editorial);
  }

  document.addEventListener('desknavigate', (event) => {
    if (event.detail.view === 'radar' || event.detail.view === 'saved') loadBriefs();
    const next = event.detail.channel;
    if (!Object.hasOwn(scopedFeeds, next)) return;
    if (next !== channel) {
      view.value = 'all';
      query.value = '';
      channel = next;
    }
    if (event.detail.view !== 'radar') return;
    const params = new URLSearchParams(location.search);
    dayInput.value = params.get('day') || '';
    const selected = [...buttons].find(button => button.dataset.lane === params.get('range'));
    if (dayInput.value && dayInput.validity.valid) selectRange('day', dayInput.value, false);
    else selectRange(selected?.dataset.lane ?? '24', '', false);
  });
  render();
})();
