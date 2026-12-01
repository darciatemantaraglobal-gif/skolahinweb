/* Skolahin — terjemahan Mandarin (简体中文)
   Teks bahasa Inggris tetap di index.html. Di sini hanya versi Mandarin-nya,
   dipasangkan lewat CSS selector. `h` = innerHTML, `a` = nama atribut (alt, aria-label, dll).
   Elemen dengan data-idr di dalamnya sengaja dikosongkan: angkanya diisi ulang oleh main.js. */

const I18N_ZH = {
  title: 'Skolahin · Rp 40亿 种子前轮融资',
  description: 'Skolahin 将家长择校与学校官网、招生系统整合到同一个平台，服务印尼私立学校。种子前轮融资 Rp 40亿。',
  entries: [
    // ---------- nav ----------
    { s: '.logo', a: 'aria-label', h: 'Skolahin，返回顶部' },
    { s: '.nav__links a[href="#market"]', h: '市场' },
    { s: '.nav__links a[href="#product"]', h: '产品' },
    { s: '.nav__links a[href="#funding"]', h: '融资' },
    { s: '.nav__links a[href="#terms"]', h: '计划书' },
    { s: '.nav .pill--dark', h: '预约会面' },

    // ---------- hero ----------
    { s: '#hero-title', h: '找学校，<br>像订酒店一样简单' },
    { s: '.hero__sub', h: '面向家长的学校目录，面向学校的官网与招生系统。<br>Skolahin 将两者整合在同一个平台。' },
    { s: '.bento .card__title', h: '所有学校，<br>尽在一处' },
    { s: '.stack', a: 'aria-label', h: '学校搜索结果示例' },
    { s: '.slot:not(.slot--3) .slot__badge', h: '招生中' },
    { s: '.slot--3 .slot__badge', h: '第二批' },
    { s: '.marquee__row:nth-child(1)', h: '<span>入学费</span><span>月学费</span><span>认证等级</span><span>招生日期</span><span>入学费</span><span>月学费</span><span>认证等级</span><span>招生日期</span>' },
    { s: '.marquee__row:nth-child(2)', h: '<span>课程体系</span><span>古兰经背诵</span><span>寄宿制</span><span>离家距离</span><span>课程体系</span><span>古兰经背诵</span><span>寄宿制</span><span>离家距离</span>' },
    { s: '.marquee__row:nth-child(3)', h: '<span>校园设施</span><span>课外活动</span><span>特色项目</span><span>剩余名额</span><span>校园设施</span><span>课外活动</span><span>特色项目</span><span>剩余名额</span>' },
    { s: '.card__big', h: '费用透明' },
    { s: '.bento .card--mint > .visually-hidden', h: '家长可以比较入学费、月学费、认证等级、招生日期、课程、特色项目、设施和距离。' },
    { s: '.card--photo > img', a: 'alt', h: '印尼一所初中的教室里，老师正在屏幕上讲解世界地图' },
    { s: '.cal__text', h: '<span class="nw">报名信息</span><span class="nw">直接进入</span><span class="nw">学校后台</span>' },

    // ---------- key numbers ----------
    { s: '.keys', a: 'aria-label', h: '本轮融资概览' },
    { s: '.keys dl > div:nth-child(1) dt', h: '本轮' },
    { s: '.keys dl > div:nth-child(1) dd', h: '<span class="nw">种子前轮</span> <span class="nw" data-idr="4000000000"></span>' },
    { s: '.keys dl > div:nth-child(2) dt', h: '资金周期' },
    { s: '.keys dl > div:nth-child(2) dd', h: '12–15 个月' },
    { s: '.keys dl > div:nth-child(3) dt', h: '市场' },
    { s: '.keys dl > div:nth-child(3) dd', h: '<span class="nw">377,292 所</span><span class="nw">私立学校</span>' },
    { s: '.keys dl > div:nth-child(4) dt', h: '现状' },
    { s: '.keys dl > div:nth-child(4) dd', h: '<span class="nw">已收录</span> <span class="nw">70 所学校</span>' },

    // ---------- problem ----------
    { s: '#problem-title', h: '家长仍在靠宣传单选学校' },
    { s: '.problem > .sec-sub', h: '一项动辄数千万印尼盾的决定，却没有任何比较依据；学校也缺少触达家长的工具。' },
    { s: '.problem__grid > article:nth-child(1) .tag', h: '对家长' },
    { s: '.problem__grid > article:nth-child(1) .card__lead', h: '入学费、学费和招生日期分散在宣传单、Instagram 和 WhatsApp 群里。' },
    { s: '.problem__grid .chips', h: '<li>纸质宣传单</li><li>Instagram</li><li>WhatsApp 群</li><li>学校官网</li>' },
    { s: '.problem__grid .chips', a: 'aria-label', h: '信息分散的渠道' },
    { s: '.problem__grid > article:nth-child(2) .tag', h: '对学校' },
    { s: '.problem__grid > article:nth-child(2) .card__lead', h: '官网由外包商搭建后便无人维护，招生靠电子表格管理。' },
    { s: '.problem__grid > article:nth-child(2) p:not(.card__lead)', h: '认证文件靠手工归档。多数小型私立学校没有 IT 人员，现有官网也带不来新的家长。' },
    { s: '.problem__grid .card--img img', a: 'alt', h: '两名戴礼拜帽的学生背对镜头坐在书架前，在占碑一所伊斯兰寄宿学校上课' },
    { s: '.problem__grid figcaption', h: '占碑一所伊斯兰寄宿学校（pesantren）的学习课。摄影：Muhamad Izzul Fiqih，CC BY-SA 4.0' },

    // ---------- market size ----------
    { s: '#market-title', h: '市场规模' },
    { s: '.market > .sec-sub', h: '根据印尼初中等教育部 Dapodik 数据（截至 2026 年 10 月 30 日），印尼从学前教育到高中共有 555,684 所学校。Skolahin 对这一总量逐层筛选，聚焦拥有自主预算、并迫切需要数字化的学校。' },
    { s: '.market > h3.m-sub:nth-of-type(1)', h: '从全国到切入市场：TAM、SAM、SOM' },
    { s: '.market .funnel', a: 'aria-label', h: '从全国总量到三年执行目标的市场层级' },
    { s: '.frow[data-key="all"] .frow__l', h: '<span class="frow__tag">全国</span> 全部学校' },
    { s: '.frow[data-key="all"] .frow__d', h: '公立与私立，从学前教育到普通高中及职业高中。' },
    { s: '.frow[data-key="tam"] .frow__l', h: '<span class="frow__tag">TAM</span> 私立学校' },
    { s: '.frow[data-key="tam"] .frow__d', h: '印尼全部私立学校。公立学校不计入：它们受政府预算和采购流程约束。' },
    { s: '.frow[data-key="tam"] .frow__pct', h: '占全部学校的 67.9%' },
    { s: '.frow[data-key="sam"] .frow__l', h: '<span class="frow__tag">SAM</span> 成熟的私立学校 <em class="est">（估算）</em>' },
    { s: '.frow[data-key="sam"] .frow__d', h: '拥有自主运营预算、并有持续招生需求的中小学，以及发展成熟的幼儿园；不含没有年度 IT 预算的微型游戏班。' },
    { s: '.frow[data-key="sam"] .frow__pct', h: '约占 TAM 的 38–42%' },
    { s: '.frow[data-key="som"] .frow__l', h: '<span class="frow__tag">SOM 第一阶段</span> 切入市场' },
    { s: '.frow[data-key="som"] .frow__d', h: '大雅加达地区的伊斯兰私立学校：幼儿园、小学、初中、高中、伊斯兰学校（madrasah）及寄宿学校（pesantren）。' },
    { s: '.frow[data-key="som"] .frow__pct', h: '占大雅加达 35,818 所私立学校的 52.1%' },
    { s: '.frow[data-key="target"] .frow__l', h: '<span class="frow__tag">三年目标</span> 活跃付费学校' },
    { s: '.frow[data-key="target"] .frow__d', h: '分阶段推进：第一年 120 所，第二年 600 所，第三年 1,800 所。' },
    { s: '.frow[data-key="target"] .frow__pct', h: '约占切入市场的 9.6% · 约占 SAM 的 1.1–1.2%' },
    { s: '.funnel__note', h: '条形宽度采用对数刻度，确保每一层都清晰可见。SAM 条形取估算区间的中值。' },

    { s: '.market > h3.m-sub:nth-of-type(2)', h: '谁来买单：三类客户' },
    { s: '.segments > article:nth-child(1) .seg__tag', h: '核心客群 · 最佳切入点' },
    { s: '.segments > article:nth-child(1) .seg__title', h: '中型私立学校与伊斯兰综合学校' },
    { s: '.segments > article:nth-child(1) .seg__eg', h: 'SDIT、SMPIT、SMAIT 及寄宿学校' },
    { s: '.segments > article:nth-child(1) .seg__list', h: '<div><dt>画像</dt><dd>约 150–800 名学生，由活跃的基金会运营，自主收取入学费和学费，每个学年都在激烈争夺新生。</dd></div><div><dt>需求</dt><dd>使用 .sch.id 自有域名打造可信的线上形象，轻松更新招生和收费信息，无需聘请全职 IT 人员也能管理报名者。</dd></div><div><dt>套餐</dt><dd>Pro（每年 <span class="nw">Rp 350–400万</span>）与 Smart School AI 套件（每年 <span class="nw">Rp 600–750万</span>）</dd></div>' },
    { s: '.segments > article:nth-child(2) .seg__tag', h: '次要客群' },
    { s: '.segments > article:nth-child(2) .seg__title', h: '多学段教育基金会' },
    { s: '.segments > article:nth-child(2) .seg__eg', h: '一个基金会，2–5 所学校' },
    { s: '.segments > article:nth-child(2) .seg__list', h: '<div><dt>画像</dt><dd>一个基金会旗下有 2 至 5 个学校单位（幼儿园至高中），位于同一校区或分布在多个城市。</dd></div><div><dt>需求</dt><dd>各单位品牌形象统一，并通过一个集中后台，让基金会管理层查看所有单位的咨询和报名情况。</dd></div><div><dt>套餐</dt><dd>多校区打包（预计每个基金会每年 <span class="nw">Rp 1,000–2,500万</span>）</dd></div>' },
    { s: '.segments > article:nth-child(3) .seg__tag', h: '供给端获客 · 入口' },
    { s: '.segments > article:nth-child(3) .seg__title', h: '学前机构与小型私立学校' },
    { s: '.segments > article:nth-child(3) .seg__eg', h: '学生少于 150 名' },
    { s: '.segments > article:nth-child(3) .seg__list', h: '<div><dt>画像</dt><dd>营销预算有限，没有自己的官网，只依赖纸质宣传单、Instagram 或 WhatsApp。</dd></div><div><dt>战略作用</dt><dd>通过免费套餐（目录收录 + skolahin.id 迷你站）获取，在每个区建立密集的家长搜索结果，再逐步转化为付费套餐。</dd></div>' },

    { s: '.market > h3.m-sub:nth-of-type(3)', h: '市场价值测算（自下而上）' },
    { s: '.m-lead', h: '保守测算：Pro 与 Smart School AI 两种套餐的综合 ARPU 按每年 <span class="nw">Rp 450万</span> 计算，不含线上招生交易带来的额外收入。' },
    { s: '.sim__hint', h: '左右滑动表格，查看潜在 ARR →' },
    { s: '.sim__scroll', a: 'aria-label', h: '市场价值测算表，可横向滚动' },
    { s: '.sim__table caption', h: '市场渗透情景与潜在年度经常性收入' },
    { s: '.sim__table thead tr', h: '<th scope="col">渗透情景</th><th scope="col">学校基数</th><th scope="col">采用率</th><th scope="col">付费学校</th><th scope="col">潜在 ARR / 年</th>' },
    { s: '.sim__table tbody tr:nth-child(1) th', h: '切入市场 <span class="sim__badge">重点</span><small>大雅加达伊斯兰私立学校</small>' },
    { s: '.sim__table tbody tr:nth-child(1) .sim__arr', h: 'Rp 84.0亿' },
    { s: '.sim__table tbody tr:nth-child(2) th', h: '大雅加达全部私立学校' },
    { s: '.sim__table tbody tr:nth-child(2) .sim__arr', h: 'Rp 161.2亿' },
    { s: '.sim__table tbody tr:nth-child(3) th', h: '全国 · 保守情景 <span class="sim__badge">保守</span><small>基于 SAM</small>' },
    { s: '.sim__table tbody tr:nth-child(3) td:nth-of-type(1)', h: '≈150,000 <em class="est">（估算）</em>' },
    { s: '.sim__table tbody tr:nth-child(3) .sim__arr', h: 'Rp 337.5亿' },
    { s: '.sim__table tbody tr:nth-child(4) th', h: '全国 · 适中情景<small>基于 Dapodik TAM</small>' },
    { s: '.sim__table tbody tr:nth-child(4) .sim__arr', h: 'Rp 848.9亿' },

    { s: '.market > h3.m-sub:nth-of-type(4)', h: '市场顺风' },
    { s: '.tailwinds > article:nth-child(1) h4', h: '年轻家长先上网查' },
    { s: '.tailwinds > article:nth-child(1) p', h: '数字原生的千禧一代和 Z 世代家长在实地考察之前，会先在网上比较费用、课程和学校评价。' },
    { s: '.tailwinds > article:nth-child(2) h4', h: '城市私立学校竞争激烈' },
    { s: '.tailwinds > article:nth-child(2) p', h: '综合学校和特色课程（古兰经背诵、双语、自然学校）不断涌现，专业且信息完整的官网已成为赢得家长信任的基本门槛。' },
    { s: '.tailwinds > article:nth-child(3) h4', h: '学校数字化基础设施落后' },
    { s: '.tailwinds > article:nth-child(3) p', h: '多数成熟私立学校仍依赖难以更新的传统建站外包商，这为整合官网、内容和招生的垂直 CMS + AI 平台留出了巨大空间。' },
    { s: '.market > .source', h: '来源：印尼初中等教育部 Dapodik，截至 2026 年 10 月 30 日。SAM 为 Skolahin 的估算。' },

    // ---------- students ----------
    { s: '#students-title', h: '<span data-students-total></span> 名中小学生（1–12 年级）' },
    { s: '.students > .sec-sub', h: '每个学年都有数百万个家庭为孩子选择新学校。在职业高中，私立学校的学生人数已经超过公立学校。' },
    { s: '.key--negeri', h: '公立' },
    { s: '.key--swasta', h: '私立' },
    { s: '#student-source', h: '初步数据来源：GoodStats 整理的印尼教育部数据，涵盖小学至职业高中。普通高中尚未区分公立与私立。' },

    // ---------- calculator ----------
    { s: '#calc-title', h: '会有多少学校付费？' },
    { s: 'label[for="pen"]', h: '私立学校渗透率 <output id="pen-out" for="pen">5%</output>' },
    { s: 'label[for="arpu"]', h: '平均年订阅费 <output id="arpu-out" for="arpu"></output>' },
    { s: '.calc__label', h: '年度经常性收入（ARR）' },
    { s: '.calc__how', h: '<span id="calc-schools"></span> 所学校 × 每年 <span id="calc-arpu"></span>，不含招生交易手续费。若所有私立学校都订阅：每年 <strong id="calc-tam"></strong>。' },

    // ---------- product: search ----------
    { s: '#product-title', h: '学校界的 Agoda' },
    { s: '.product > .sec-sub', h: '家长输入需求，Skolahin 就能找到附近的学校，并把费用、认证等级和招生日期放在一起对比。' },
    { s: 'label[for="q"]', h: '搜索学校' },
    { s: '.search__note', h: '演示用示例数据。' },

    // ---------- product: dashboard ----------
    { s: '#dash-title', h: '学校专属的 WordPress' },
    { s: '.dash > .sec-sub', h: '学校只需录入一次数据，官网、目录页面和报名表就会自动同步更新。' },
    { s: '.console', a: 'aria-label', h: '学校后台示例：将宣传册转换为官网数据' },
    { s: '.console__status', h: '草稿 · 待审核' },
    { s: '.msg--me', h: '<span class="file">admissions-brochure-2027.pdf</span>请根据这份宣传册填写我们的招生信息。' },
    { s: '.msg--ai', h: '我找到了 2 个招生批次、4 项收费和 3 个特色项目。发布前请检查我标记的字段。' },
    { s: '.console__table caption', h: '宣传册提取结果' },
    { s: '.console__table thead tr', h: '<th scope="col">字段</th><th scope="col">数值</th><th scope="col">状态</th>' },
    { s: '.console__table tbody', h: '<tr><td>入学费</td><td class="num">Rp 12,500,000</td><td><span class="ok">匹配</span></td></tr><tr><td>月学费</td><td class="num">Rp 850,000</td><td><span class="ok">匹配</span></td></tr><tr class="is-flag"><td>第一批</td><td class="num">2026年11月1日–12月31日</td><td><span class="flag">待核对</span></td></tr><tr><td>第二批</td><td class="num">2027年1月1日–2月28日</td><td><span class="ok">匹配</span></td></tr>' },
    { s: '.console__foot span', h: '已同步至官网、目录和报名表' },
    { s: '.console__foot button', h: '发布' },
    { s: '.dash__features > article:nth-child(1) h3', h: 'AI 助手' },
    { s: '.dash__features > article:nth-child(1) p', h: '管理员上传招生宣传册，AI 自动填写学校简介、收费和日期，审核后即可发布。' },
    { s: '.dash__features > article:nth-child(2) h3', h: '自有域名' },
    { s: '.dash__features > article:nth-child(2) p', h: 'schoolname.sch.id，配备 SSL 和托管服务，手机端排版清晰。' },
    { s: '.dash__features > article:nth-child(3) h3', h: '招生引擎' },
    { s: '.dash__features > article:nth-child(3) p', h: '多批次线上招生，并通过持牌支付网关合作伙伴收款。' },

    // ---------- pricing ----------
    { s: '#pricing-title', h: '免费起步，按需升级' },
    { s: '.tiers > .sec-sub', h: '传统建站公司前期收费 <span class="nw">Rp 500–1,500万</span>，还不含主机托管和独立的招生系统。' },
    { s: '.tiers__grid > article:nth-child(1) h3', h: '免费版' },
    { s: '.tiers__grid > article:nth-child(1) p:last-child', h: '目录简介、地图定位、默认子域名、意向表单。' },
    { s: '.tiers__grid > article:nth-child(2) .tier__price span', h: '/年' },
    { s: '.tiers__grid > article:nth-child(2) p:last-child', h: '自有域名、模板与区块编辑器、内容中心、咨询数据分析。' },
    { s: '.tiers__grid > article:nth-child(3) .tier__price span', h: '/年' },
    { s: '.tiers__grid > article:nth-child(3) p:last-child', h: '包含 Pro 全部功能，另加 AI 助手和带筛选与支付功能的招生引擎。' },
    { s: '.tiers__grid > article:nth-child(4) h3', h: '增值服务' },
    { s: '.tiers__grid > article:nth-child(4) .tier__price', h: '按交易收费' },
    { s: '.tiers__grid > article:nth-child(4) p:last-child', h: '按每位线上报名者收费、认证档案、校友门户。' },
    { s: '.tiers > .source', h: '4 人地推团队（每月约 <span class="nw">Rp 3,600万</span>）只需每月新增 7–9 所付费学校即可覆盖成本。' },

    // ---------- roadmap ----------
    { s: '#roadmap-title', h: '十五个月，三次发布' },
    { s: '.stage--0 .stage__when', h: '现在' },
    { s: '.stage--0 p', h: '<strong>融资前。</strong>上线公开目录，收录 500 所学校，3–5 所付费试点学校。' },
    { s: '.stage--1 .stage__when', h: '第 1–4 个月' },
    { s: '.stage--1 p', h: '<strong>官网与 AI。</strong>模板引擎、自有域名、AI 助手、定价验证。' },
    { s: '.stage--2 .stage__when', h: '第 5–9 个月' },
    { s: '.stage--2 p', h: '<strong>招生引擎。</strong>与支付网关合作伙伴在 5–10 所学校试点。' },
    { s: '.stage--3 .stage__when', h: '第 10–15 个月' },
    { s: '.stage--3 p', h: '<strong>管理与规模化。</strong>认证档案、校友门户、为种子轮做好准备。' },

    // ---------- projections ----------
    { s: '#projection-title', h: '从 70 所到 1,800 所学校' },
    { s: '.numbers > .sec-sub', h: '产品基础用一年时间搭建完成，未稀释股权，每月成本约 <span class="nw">Rp 1,000万</span>。以下预测为示意性情景。' },
    { s: '.arr-card__label', h: '预测 ARR' },
    { s: '.arr-col:nth-child(1) .arr-col__l', h: '第 12 个月' },
    { s: '.arr-col:nth-child(2) .arr-col__l', h: '第 24 个月' },
    { s: '.arr-col:nth-child(3) .arr-col__l', h: '第 36 个月' },
    { s: '.table-card caption', h: '当前状态与三年预测' },
    { s: '.table-card thead tr', h: '<th scope="col">指标</th><th scope="col">2026年11月</th><th scope="col">第12月</th><th scope="col">第24月</th><th scope="col">第36月</th>' },
    { s: '.table-card tbody tr:nth-child(1) th', h: '已收录学校' },
    { s: '.table-card tbody tr:nth-child(2) th', h: '自主管理' },
    { s: '.table-card tbody tr:nth-child(3) th', h: '付费学校' },
    { s: '.table-card tbody tr:nth-child(4) th', h: '年 ARPU' },
    { s: '.table-card tbody tr:nth-child(6) th', h: '月访问量' },
    { s: '.numbers > .source', h: '种子轮触发条件：至少 150 所活跃付费学校，且 CAC 回收期不超过 12 个月。' },

    // ---------- the ask ----------
    { s: '#ask-title', h: '本轮融资 <span data-idr="4000000000"></span>' },
    { s: '.ask__sub', h: '种子前轮融资，支撑 12–15 个月的资金周期：在大雅加达覆盖 1,500 所学校，获得首批 120 所付费学校，并在雅加达组建全职的 Web 与 AI 团队。估值和股权比例可以面谈。' },

    // ---------- investment terms ----------
    { s: '#terms-title', h: '投资条款' },
    { s: '.terms > .sec-sub', h: '种子前轮概要。标黄的事项将在面谈时讨论。' },
    { s: '.terms__list', h: '<div><dt>轮次</dt><dd>种子前轮（Pre-seed）</dd></div><div><dt>目标融资额</dt><dd data-idr="4000000000"></dd></div><div><dt>资金周期</dt><dd>12–15 个月，分阶段招聘</dd></div><div><dt>投资工具</dt><dd class="is-open">面谈时讨论</dd></div><div><dt>估值与股权</dt><dd class="is-open">可以商议</dd></div><div><dt>最低投资额</dt><dd class="is-open">面谈时讨论</dd></div><div><dt>资金用途</dt><dd>团队 34%、Web 与 AI 22%、储备金 22%、基础设施与法务 12.5%、获客 9.5%</dd></div><div><dt>创始人承诺</dt><dd>CFO 和 CTO 将在融资到位后 30 天内全职加入</dd></div><div><dt>法律实体</dt><dd>PT Skolahin Indonesia Prima，正在由个人有限公司（PT Perorangan）升级为标准有限公司。创始人之间的股东协议已签署。</dd></div><div><dt>通往种子轮</dt><dd>150 所活跃付费学校，且 CAC 回收期不超过 12 个月</dd></div>' },
    { s: '.deck__title', h: '完整融资计划书' },
    { s: '.deck__meta', h: 'PDF · 9 页 · 2.1 版，2026 年 11 月 · 印尼语 · 按需发送' },
    { s: '.deck__desc', h: '问题、解决方案、市场规模、商业模式、单位经济、团队、15 个月路线图、三年预测以及风险应对。' },
    { s: '.deck__actions a', h: '索取计划书' },

    // ---------- competition ----------
    { s: '#compete-title', h: '竞争对手只占了一边' },
    { s: '.compete__grid > article:nth-child(1) h3', h: '学校目录网站' },
    { s: '.compete__grid > article:nth-child(1) p:not(.muted):not(.win)', h: '学校不参与维护，数据陈旧，收入只靠广告。' },
    { s: '.compete__grid > article:nth-child(1) .win', h: 'Skolahin：数据始终最新，因为它直接连接学校每天使用的官网。' },
    { s: '.compete__grid > article:nth-child(2) h3', h: 'CMS 与建站公司' },
    { s: '.compete__grid > article:nth-child(2) .muted', h: 'WordPress、Wix、本地建站公司' },
    { s: '.compete__grid > article:nth-child(2) p:not(.muted):not(.win)', h: '不懂学费和招生，学校行政人员难以维护，也没有家长流量。' },
    { s: '.compete__grid > article:nth-child(2) .win', h: 'Skolahin：学校专属 CMS，由 AI 辅助，直接连接正在择校的家长。' },
    { s: '.compete__grid > article:nth-child(3) h3', h: '学校管理软件' },
    { s: '.compete__grid > article:nth-child(3) p:not(.muted):not(.win)', h: '价格高、操作复杂，而且只服务已入学的学生。' },
    { s: '.compete__grid > article:nth-child(3) .win', h: 'Skolahin：学校的“前门”，上手轻松，之后再与内部系统打通。' },

    // ---------- team ----------
    { s: '.team__photo img', a: 'alt', h: '两人坐在图书馆的长桌前学习，两侧是书架，背后是透光的镂空墙' },
    { s: '#team-title', h: '创始团队' },
    { s: '.team__list li:nth-child(1) .team__role', h: 'CEO，全职。负责产品愿景、增长和学校合作。' },
    { s: '.team__list li:nth-child(2) .team__role', h: 'CFO，融资到位后 30 天内全职加入。负责财务、法务和投资者关系。' },
    { s: '.team__list li:nth-child(3) .team__role', h: 'CTO，融资到位后 30 天内全职加入。负责多租户架构、数据安全和 AI 流水线。' },
    { s: '.team__body .source', h: '目前有两名内部开发人员。融资后，技术团队将扩大到六人。' },

    // ---------- cta & footer ----------
    { s: '#cta-title', h: '约个时间聊聊' },
    { s: '.cta__sub', h: '给我们的 CEO 发邮件，预约会面并获取完整计划书。' },
    { s: '.cta__actions a:nth-child(3)', h: '索取计划书' },
    { s: '.footer__credits', h: '图片：Fitrah 9131（CC BY 3.0）、Muhamad Izzul Fiqih（CC BY-SA 4.0）、Chaichaio（CC BY-SA 4.0），来自 Wikimedia Commons。' }
  ]
};

/* Menyimpan versi asli (Inggris) tiap elemen sekali, lalu menukar ke Mandarin atau mengembalikannya. */
const I18N_ORIGINAL = new Map();
function applyI18n(lang) {
  I18N_ZH.entries.forEach(e => {
    document.querySelectorAll(e.s).forEach(el => {
      const key = e.a ? 'attr:' + e.a : 'html';
      let store = I18N_ORIGINAL.get(el);
      if (!store) { store = {}; I18N_ORIGINAL.set(el, store); }
      if (!(key in store)) store[key] = e.a ? el.getAttribute(e.a) : el.innerHTML;
      const value = lang === 'zh' ? e.h : store[key];
      if (e.a) el.setAttribute(e.a, value); else el.innerHTML = value;
    });
  });
  if (!I18N_ORIGINAL.has(document)) I18N_ORIGINAL.set(document, { title: document.title, description: document.querySelector('meta[name="description"]').content });
  const meta = I18N_ORIGINAL.get(document);
  document.title = lang === 'zh' ? I18N_ZH.title : meta.title;
  document.querySelector('meta[name="description"]').content = lang === 'zh' ? I18N_ZH.description : meta.description;
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
}
