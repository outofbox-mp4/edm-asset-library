// Public preview metadata only. No private source paths or editable projects.
window.AD_PREVIEWS = {
  case: {
    title: 'Google AIO Scraper 产品演示',
    description: '用真实操作录屏讲清一个完整任务：输入需求、选择工具、填写参数、运行，再从 Excel 中查看答案、引用和品牌提及。',
    video: 'media/google-aio-demo.mp4', poster: 'media/google-aio-cover.png', duration: '93 秒'
  },
  components: [
    {id:'purpose-opening',title:'用途开场',category:'开场',duration:'3.4 秒',description:'先提出一个问题，让观众知道这条视频能解决什么。',replace:'问题、核心卖点、品牌标志'},
    {id:'input-to-answer',title:'输入与对话交接',category:'操作',duration:'11.1 秒',description:'输入需求后，同一个问题进入对话，接上回答。',replace:'任务需求、回答、界面'},
    {id:'recommendation-focus',title:'推荐卡提取与放大',category:'转场',duration:'3.5 秒',description:'从页面中提取推荐卡，把注意力带到具体工具。',replace:'推荐卡内容、产品图片'},
    {id:'form-configuration',title:'从零配置表单',category:'操作',duration:'13.1 秒',description:'逐步填写参数，用局部取景引导观众看清操作。',replace:'字段名称、填写内容、产品界面'},
    {id:'run-to-results',title:'运行到结果',category:'运行',duration:'11.3 秒',description:'抽出运行状态行，接上完成状态，再回到结果。',replace:'任务名称、状态、结果页面'},
    {id:'excel-data-extraction',title:'Excel 浏览与数据抽卡',category:'结果',duration:'24.8 秒',description:'先看数据来源，再从对应单元格放大答案和引用。',replace:'表格、答案、引用、指标'},
    {id:'presenter-takeover',title:'暂停与人物接管',category:'讲解',duration:'6 秒',description:'暂停演示画面，切入人物解释，讲完回到原暂停点。',replace:'暂停画面、人物素材、讲解字幕'},
    {id:'youtube-outro',title:'总结与订阅片尾',category:'结尾',duration:'10.2 秒',description:'总结本期价值，为下一条内容与订阅留下位置。',replace:'总结文案、品牌标志、下一期主题'}
  ]
};

// Second scenario: author-reported elapsed time; no performance or speed guarantee.
window.AD_PREVIEWS.cases = [
  {...window.AD_PREVIEWS.case, id:'google-aio', learnings:[
    '真实录屏保留操作事实，镜头与动效帮助观众找到重点。',
    '将输入、配置、运行和结果沉淀为可复用表达。'
  ], note:'当前人物为静态示意，旁白和配乐尚未加入。运行等待经过压缩，不能用片长衡量产品运行速度。'},
  {id:'google-maps',title:'Google Maps：母版复用案例',
   description:'沿用 Google AIO 母版和口令，把销售找本地商家线索的需求、配置、运行与 Excel 结果做成新场景视频。',
   video:'media/google-maps-demo.mp4',poster:'media/google-maps-cover.png',duration:'103 秒',
   learnings:['据作者本次实测，全程不到 30 分钟；不包含首条母版探索成本。',
     '保留品牌风格、连续转场、运行抽条和人物暂停接管，适配两轮对话、表单与真实结果。',
     '表格选区、横向浏览与数据抽卡同步调整，证明第二个实际场景可以复用。'],
   note:'单次制作记录，不承诺所有场景同样快，也不代表转化效果提升。静音、静态人物示意，运行等待已压缩；非空联系方式不等于已验证线索。'}
];
