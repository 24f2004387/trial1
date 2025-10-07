(async () => {
  const urlParam = new URL(location.href).searchParams.get('url');
  let md, sourceLabel;
  try {
    if (urlParam) { md = await (await fetch(urlParam)).text(); sourceLabel = urlParam; }
    else { md = await (await fetch('input.md')).text(); sourceLabel = 'attachment'; }
  } catch { md = '# Hello\n\n`code` sample.'; sourceLabel = 'fallback'; }

  const render = () => {
    document.querySelector('#markdown-output').innerHTML = marked.parse(md);
    document.querySelectorAll('pre code').forEach(window.hljs.highlightElement);
    document.querySelector('#markdown-source').textContent = md;
    document.querySelector('#markdown-source-label').textContent = sourceLabel;
    const words = (md.match(/\b\w+\b/g) || []).length;
    document.querySelector('#markdown-word-count').textContent = new Intl.NumberFormat().format(words);
  };

  document.querySelector('#tab-html').onclick = () => {
    document.querySelector('#markdown-output').style.display = '';
    document.querySelector('#markdown-source').style.display = 'none';
    render();
  };
  document.querySelector('#tab-md').onclick = () => {
    document.querySelector('#markdown-output').style.display = 'none';
    document.querySelector('#markdown-source').style.display = '';
    render();
  };
  render();
})();