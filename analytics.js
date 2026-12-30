// GA4計測(共有スニペット)。ローカル開発サーバーからのアクセスは除外し、本番GA4へのダミーpageview記録を防ぐ。
// GA4プロパティ「診断ツール群」(549448334)に新規ウェブストリーム「Tiny Wonders」を作成済み(2026-09-05)。
(function () {
  const GA_MEASUREMENT_ID = 'G-EXYBLFK9WX';
  const isLocalDev = ['localhost', '127.0.0.1', ''].includes(location.hostname);
  // ?no_ga=1 を付けて開いた端末は、以後このサイトの計測を送らない(自分の確認作業をGA4から除くため)。
  try {
    if (new URLSearchParams(location.search).get('no_ga') === '1') localStorage.setItem('no_ga', '1');
    if (localStorage.getItem('no_ga') === '1') return;
  } catch (e) {}
  if (!GA_MEASUREMENT_ID || isLocalDev) return;
  const gaScript = document.createElement('script');
  gaScript.async = true;
  gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(gaScript);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // location.hrefでUTMパラメータ(?utm_source=...等)を保持する。Tiny Wondersに内部クエリ文字列ルーティングはないため安全。
  window.gtag('config', GA_MEASUREMENT_ID, { page_location: location.href });

  // 送客リンク(外部ドメインへのクリック)を計測。フッターCTA・Desk Animalsファミリーカード・
  // 記事シェアボタン等、サイト全体のoutboundリンクをここ1箇所で一括カバーする。
  document.addEventListener('click', function (e) {
    const a = e.target.closest('a[href]');
    if (!a) return;
    let url;
    try { url = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
    if (url.hostname === location.hostname) return;
    const linkText = (a.textContent || '').trim().slice(0, 100);
    const isShare = /twitter\.com\/intent|line\.me\/lineit\/share/.test(url.href);
    const isAmazon = /(^|\.)amazon\.co\.jp$/.test(url.hostname);
    if (isShare) {
      window.gtag('event', 'share', {
        method: url.hostname.includes('line.me') ? 'line' : 'x',
        content_type: 'article',
        item_id: location.pathname
      });
    } else if (isAmazon) {
      // アフィリエイトリンクのクリックをoutbound_clickとは別のイベント名で計測する。
      // 全記事のAmazonリンクがtag=tinywonders-22で共通のため、Amazon側のレポートでは
      // どの記事が送客したか区別できない。GA4側でlink_text(検索キーワード)・
      // ページパスをパラメータに含めることで記事単位の効果測定を可能にする。
      window.gtag('event', 'amazon_click', {
        link_url: url.href,
        link_text: linkText,
        page_path: location.pathname
      });
    } else {
      window.gtag('event', 'outbound_click', {
        link_url: url.href,
        link_domain: url.hostname,
        link_text: linkText
      });
    }
  }, true);

  // Amazonリンクが画面に半分以上、1秒続けて見えたら、リンクごとに1ページ1回だけ数える。
  // クリックが少ない時に「見えていない」のか「見えたが押されない」のかを分けるため。
  if ('IntersectionObserver' in window) {
    const timers = new Map();
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        const a = en.target;
        clearTimeout(timers.get(a));
        if (!en.isIntersecting) return;
        timers.set(a, setTimeout(function () {
          if (document.visibilityState !== 'visible') return;
          io.unobserve(a);
          window.gtag('event', 'amazon_view', {
            link_url: a.href,
            link_text: (a.textContent || '').trim().slice(0, 100),
            page_path: location.pathname
          });
        }, 1000));
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('a[href*="//www.amazon.co.jp/"]').forEach(function (a) { io.observe(a); });
  }

  // 換算ツール・診断ツールのページから呼び出す共通ヘルパー(tool_start/tool_complete)。
  window.TWTrack = function (eventName, params) {
    if (typeof window.gtag === 'function') window.gtag('event', eventName, params || {});
  };
})();
