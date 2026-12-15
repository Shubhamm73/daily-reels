// measuring aid for the scroll check: ?perf=noart,nocv,... switches single parts off so a slow scroll can be traced to its cause (readers never see this)
const PERF=new Set((new URLSearchParams(location.search).get('perf')||'').split(',').filter(Boolean));PERF.forEach(f=>document.documentElement.classList.add('pf-'+f));
