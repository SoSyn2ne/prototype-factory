const seoul = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' });

// The index is committed. Preserve publication times across fresh checkouts and Vercel builds.
export function trackUpdates(items, previous, now) {
  const byId = new Map(previous.map(item => [item.id, item]));
  const day = seoul.format(new Date(now));
  return items.map(item => {
    const prior = byId.get(item.id);
    if (!prior) {
      // A clean import has no comparison point. Do not mark the entire catalog as new.
      const created = /^\d{4}-\d{2}-\d{2}$/.test(item.createdAt)
        ? item.createdAt + 'T00:00:00+09:00' : item.createdAt;
      const updatedAt = previous.length || !Number.isFinite(Date.parse(created))
        ? now : new Date(created).toISOString();
      return { ...item, updatedAt, updateKind: 'idea' };
    }

    const demo = item.demoUrl && !prior.demoUrl;
    const video = item.introVideo && !prior.introVideo;
    if (!demo && !video) {
      return { ...item, updatedAt: prior.updatedAt, updateKind: prior.updateKind };
    }

    // Group successive stages of the same Korean day under one card.
    const earlier = prior.updatedAt && seoul.format(new Date(prior.updatedAt)) === day
      ? prior.updateKind : undefined;
    let updateKind = video ? 'video' : 'demo';
    if (earlier === 'idea') updateKind = 'idea';
    else if (earlier === 'demo-video' || ((demo || earlier === 'demo') && (video || earlier === 'video'))) updateKind = 'demo-video';
    return { ...item, updatedAt: now, updateKind };
  });
}
