(() => {
  const esc = v => String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const data = window.AD_PREVIEWS;
  const player = (src,poster,label) => `<video controls playsinline preload="none" poster="${esc(poster)}" aria-label="${esc(label)}"><source src="${esc(src)}" type="video/mp4">浏览器不支持播放视频，请使用近期版本的 Chrome、Edge 或 Safari。</video>`;
  function wirePlayers(root) {
    root.querySelectorAll('video').forEach(video=>{
      video.addEventListener('play',()=>document.querySelectorAll('video').forEach(other=>{if(other!==video)other.pause();}));
      video.addEventListener('error',()=>{
        const note=document.createElement('p');note.className='media-error';note.setAttribute('role','status');note.textContent='视频暂时无法加载，请刷新重试。';
        if(!video.parentElement.querySelector('.media-error'))video.insertAdjacentElement('afterend',note);
      });
    });
  }
  function render(root,id,caseId) {
    const componentMode=id==='video-components';
    root.innerHTML=`<a class="detail-back" href="#tools">返回工具连接</a><div class="detail-header"><span class="meta-label">工具连接 / 视频素材</span><h1>OpenDesign 视频素材工具</h1><p>让 Agent 将真实产品录屏制作成场景视频，并保留可复用片段。</p></div><section aria-labelledby="practice-title"><h2 id="practice-title" class="practice-title">实践案例</h2><p class="practice-intro">从 AIO 首条母版到 Google Maps 第二场景，查看完整视频与可复用片段。</p><nav class="practice-tabs" aria-label="实践案例内容"><a href="#tools?id=opendesign&view=case" ${!componentMode?'aria-current="page"':''}>案例视频</a><a href="#tools?id=opendesign&view=components" ${componentMode?'aria-current="page"':''}>组件预览</a></nav><div class="media-content"></div></section>`;
    const content=root.querySelector('.media-content');
    if(!componentMode) {
      const cases=data.cases || [{...data.case,id:'google-aio'}];
      const c=cases.find(item=>item.id===caseId)||cases[0];
      content.innerHTML=`<nav class="practice-tabs" aria-label="选择实践案例">${cases.map(item=>`<a href="#tools?id=opendesign&view=case&case=${esc(item.id)}" ${c.id===item.id?'aria-current="page"':''}>${esc(item.title)}</a>`).join('')}</nav><article class="case-preview"><div class="media-stage">${player(c.video,c.poster,c.title)}</div><div class="media-tags"><span>${esc(c.duration)}</span><span>英文字幕</span><span>静音样片</span></div><h2>${esc(c.title)}</h2><p class="media-description">${esc(c.description)}</p><div class="case-learnings"><h3>这条案例沉淀了什么</h3><ul>${c.learnings.map(text=>`<li>${esc(text)}</li>`).join('')}</ul></div><p class="media-note">${esc(c.note)}</p><a class="media-link" href="#tools?id=opendesign&view=components">查看从 AIO 原片提取的 8 个通用组件</a></article>`;
      wirePlayers(content);return;
    }
    const categories=['全部',...new Set(data.components.map(c=>c.category))];
    content.innerHTML=`<input class="detail-search media-search" type="search" aria-label="搜索视频组件" placeholder="搜索组件：表单、运行、结果…"><div class="media-filters" role="group" aria-label="按场景筛选">${categories.map((c,i)=>`<button type="button" data-category="${esc(c)}" aria-pressed="${i===0}">${esc(c)}</button>`).join('')}</div><p class="media-count" aria-live="polite"></p><div class="media-grid">${data.components.map(c=>`<article class="media-card" data-component="${c.id}"><div class="media-stage">${player(`media/components/${c.id}.mp4`,`media/components/${c.id}.jpg`,c.title)}</div><div class="media-card-body"><div class="media-tags"><span>${esc(c.category)}</span><span>${c.duration}</span></div><h2>${esc(c.title)}</h2><p>${esc(c.description)}</p><p class="media-replace">可替换：${esc(c.replace)}</p></div></article>`).join('')}</div><p class="media-empty" hidden>没有匹配的组件，试试其他关键词或分类。</p><p class="media-note">所有片段均为效果预览：横版、静音，人物为静态示意。完整工程与组件源码保留在内部。</p>`;
    let category='全部';
    const search=content.querySelector('.media-search');
    function filter() {
      const q=search.value.trim().toLocaleLowerCase();let count=0;
      data.components.forEach(c=>{
        const card=content.querySelector(`[data-component="${c.id}"]`);
        const show=(category==='全部'||c.category===category)&&`${c.title} ${c.category} ${c.description} ${c.replace}`.toLocaleLowerCase().includes(q);
        card.hidden=!show;if(show)count++;else card.querySelector('video').pause();
      });
      content.querySelector('.media-count').textContent=`显示 ${count} / ${data.components.length} 个组件`;
      content.querySelector('.media-empty').hidden=count!==0;
    }
    search.addEventListener('input',filter);
    content.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;content.querySelectorAll('[data-category]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filter();}));
    filter();wirePlayers(content);
  }
  window.ADPreview={render};
})();
