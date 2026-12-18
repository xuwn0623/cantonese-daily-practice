(() => {
  const hour = 3_600_000;
  const technology = /\b(ai|llm|agent|model|robot\w*|autonom\w*|vision|render\w*|video|image|3d|open.source|hardware|drone\w*|simulation|browser|gpu|chip\w*|self.driving|arxiv|deepmind|waymo|anthropic|openai)\b/i;
  const firstHandHost = /(^|\.)(github\.com|arxiv\.org|huggingface\.co|youtube\.com|youtu\.be|vimeo\.com)$/i;
  const companyEvent = /\b(antitrust|acquisition|acquires|merger|layoff\w*|resign\w*|restructur\w*|executive succession|earnings|sec filing|regulat\w*|lawsuit|cfo|revenue)\b|反垄断|收购|并购|裁员|卸任|离职|换帅|接任|组织调整|财报|营收|监管|听证|诉讼|董事会/iu;
  const hardwareEvent = /\b(robotics|robot(?:s|axi|ic)?|humanoid|robot arm|self.driving|autonomous (?:vehicle|car|driving)|drone\w*|wearable\w*|crowdfund\w*|kickstarter|raspberry pi|firmware|handheld|semiconductor)\b|机器人|机器狗|灵巧手|机械臂|扑翼飞行器|仿生机械|实机|无人驾驶|自动驾驶|概念车|座舱|众筹|硬件|芯片/iu;
  const newest = (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt);
  const strongest = (a, b) => b.score - a.score || newest(a, b);

  async function request(url, options = {}) {
    const response = await fetch(url, { ...options, signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return response;
  }

  async function json(url, options) { return (await request(url, options)).json(); }
  async function text(url) { return (await request(url)).text(); }

  function publicUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password ? url : null;
    } catch {
      return null;
    }
  }

  function canonical(value) {
    const url = publicUrl(value);
    if (!url) return '';
    url.hostname = url.hostname.replace(/^www\./, '');
    if (['x.com', 'twitter.com', 'mobile.twitter.com'].includes(url.hostname)) {
      const status = url.pathname.match(/\/status\/(\d{10,24})(?:\/|$)/);
      if (status) return 'x.com/status/' + status[1];
    }
    url.hash = '';
    for (const key of [...url.searchParams.keys()]) {
      if (/^(utm_|fbclid$|gclid$|ref$)/i.test(key)) url.searchParams.delete(key);
    }
    url.searchParams.sort();
    if (url.hostname === 'github.com') {
      const [, owner, repo, section, kind, ...rest] = url.pathname.split('/');
      if (owner && repo) {
        const base = 'github.com/' + (owner + '/' + repo.replace(/\.git$/i, '')).toLowerCase();
        if (['issues', 'pull', 'discussions'].includes(section) && kind) return base + '/' + section + '/' + kind;
        if (section === 'releases' && kind === 'tag' && rest.length) return base + '/releases/tag/' + rest.join('/');
        return base;
      }
    }
    if (url.hostname === 'arxiv.org') {
      url.pathname = url.pathname.replace(/^\/pdf\//, '/abs/').replace(/(?:v\d+)?(?:\.pdf)?$/, '');
    }
    return url.hostname + url.pathname.replace(/\/$/, '') + url.search;
  }

  function hnItem(hit, submitted) {
    const discussion = 'https://news.ycombinator.com/item?id=' + hit.objectID;
    const url = publicUrl(hit.url);
    if (!hit.title || (!technology.test(hit.title + ' ' + (url?.hostname ?? '')) &&
        !(companyEvent.test(hit.title) && /\b(openai|anthropic|netflix|apple|microsoft|nvidia|tencent|bytedance|alibaba|tiktok|meta|google|alphabet|amazon)\b/i.test(hit.title)))) return null;
    return {
      url: url?.href ?? discussion, title: hit.title, source: submitted ? 'Show HN' : 'Hacker News',
      sourceLabel: url ? (submitted ? '提交的项目链接' : '讨论所附出处') : '看 HN 原帖',
      publishedAt: hit.created_at, score: hit.points + hit.num_comments,
      metric: hit.points + ' HN 分 · ' + hit.num_comments + ' 条评论',
      counter: { id: discussion, label: 'HN 评论', value: hit.num_comments },
      discussion, primary: Boolean(submitted && url), rank: submitted ? 2 : 1,
    };
  }

  async function hackerNews(after, early) {
    const params = new URLSearchParams({
      tags: early ? 'show_hn' : 'story',
      numericFilters: 'created_at_i>' + Math.floor(after / 1000),
      hitsPerPage: early ? '60' : '80',
    });
    const path = early ? 'search_by_date?' : 'search?';
    const result = await json('https://hn.algolia.com/api/v1/' + path + params);
    return {
      scanned: result.hits.length, capped: result.nbHits > result.hits.length,
      items: result.hits.map((hit) => hnItem(hit, early || /^show hn\b/i.test(hit.title))).filter(Boolean),
    };
  }

  async function github(after, topic) {
    const params = new URLSearchParams({
      q: 'created:>=' + new Date(after).toISOString().replace(/\.\d{3}Z$/, 'Z') + ' topic:' + topic + ' fork:false archived:false',
      sort: 'stars', order: 'desc', per_page: '20',
    });
    const result = await json('https://api.github.com/search/repositories?' + params);
    return {
      scanned: result.items.length, capped: result.incomplete_results || result.total_count > result.items.length,
      items: result.items.map((repo) => ({
        url: repo.html_url, title: repo.full_name, description: repo.description, source: 'GitHub',
        sourceLabel: '仓库与 README', publishedAt: repo.created_at, score: repo.stargazers_count,
        metric: repo.stargazers_count + ' ★',
        counter: { id: String(repo.id), label: 'GitHub 星标', value: repo.stargazers_count },
        primary: true, rank: 3,
      })),
    };
  }

  const projects = [
    ['Comfy-Org/ComfyUI', 'ComfyUI'],
    ['remotion-dev/remotion', 'Remotion'],
    ['huggingface/lerobot', 'LeRobot'],
    ['0x0funky/agent-sprite-forge', 'Agent Sprite Forge'],
  ];

  async function releases(now) {
    const results = await Promise.allSettled(projects.map(([repo]) =>
      json('https://api.github.com/repos/' + repo + '/releases?per_page=4')));
    const items = [];
    const failed = [];
    let scanned = 0;
    results.forEach((result, index) => {
      const name = projects[index][1];
      if (result.status === 'rejected') {
        failed.push(name);
        return;
      }
      scanned += result.value.length;
      for (const release of result.value) {
        if (!release.draft && Date.parse(release.published_at) >= now - 24 * hour) {
          items.push({
            url: release.html_url, title: name + ' · ' + (release.name || release.tag_name),
            source: 'GitHub 官方版本', sourceLabel: '原始发布说明', publishedAt: release.published_at,
            metric: release.prerelease ? '预发行' : '正式版本', score: 25, primary: true, direct: true, rank: 5,
          });
        }
      }
    });
    if (failed.length === projects.length) throw results[0].reason;
    return {
      items, scanned, detail: '读取 ' + (projects.length - failed.length) + '/' + projects.length + ' 个项目' +
        (failed.length ? '，未读到 ' + failed.join('、') : ''),
    };
  }

  function xmlText(value = '') {
    const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
    return value.trim().replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, '$1').replace(
      /&(amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);/gi, (match, name) => {
        if (name in entities) return entities[name];
        const point = name[1]?.toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1));
        return Number.isInteger(point) && point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : match;
      });
  }

  async function publishedFeed(url, source, sourceLabel, now, hours = 24) {
    const xml = await text(url);
    if (!/<(?:feed|rss|rdf:RDF)\b/i.test(xml)) throw new Error('Unrecognized feed');
    const entries = [...xml.matchAll(/<(entry|item)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi)];
    const items = entries.flatMap(([, , entry]) => {
      const title = xmlText(entry.match(/<title(?:\s[^>]*)?>([\s\S]*?)<\/title>/i)?.[1]);
      const url = publicUrl(xmlText(entry.match(/<link>([\s\S]*?)<\/link>/i)?.[1] ??
        entry.match(/<link\b[^>]*\bhref=["']([^"']+)["']/i)?.[1]));
      const published = entry.match(/<(published|pubDate|dc:date)>([^<]+)<\/\1>/i)?.[2];
      const timestamp = Date.parse(published);
      if (!title || !url || !Number.isFinite(timestamp) || timestamp < now - hours * hour || timestamp > now) return [];
      return [{ title, url: url.href, source, sourceLabel, publishedAt: new Date(timestamp).toISOString(),
        ...(/youtube(?:-nocookie)?\.com\/(?:embed|watch)|youtu\.be\/|vimeo\.com\/\d|\.mp4\b|\.webm\b|<video\b/i.test(entry) && { mediaHint: true }),
        score: 25, primary: true, direct: true, rank: 5 }];
    });
    if (entries.length && !entries.some(([, , entry]) => /<(published|pubDate|dc:date)>/i.test(entry))) throw new Error('Missing dates');
    return { scanned: entries.length, items };
  }

  const feeds = [
    { id: 'hn-hot', label: 'Hacker News · 24 小时热门', read: (now) => hackerNews(now - 24 * hour, false) },
    { id: 'hn-new', label: 'Show HN · 近 6 小时首发', read: (now) => hackerNews(now - 6 * hour, true) },
    { id: 'github-ai', label: 'GitHub · 人工智能新仓库', read: (now) => github(now - 24 * hour, 'artificial-intelligence') },
    { id: 'github-robotics', label: 'GitHub · 机器人新仓库', read: (now) => github(now - 24 * hour, 'robotics') },
    { id: 'releases', label: 'GitHub · 关注项目的官方版本', read: releases },
    { id: 'simon', label: 'Simon Willison · 作者文章', read: (now) =>
      publishedFeed('https://simonwillison.net/atom/entries/', 'Simon Willison', '作者博客原文', now) },
  ];

  function recordSamples(items, cached, at) {
    const timestamp = Date.parse(at);
    const previous = new Map((cached?.items ?? []).filter((item) => item.counter).map((item) => [item.counter.id, item]));
    return items.map((item) => {
      if (!item.counter || !Number.isFinite(item.counter.value)) return item;
      const older = previous.get(item.counter.id);
      const history = (older?.samples ?? []).filter((sample) => {
        const age = timestamp - Date.parse(sample.at);
        return age >= 0 && age <= 6 * hour;
      });
      const last = history.at(-1);
      const current = { at, count: item.counter.value };
      if (last && timestamp - Date.parse(last.at) < 10 * 60_000) {
        if (history.length > 1) history.pop();
      }
      return { ...item, samples: [...history, current].slice(-37) };
    });
  }

  function changeFor(item) {
    const latest = item.samples?.at(-1);
    if (!latest) return null;
    const end = Date.parse(latest.at);
    const first = item.samples.find((sample) => end - Date.parse(sample.at) >= 10 * 60_000);
    if (!first || latest.count <= first.count) return null;
    return { label: item.counter.label, amount: latest.count - first.count, from: first.at, to: latest.at };
  }

  function channelFor(item, feedId) {
    if (item.channel) return item.channel;
    const headline = item.title ?? '';
    if (feedId === 'github-robotics') return 'hardware';
    if (feedId === 'releases' && /\blerobot\b/i.test(headline)) return 'hardware';
    if (companyEvent.test(headline)) return 'companies';
    if (hardwareEvent.test(headline)) return 'hardware';
    return 'ai';
  }

  async function collect(previous = [], extraFeeds = []) {
    const now = Date.now();
    return Promise.all([...feeds, ...extraFeeds].map(async ({ id, label, read }) => {
      const attemptedAt = new Date(now).toISOString();
      const cached = previous.find((batch) => batch.id === id);
      try {
        const snapshot = await read(now);
        return { id, label, attemptedAt, observedAt: attemptedAt, state: 'ok', ...snapshot,
          items: recordSamples(snapshot.items, cached, attemptedAt) };
      } catch (error) {
        return {
          id, label, attemptedAt, observedAt: cached?.observedAt, state: 'error',
          detail: /^HTTP \d{3}$/.test(error.message) ? error.message : '连接失败或超时',
          items: cached?.items ?? [],
        };
      }
    }));
  }

  function shortlist(batches, lane, now = Date.now(), view = 'all', channel) {
    const groups = new Map();
    const areas = new Map();
    if (channel) {
      for (const batch of batches) {
        for (const item of batch.items ?? []) {
          const key = canonical(item.url);
          if (!key) continue;
          const next = channelFor(item, batch.id);
          const rank = item.rank + (next === 'ai' ? 0 : 0.5);
          if (!areas.has(key) || rank > areas.get(key).rank) areas.set(key, { channel: next, rank });
        }
      }
    }
    const robotFirst = (a, b) => Number(!!b.demoHint) - Number(!!a.demoHint) || newest(a, b);
    for (const batch of batches) {
      const active = (batch.items ?? []).filter((item) => {
        const age = now - Date.parse(item.publishedAt);
        const key = canonical(item.url);
        if (!key || age < 0 || !(age <= lane * hour)) return false;
        if (channel && areas.get(key)?.channel !== channel) return false;
        if (view === 'x') return item.xLead;
        if (view === 'editorial') return item.discovery;
        if (view === 'direct') return item.direct || (item.primary && !item.xLead);
        if (view === 'change') return Boolean(changeFor(item));
        return lane === 6 ? item.primary : item.score > 1 || item.direct || item.xLead;
      });
      const selected = active.sort(batch.id === 'sources-robots' ? robotFirst : lane === 6 ? newest : strongest).slice(0, 10);
      for (const item of selected) {
        const key = canonical(item.url);
        const matches = groups.get(key) ?? [];
        matches.push(item);
        groups.set(key, matches);
      }
    }
    const cards = Array.from(groups, ([key, matches]) => {
      matches.sort((a, b) => b.rank - a.rank);
      const best = matches[0];
      return {
        ...best, key, score: Math.max(...matches.map((item) => item.score)),
        discussion: matches.find((item) => item.discussion && item.discussion !== best.url)?.discussion,
      };
    });
    const sorted = cards.sort(lane === 6 ? newest : strongest);
    if (view !== 'all') return sorted.slice(0, 18);
    const priority = channel === 'hardware' ? sorted.filter(item => item.robotLead).sort(robotFirst).slice(0, 3) : [];
    if (lane === 24) priority.push(...sorted.filter(item => !priority.includes(item) && (item.direct || item.xLead)).slice(0, 6));
    const chosen = new Set(priority.map((item) => item.key));
    return [...priority, ...sorted.filter((item) => !chosen.has(item.key))].slice(0, 18);
  }

  globalThis.radarCollector = { collect, shortlist, canonical, publicUrl, firstHandHost, json, text, xmlText,
    publishedFeed, changeFor, publicIds: feeds.map(({ id }) => id) };
})();
