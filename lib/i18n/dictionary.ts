export type Lang = 'en' | 'zh'

export const DICTIONARY = {
  // ── shared multiselect UI (MultiSelectSearch, AccessionNumberSearch) ────
  'ui.selectedCount': { en: '{count} selected', zh: '已选 {count} 项' },
  'ui.clear': { en: 'Clear', zh: '清除' },

  // ── header / nav ──────────────────────────────────────────────────────
  'nav.about': { en: 'About', zh: '关于' },
  'nav.search': { en: 'Browse', zh: '搜索' },
  'nav.map': { en: 'Map Visualizations', zh: '地图可视化' },
  'nav.mints': { en: 'Mints', zh: '铸币地' },
  'nav.spadeHeatmap': { en: 'Museum Collections', zh: '博物馆藏品' },
  'nav.spadeHeatmapHint': {
    en: 'Photographed specimens from the American Numismatic Society (ANS) collection, mapped by mint town.',
    zh: '美国钱币学会（ANS）馆藏标本照片，按铸地城邑映射展示。',
  },
  'nav.coinTypes': { en: 'Coin Types', zh: '币种分布' },

  // ── hero banner ───────────────────────────────────────────────────────
  'hero.tagline': { en: 'Archaeological Dataset', zh: '考古数据集' },
  'hero.title': { en: 'Early Chinese Coin Finds Database', zh: '早期中国钱币出土数据库' },
  'hero.description': {
    en: 'A searchable record of pre-Qin to early Han coin discoveries across China — sites, contexts, typology, and geographic distribution.',
    zh: '先秦至汉初中国钱币出土记录检索——遗址、出土单位、类型学与地理分布。',
  },
  'hero.searchHint': {
    en: 'Search by site name, province, coin type, inscription, or site code.',
    zh: '可按遗址名称、省份、币种、铭文或遗址编号搜索。',
  },

  // ── home nav cards ────────────────────────────────────────────────────
  'navcards.map.label': { en: 'Map Visualizations', zh: '地图可视化' },
  'navcards.map.desc': {
    en: 'Explore find sites by quantity, coin type, or mint',
    zh: '按数量、币种或铸地探索出土遗址地图',
  },
  'navcards.mints.label': { en: 'Mints', zh: '铸地' },
  'navcards.mints.desc': {
    en: 'Documented mint towns, with locations and coin output',
    zh: '已记录铸地及其位置与产量',
  },
  'navcards.coinTypes.label': { en: 'Coin Types', zh: '币种分类' },
  'navcards.coinTypes.desc': {
    en: 'The full typology tree, with find counts by category',
    zh: '完整分类体系，附各类别出土数量',
  },
  'navcards.spadeHeatmap.label': { en: 'Museum Collections', zh: '博物馆藏品' },
  'navcards.spadeHeatmap.desc': {
    en: 'ANS museum specimens by mint town, searchable by accession number',
    zh: 'ANS 博物馆藏品按铸地分布，可按藏品编号查询',
  },
  'navcards.about.label': { en: 'About', zh: '关于本站' },
  'navcards.about.desc': { en: 'About the site and about the people', zh: '关于本站与关于团队' },

  // ── home demo carousel (DemoVisualizationsCarousel) ──────────────────
  'home.demos.desc': {
    en: 'Explore coin distributions across minting facilities and find sites.',
    zh: '探索铸币城邑与出土遗址中的钱币分布情况。',
  },

  // ── database stats bar ───────────────────────────────────────────────
  'stats.summary': {
    en: 'Currently in the database: {coins} coins in {sites} validated sites.',
    zh: '数据库现有 {coins} 枚钱币，分布于 {sites} 个已验证遗址。',
  },
  'stats.summaryWithFinds': {
    en: 'This database contains {coins} coins in {sites} validated sites across {finds} find records.',
    zh: '数据库现有 {coins} 枚钱币，分布于 {sites} 个已验证遗址、{finds} 条出土记录。',
  },

  // ── footer ────────────────────────────────────────────────────────────
  'footer.title': { en: 'Early Chinese Coin Finds Database', zh: '早期中国钱币出土数据库' },
  'footer.mapCredit': { en: 'Map data © OpenStreetMap contributors', zh: '地图数据 © OpenStreetMap 贡献者' },

  // ── about page ────────────────────────────────────────────────────────
  'about.title': { en: 'About', zh: '关于' },
  'about.intro': {
    en: 'The Early Chinese Coin Finds Database catalogues archaeological discoveries of pre-Qin to early Han coinage across China, covering knife coins, round coins, spade coins, and related types from validated publication records. Each record links a find site to its geographic location, archaeological context, coin typology, and bibliographic sources, and sites are georeferenced where possible and summarized by major and minor typology, inscriptions, mints, and issuing states.',
    zh: '早期中国钱币出土数据库收录了中国境内先秦至汉初钱币的考古发现，涵盖刀币、圜钱、布币及相关类型，均出自已验证的出版记录。每条记录将出土遗址与其地理位置、考古出土单位、钱币类型学及文献来源相关联，遗址在可能的情况下均已进行地理定位，并按大类、小类、铭文、铸地及所属诸侯国进行归纳。',
  },
  'about.usage.title': { en: 'Using this Site', zh: '使用指南' },
  'about.usage.mints.label': { en: 'Mint Towns', zh: '铸地' },
  'about.usage.mints.desc': {
    en: 'Browse documented mint towns as a searchable catalog, with locations and coin output.',
    zh: '以可搜索目录浏览已记录的铸地，附位置与产量信息。',
  },
  'about.usage.coinTypes.label': { en: 'Coin Types', zh: '币种分类' },
  'about.usage.coinTypes.desc': {
    en: 'Browse the full coin typology tree as a searchable catalog, with find counts by category.',
    zh: '以可搜索目录浏览完整的币种分类体系，附各类别出土数量。',
  },
  'about.usage.museum.label': { en: 'Museum Collections', zh: '博物馆藏品' },
  'about.usage.museum.desc': {
    en: 'View photographed specimens from the American Numismatic Society collection, mapped by mint town.',
    zh: '查看美国钱币学会馆藏标本照片，按铸地城邑映射展示。',
  },
  'about.usage.map.label': { en: 'Map Visualizations', zh: '地图可视化' },
  'about.usage.map.desc': {
    en: 'Visualize find-site and mint-town distributions on interactive maps, as points or density, filterable by coin type or mint.',
    zh: '在交互式地图上以点状或密度形式查看出土遗址与铸地分布，可按币种或铸地筛选。',
  },
  'about.usage.search.label': { en: 'Search', zh: '搜索' },
  'about.usage.search.desc': {
    en: 'Filter find sites directly by location precision, coin type, mint, and more.',
    zh: '直接按位置精度、币种及铸地筛选出土遗址。',
  },
  'about.team.title': { en: 'Team', zh: '团队' },
  'about.team.body': {
    en: 'This project is maintained by researchers working on early Chinese numismatics and archaeological publication.',
    zh: '本项目由从事早期中国钱币学与考古出版研究的学者维护。',
  },
  'about.collab.title': { en: 'Collaborations', zh: '合作' },
  'about.collab.body': {
    en: 'We welcome collaboration with museums, excavation teams, and publication projects. Contact information and partner institutions can be listed in this section.',
    zh: '我们欢迎与博物馆、发掘团队及出版项目开展合作。联系方式与合作机构将在此列出。',
  },
  'about.collab.ans': { en: 'American Numismatic Society', zh: '美国钱币学会' },
  'about.schema.title': { en: 'Database Schema', zh: '数据库结构' },

  'about.resources.title': { en: 'Additional Resources', zh: '更多资源' },
  'about.resources.sources': { en: 'Bibliographic Sources', zh: '文献来源' },
  'about.resources.github': { en: 'View source on GitHub', zh: '在 GitHub 上查看源代码' },

  // ── search page ───────────────────────────────────────────────────────
  'search.title': { en: 'Search', zh: '搜索' },
  'search.description': {
    en: 'Browse sites by name, province, coin type, inscription, or site code.',
    zh: '按遗址名称、省份、币种、铭文或遗址编号浏览。',
  },
  'search.placeholder': {
    en: 'Search by site, province, type, inscription…',
    zh: '按遗址、省份、币种、铭文搜索…',
  },
  'search.placeholderCompact': { en: 'Search sites…', zh: '搜索遗址…' },
  'search.resultCount': { en: '{count} results', zh: '{count} 条结果' },
  'search.resultCountOne': { en: '{count} result', zh: '{count} 条结果' },
  'search.resultCountFor': { en: 'for “{query}”', zh: '（关键词：“{query}”）' },
  'search.noResults': { en: 'No sites match these filters.', zh: '没有符合当前筛选条件的遗址。' },
  'search.viewRecord': { en: 'View record →', zh: '查看记录 →' },
  'search.coins': { en: 'coins', zh: '枚钱币' },
  'search.field.province': { en: 'Province:', zh: '省：' },
  'search.field.city': { en: 'City:', zh: '市：' },
  'search.field.county': { en: 'County:', zh: '县：' },
  'search.field.coinType': { en: 'Coin type:', zh: '币类：' },
  'search.field.coinTypeUnclassified': { en: 'Unclassified', zh: '未分类' },
  'search.field.quantity': { en: 'Quantity:', zh: '数量：' },
  'search.types': { en: 'Types:', zh: '类型：' },
  'search.inscriptions': { en: 'Inscriptions:', zh: '铭文：' },
  'search.precision.label': { en: 'Precision', zh: '定位精度' },
  'search.precision.all': { en: 'All', zh: '全部' },
  'search.precision.allHint': {
    en: 'Includes every find site regardless of how precisely its location is known. Many sites are only recorded to the county or city level, not an exact point — "All" shows that real imprecision, rather than hiding those sites.',
    zh: '不论定位精度如何，包含所有出土遗址。许多遗址仅精确到区县或城市，而非具体地点——「全部」如实呈现这种定位上的不确定性，而非将这些遗址隐藏。',
  },
  'search.precision.site': { en: 'Specified to site', zh: '精确到遗址(最具体）' },
  'search.precision.county': { en: 'Specified to county', zh: '精确到区县（不明单位）' },
  'search.precision.city': { en: 'Specified to city', zh: '精确到城市（不明县城）' },

  // ── search filters ────────────────────────────────────────────────────
  'filters.quantity.title': { en: 'Number of Coins', zh: '钱币数量' },
  'filters.quantity.min': { en: 'Min', zh: '最小值' },
  'filters.quantity.max': { en: 'Max', zh: '最大值' },
  'filters.region.title': { en: 'Region', zh: '地区' },
  'filters.period.title': { en: 'Period', zh: '时期' },
  'filters.siteType.title': { en: 'Site Type', zh: '遗址类型' },
  'filters.coinType.title': { en: 'Coin Type', zh: '币种' },
  'filters.inscription.title': { en: 'Inscription', zh: '铭文' },
  'filters.state.title': { en: 'State', zh: '诸侯国' },
  'filters.mint.title': { en: 'Mint', zh: '铸地' },
  'filters.apply': { en: 'Apply Filters', zh: '应用筛选' },
  'filters.panelTitle': { en: 'Sort & Filter', zh: '排序与筛选' },
  'filters.toggle': { en: 'Filters', zh: '筛选' },
  'filters.searchPlaceholder': { en: 'Search…', zh: '搜索…' },
  'filters.matchMode': { en: 'Match', zh: '匹配方式' },
  'filters.mode.any': { en: 'Any', zh: '任一' },
  'filters.mode.all': { en: 'All', zh: '全部' },
  'search.sortBy': { en: 'Sort by', zh: '排序方式' },
  'search.sort.interest': { en: 'General', zh: '综合' },
  'search.sortHint.interest': {
    en: 'Default. Combines finds, states, coin types, mints, and whether the site has a description into one score, highest first. Sites with only a single coin sort last.',
    zh: '默认排序。综合发现记录数、诸侯国数量、币种数量、铸造地数量，以及是否有描述得出总分，由高到低排列；仅出土一枚钱币的遗址排在最后。',
  },
  'search.sort.name': { en: 'Name', zh: '名称' },
  'search.sortHint.name': { en: 'Alphabetical by site name.', zh: '按遗址名称字母顺序排列。' },
  'search.sort.quantity': { en: 'Quantity', zh: '数量' },
  'search.sortHint.quantity': {
    en: 'Total coins recorded at the site, highest first.',
    zh: '按该遗址记录的钱币总数排列，由多到少。',
  },
  'search.sort.province': { en: 'Province', zh: '省份' },
  'search.sortHint.province': { en: 'Alphabetical by province.', zh: '按省份字母顺序排列。' },
  'search.sort.finds': { en: 'Number of finds', zh: '发现记录数' },
  'search.sortHint.finds': {
    en: 'Total find records at the site, highest first.',
    zh: '按该遗址的出土记录总数排列，由多到少。',
  },
  'search.sort.coinTypes': { en: 'Number of types', zh: '币种数量' },
  'search.sortHint.coinTypes': {
    en: 'Distinct coin-type classifications recorded there, summed across all typology levels, highest first.',
    zh: '按该遗址记录的各分类层级币种总数（各层级相加）排列，由多到少。',
  },
  'search.sort.mints': { en: 'Number of mints', zh: '铸造地数量' },
  'search.sortHint.mints': {
    en: 'Number of different mints represented among the coins found there, highest first.',
    zh: '按该遗址所出钱币涉及的铸造地数目排列，由多到少。',
  },
  'search.sort.states': { en: 'Number of states', zh: '诸侯国数量' },
  'search.sortHint.states': {
    en: 'Number of different states/polities represented among the coins found there, highest first.',
    zh: '按该遗址所出钱币涉及的诸侯国数目排列，由多到少。',
  },

  // ── pagination ────────────────────────────────────────────────────────
  'pagination.prev': { en: '‹ Prev', zh: '‹ 上一页' },
  'pagination.next': { en: 'Next ›', zh: '下一页 ›' },

  // ── heatmap page ──────────────────────────────────────────────────────
  'heatmap.title': { en: 'Coin Type Heatmap', zh: '币种热力图' },
  'heatmap.description': {
    en: "Pick a coin category, sub-category, or specific inscription to see how dominant it is at each site — color shows that type's share of the site's total coin finds.",
    zh: '选择一个币种大类、子类或具体铭文，查看其在各遗址的分布情况——颜色表示该币种占该遗址钱币总数的比例。',
  },
  'heatmap.select.category': { en: '1 · Coin category', zh: '1 · 币种大类' },
  'heatmap.select.subcategory': { en: '2 · Sub-category', zh: '2 · 子类' },
  'heatmap.select.inscription': { en: '3 · Inscription', zh: '3 · 铭文' },
  'heatmap.clearFilter': { en: '✕ Clear filter', zh: '✕ 清除筛选' },
  'heatmap.foundIn': {
    en: 'Found in {found} sites out of {total}',
    zh: '在 {total} 个遗址中，{found} 个含有此币种',
  },
  'heatmap.foundInMints': {
    en: 'Found in {found} mint towns out of {total} ({plotted} results plotted)',
    zh: '在 {total} 个铸地中，{found} 个含有此币种（其中 {plotted} 个已标注在图上）',
  },
  'heatmap.legend.title': { en: 'Share of site total:', zh: '占遗址钱币总数比例：' },
  'heatmap.legend.oneOfOne': { en: '1 of 1', zh: '1 枚中的 1 枚' },
  'heatmap.legend.presentNoCount': { en: 'Present, no count', zh: '存在但无具体数量' },
  'heatmap.legend.noData': { en: 'No data', zh: '无数据' },
  'heatmap.browseTitle': { en: 'Browse Coin Types', zh: '浏览币种' },
  'heatmap.obverse': { en: 'Obverse', zh: '正面' },
  'heatmap.reverse': { en: 'Reverse', zh: '背面' },
  'heatmap.popup.noRecord': { en: 'No record of this type', zh: '无此币种记录' },
  'heatmap.popup.presentNoCount': {
    en: 'Type present — quantity not recorded',
    zh: '存在但未记录具体数量',
  },
  'heatmap.popup.oneOfOne': {
    en: '1 of 1 coins at this site',
    zh: '该遗址仅有的 1 枚钱币即为此类型',
  },
  'heatmap.popup.ratio': {
    en: '{matched} of {total} coins (~{pct}%)',
    zh: '{total} 枚中的 {matched} 枚（约 {pct}%）',
  },

  // ── site detail page ──────────────────────────────────────────────────
  'site.back': { en: '← Back to database', zh: '← 返回数据库' },
  'site.location.title': { en: 'Location', zh: '位置' },
  'site.information.title': { en: 'Information', zh: '基本信息' },
  'site.row.province': { en: 'Province', zh: '省' },
  'site.row.city': { en: 'City', zh: '市' },
  'site.row.county': { en: 'County', zh: '县' },
  'site.row.latLong': { en: 'Lat / Long', zh: '经纬度' },
  'site.row.locationDetails': { en: 'Location details', zh: '具体位置' },
  'site.row.id': { en: 'ID', zh: '编号' },
  'site.row.permalink': { en: 'Permalink', zh: '永久链接' },
  'site.row.siteType': { en: 'Site type', zh: '遗址类型' },
  'site.row.period': { en: 'Period', zh: '时期' },
  'site.row.findRecords': { en: 'Find records', zh: '出土记录数' },
  'site.row.totalCoins': { en: 'Total coins', zh: '钱币总数' },
  'site.descriptionLabel': { en: 'Description', zh: '描述' },
  'site.row.classification': { en: 'Coin Types', zh: '钱币类型' },
  'site.classification.title': { en: 'Record Classification', zh: '记录分类' },
  'site.source.label': { en: 'Source', zh: '资料来源' },
  'site.source.differences': { en: 'Where the sources differ', zh: '来源差异' },
  'site.source.printedAs': { en: '(printed as {number} in this source)', zh: '（本书作 {number}）' },
  'site.source.noTomb': { en: 'This source does not describe this tomb.', zh: '本来源未记述此墓。' },
  'site.tomb.details': { en: 'Tomb details', zh: '墓葬详情' },
  'site.tomb.plan': { en: 'Tomb plan', zh: '墓葬平剖面图' },
  'site.tomb.coins': { en: 'Coins', zh: '出土钱币' },
  'site.tomb.artifacts': { en: 'Grave goods', zh: '随葬器物' },
  'site.tomb.info': { en: 'Tomb data', zh: '墓葬信息' },
  'site.tomb.close': { en: 'Close', zh: '关闭' },
  'site.plan.hint': { en: 'Click a red circle to open that tomb', zh: '点击红圈进入该墓详情' },
  'site.plan.enlarge': { en: 'Enlarge plan', zh: '放大平面图' },
  'site.material.pottery': { en: 'Pottery', zh: '陶器' },
  'site.material.bronze': { en: 'Bronze', zh: '铜器' },
  'site.material.iron': { en: 'Iron', zh: '铁器' },
  'site.material.shell': { en: 'Shell', zh: '蚌器' },
  'site.material.bone': { en: 'Bone', zh: '骨器' },
  'site.material.glass': { en: 'Glass paste', zh: '料器' },
  'site.material.other': { en: 'Other', zh: '其他' },
  'site.mintOrigins.title': { en: 'Coin Mint Origins', zh: '钱币铸地来源' },
  'site.mintOrigins.caption': {
    en: 'Pin: this findspot. Dots: mint towns that issued coins found here, connected by dashed lines.',
    zh: '大头针：此发现地点。圆点：铸造此处钱币的铸地，以虚线相连。',
  },
  'site.mintOrigins.unmapped': {
    en: '{count} mint location(s) not yet mapped',
    zh: '{count} 处铸地位置尚未标注',
  },

  // ── site detail tabs ──────────────────────────────────────────────────
  'siteTabs.context.label': { en: 'Context:', zh: '出土单位：' },
  'siteTabs.context.all': { en: 'All contexts', zh: '全部出土单位' },
  'siteTabs.filterByContexts': { en: 'Filter by contexts:', zh: '按出土单位筛选：' },
  'siteTabs.tab.details': { en: 'Details', zh: '详情' },
  'siteTabs.tab.contexts': { en: 'Contexts', zh: '出土单位' },
  'siteTabs.tab.contextsHint': {
    en: 'A context is one excavated unit within this site — for example, a single tomb within a cemetery site.',
    zh: '出土单位指该遗址内的一个发掘单元——例如墓地遗址中的单座墓葬。',
  },
  'siteTabs.tab.finds': { en: 'Finds', zh: '出土记录' },
  'siteTabs.tab.findsHint': {
    en: 'A find is a group of coins from the same issue — the same state, mint, and type, sharing the same inscription (and reverse inscription).',
    zh: '出土记录指同一批次的一组钱币——具有相同诸侯国、铸地与类型，且铭文（及背文）相同。',
  },
  'siteTabs.tab.sources': { en: 'Sources & Citations', zh: '文献与引用' },
  'siteTabs.tab.references': { en: 'References', zh: '参考文献' },
  'siteTabs.row.majorTypes': { en: 'Major types', zh: '大类' },
  'siteTabs.row.minorTypes': { en: 'Minor types', zh: '小类' },
  'siteTabs.row.inscriptions': { en: 'Inscriptions', zh: '铭文' },
  'siteTabs.row.states': { en: 'States', zh: '诸侯国' },
  'siteTabs.row.mints': { en: 'Mints', zh: '铸地' },
  'siteTabs.row.precision': { en: 'Precision', zh: '定位精度' },
  'siteTabs.row.precisionHint': {
    en: 'How reliable the source material is in giving this find spot’s location, from 1 (least reliable) to 3 (most reliable).',
    zh: '文献资料对该出土地点定位的可靠程度，从 1（可靠性最低）到 3（可靠性最高）。',
  },
  'siteTabs.row.contextDescription': { en: 'Context description', zh: '出土单位描述' },
  'siteTabs.selectContext': {
    en: 'Select one context above to view its description.',
    zh: '请在上方选择一个出土单位以查看其描述。',
  },
  'siteTabs.noContexts': { en: 'No contexts recorded for this site.', zh: '该遗址暂无出土单位记录。' },
  'siteTabs.table.find': { en: 'Find', zh: '记录' },
  'siteTabs.table.context': { en: 'Context', zh: '出土单位' },
  'siteTabs.table.type': { en: 'Type', zh: '类型' },
  'siteTabs.table.inscription': { en: 'Inscription', zh: '铭文' },
  'siteTabs.table.state': { en: 'State', zh: '诸侯国' },
  'siteTabs.table.mint': { en: 'Mint', zh: '铸地' },
  'siteTabs.table.qty': { en: 'Qty', zh: '数量' },
  'siteTabs.noFinds': { en: 'No find records for this site.', zh: '该遗址暂无出土记录。' },
  'siteTabs.noSources': { en: 'No bibliographic sources linked yet.', zh: '暂无关联文献。' },
  'siteTabs.citation.context': { en: 'Context', zh: '出土单位' },
  'siteTabs.citation.contextCode': { en: 'Context code', zh: '出土单位编号' },
  'siteTabs.citation.site': { en: 'Site', zh: '遗址' },
  'siteTabs.citation.type': { en: 'Type', zh: '文献类型' },
  'siteTabs.citation.noType': { en: 'Unspecified', zh: '未标注' },
  'siteTabs.citation.noStructured': {
    en: 'No structured citations linked yet.',
    zh: '暂无结构化引用。',
  },

  // ── map visualizations page ──────────────────────────────────────────────
  'visualizations.viewByLabel': { en: 'View by', zh: '浏览方式' },
  'visualizations.viewByLabelHint': {
    en: 'Changes what points are plotted on the map: Mint Town shows mint locations, Find Site shows individual find spots.',
    zh: '切换地图上显示的点：铸地视图显示铸地位置，出土遗址视图显示各出土地点。',
  },
  'visualizations.viewByLabelHint.museum': {
    en: 'Switch between the mint-town map view and the Search tool for looking up specimens by accession number.',
    zh: '切换铸地地图视图与按馆藏编号查找标本的搜索工具。',
  },
  'visualizations.tabs.mintTown': { en: 'Mint Town', zh: '铸地' },
  'visualizations.tabs.findSite': { en: 'Find Site', zh: '出土遗址' },
  'visualizations.mintTown.brief': {
    en: 'Visualize coin distributions across mint locations.',
    zh: '按铸地位置可视化钱币分布。',
  },
  'visualizations.findSite.brief': {
    en: 'Visualize coin distributions across find sites.',
    zh: '按出土遗址可视化钱币分布。',
  },
  // Placeholder for a longer write-up of each visualization — fill in below.
  'visualizations.mintTown.detail': { en: '', zh: '' },
  'visualizations.findSite.detail': { en: '', zh: '' },
  'visualizations.data.label': { en: 'Data', zh: '数据' },
  'visualizations.data.database': { en: 'Database finds', zh: '数据库记录' },
  'visualizations.mintHeatmapTitle': { en: 'Mint Production Heatmap', zh: '铸地产量热力图' },
  'visualizations.noMappedMints': { en: 'No mapped mint towns for this data source.', zh: '该数据来源暂无已定位铸地。' },
  'visualizations.mintsPlotted': {
    en: '{plotted} of {total} mint towns plotted (the rest have no coordinates yet).',
    zh: '已标注 {plotted} / {total} 个铸地（其余暂无坐标）。',
  },

  // ── museum collections page ──────────────────────────────────────────────
  // Museum Collections in-panel tabs (Mint Town vs accession-number Search).
  // Kept separate from search.title so renaming the find-site Search page
  // never relabels this tab again.
  'museum.tabs.search': { en: 'Search', zh: '搜索' },
  'museum.search.hint': {
    en: 'Search ANS museum specimens ({count} recorded) by accession number, mint, state, or inscription (either language). Each result links to its record in the ANS Online Collection.',
    zh: '搜索 ANS 博物馆标本（已收录 {count} 件），可按藏品编号、铸地、诸侯国或铭文（中英文均可）查找。每条结果链接至其在 ANS 在线藏品库中的记录。',
  },
  'museum.search.placeholder': {
    en: 'Search accession number, mint, state, or inscription…',
    zh: '搜索藏品编号、铸地、诸侯国或铭文…',
  },
  'museum.search.noResults': { en: 'No specimens found for “{query}”.', zh: '未找到编号包含“{query}”的标本。' },
  'museum.search.empty': { en: 'No specimens available yet.', zh: '暂无标本数据。' },
  'museum.search.truncated': {
    en: 'Showing {shown} of {total} — refine your search to narrow further.',
    zh: '显示 {shown} / {total} 条 — 请输入更多关键词以缩小范围。',
  },
  'museum.search.unmapped': { en: 'no mapped mint', zh: '暂无铸地坐标' },
  'museum.search.unmappedHint': { en: 'Mint has no coordinates.', zh: '铸地暂无坐标。' },
  'museum.search.inscriptionLabel': { en: 'Inscription:', zh: '铭文：' },
  'museum.search.stateLabel': { en: 'State:', zh: '诸侯国：' },
  'visualizations.stats.mints': { en: '{count} mapped mint towns', zh: '{count} 个已定位铸地' },
  'visualizations.stats.coins': { en: '{count} coins', zh: '{count} 枚钱币' },

  // ── map page ──────────────────────────────────────────────────────────
  'map.title': { en: 'Find Sites Map', zh: '出土遗址地图' },
  'map.count': { en: '{count} georeferenced sites', zh: '{count} 个已定位遗址' },
  'map.loading': { en: 'Loading map…', zh: '地图加载中…' },
  'map.filter.modeLabel': { en: 'Filter by', zh: '筛选方式' },
  'map.filter.modeLabelHint': {
    en: 'Choose whether to filter by coin type or by mint, then pick one — each point’s color shows what percentage of its coins match, and its size shows the total quantity found there.',
    zh: '选择按币种还是按铸地筛选，选定后地图上各点的颜色表示匹配比例，大小表示该处的钱币总数量。',
  },
  'map.filter.byType': { en: 'Coin Type', zh: '按币种' },
  'map.filter.byMint': { en: 'Mint', zh: '按铸地' },
  'map.filter.searchMint': { en: 'Search mint name…', zh: '搜索铸地名称…' },
  'map.filter.noMintMatches': { en: 'No matching mints', zh: '没有匹配的铸地' },
  'map.filter.noMapCoords': { en: 'no coordinates yet', zh: '暂无坐标' },
  'map.filter.addSelection': { en: 'Add', zh: '添加' },
  'map.filter.quantityLabel': { en: 'Show unquantified points', zh: '数量不全' },
  'map.filter.quantityLabelHint': {
    en: 'Some excavation units only record that a type is present, not how many coins. Include those units and sites, or limit the map and counts to units with a recorded quantity.',
    zh: '部分出土单位只记录某币种存在、没有件数。可选择把这些单位和遗址算入，或只保留有明确数量的出土单位与遗址。',
  },
  'map.filter.noDataToggle': { en: 'Show no-data points', zh: '显示所有点' },
  'map.layers.minorRivers': { en: 'Minor rivers', zh: '次要河流' },
  'map.layers.routes': { en: 'Routes', zh: '路线' },
  'map.layers.routesHint': {
    en: 'Ancient trade-route network, from the Tang dynasty (description may change).',
    zh: '古代贸易路线网络，源自唐代（说明可能变更）。',
  },

  // ── map explanation: one per view mode, folded into the Display tooltip
  // (map.view.labelHint below) rather than a standalone paragraph ──
  'map.explain.points': {
    en: 'Color shows what share of items there match the filter — gray for none, red for all, with shades in between.',
    zh: '颜色表示该处符合筛选条件的比例——灰色为无、红色为全部，中间按比例过渡。',
  },
  'map.explain.density': {
    en: 'Color follows each location’s coin count on a log scale, yellow (fewest) to red (most). A filter narrows this to matched coins only; sites with no usable quantity are omitted.',
    zh: '颜色按各地点钱币数量以对数分级，黄色最少、红色最多。筛选后仅计入匹配的数量；无可计数量的遗址不显示。',
  },
  'map.explain.compare': {
    en: 'Each selection gets its own color — a location matching several shows one point per selection. Point size reflects that selection’s coin quantity there (unrecorded counts as 1).',
    zh: '每项所选内容各自着色——若某处匹配多项，将显示多个点，每项一个。点的大小反映该项在该处的钱币数量（未记录数量按 1 计算）。',
  },

  // ── current filter/view paragraph 1: one per map + filter-state combo ───
  'map.currentView.typeNone': {
    en: 'Showing all find sites — select one or more coin types below to filter.',
    zh: '显示全部出土遗址——请在下方选择一个或多个币种进行筛选。',
  },
  'map.currentView.typeActiveOr': {
    en: 'Showing find sites with coins matching any of the selected types.',
    zh: '显示含有任一所选币种钱币的出土遗址。',
  },
  'map.currentView.typeActiveCompare': {
    en: 'Comparing the selected coin types across find sites.',
    zh: '对比已选币种在各出土遗址的分布。',
  },
  'map.currentView.mintNone': {
    en: 'Showing all find sites — select one or more mints below to filter.',
    zh: '显示全部出土遗址——请在下方选择一个或多个铸地进行筛选。',
  },
  'map.currentView.mintActiveOr': {
    en: 'Showing find sites with coins from any of the selected mints.',
    zh: '显示含有任一所选铸地钱币的出土遗址。',
  },
  'map.currentView.mintActiveCompare': {
    en: 'Comparing the selected mints across find sites.',
    zh: '对比已选铸地在各出土遗址的分布。',
  },
  'map.currentView.mintTownDbNone': {
    en: 'Showing all mint towns from the database — select one or more coin types below to filter.',
    zh: '显示数据库中全部铸地——请在下方选择一个或多个币种进行筛选。',
  },
  'map.currentView.mintTownDbActiveOr': {
    en: 'Showing mint towns from the database with coins matching any of the selected types.',
    zh: '显示含有任一所选币种钱币的数据库铸地。',
  },
  'map.currentView.mintTownDbActiveCompare': {
    en: 'Comparing the selected coin types across mint towns from the database.',
    zh: '对比已选币种在数据库各铸地的分布。',
  },
  'map.currentView.mintTownAnsNone': {
    en: 'Showing all mint towns from the ANS museum specimens ({count} recorded) — select one or more coin types below to filter.',
    zh: '显示 ANS 博物馆标本（已收录 {count} 件）中全部铸地——请在下方选择一个或多个币种进行筛选。',
  },
  'map.currentView.mintTownAnsActiveOr': {
    en: 'Showing mint towns from the ANS museum specimens with coins matching any of the selected types.',
    zh: '显示含有任一所选币种钱币的 ANS 博物馆标本铸地。',
  },
  'map.currentView.mintTownAnsActiveCompare': {
    en: 'Comparing the selected coin types across mint towns from the ANS museum specimens.',
    zh: '对比已选币种在 ANS 博物馆标本各铸地的分布。',
  },

  'map.view.points': { en: 'Points', zh: '点状' },
  'map.view.density': { en: 'Density mass', zh: '密度色块' },
  'map.view.compare': { en: 'Compare', zh: '对比' },
  'map.view.label': { en: 'Display', zh: '显示' },
  'map.view.labelHint': {
    en: 'See different representations of the data: Points shows one dot per location, Density blends them into a heatmap. Compare lets you pick multiple coin types or mints — each then renders as its own distinctly colored point, side by side.',
    zh: '查看数据的不同呈现方式：点状显示每个地点一个点；密度色块将其混合为热力图；对比模式可选择多个币种或铸地，各自以不同颜色的点并列显示。',
  },
  'map.sizeBy.label': { en: 'Size by', zh: '大小依据' },
  'map.sizeBy.labelHint': {
    en: 'With a coin-type filter active, size follows that type’s own matched coins/sites at the mint, not the mint’s overall total. Combined balances coin quantity and site count together, so a mint with a lot of coins from few sites and one with fewer coins from many sites can end up similarly sized. Coins count sizes purely by total coin quantity. Sites count sizes purely by how many find sites reported this mint’s coins.',
    zh: '启用币种筛选时，大小按该铸地匹配所选币种的数量/遗址数计算，而非铸地全部出土总量。综合同时权衡钱币数量与遗址数量，因此遗址少但钱币量大的铸地，可能与遗址多但钱币量小的铸地大小相近。钱币数量仅按出土钱币总数决定大小。遗址数量仅按记录过该铸地钱币的遗址数量决定大小。',
  },
  'map.sizeBy.combined': { en: 'Combined', zh: '综合' },
  'map.sizeBy.coins': { en: 'Coins count', zh: '钱币数量' },
  'map.sizeBy.finds': { en: 'Sites count', zh: '遗址数量' },
  'map.popup.coins': { en: 'Coins', zh: '钱币数' },
  'map.popup.finds': { en: 'Finds', zh: '发现次数' },
  'map.popup.foundInFinds': { en: 'Found in {matched} finds', zh: '发现于 {matched} 条记录中' },
  'map.legend.density': { en: 'Density mass:', zh: '密度色块：' },
  'map.legend.byMint': { en: 'By mint:', zh: '按铸地：' },
  'map.legend.byType': { en: 'By type:', zh: '按类型：' },
  'map.compare.mintKindLabel': { en: 'Mint: ', zh: '铸地：' },
  'map.compare.typeKindLabel': { en: 'Type: ', zh: '类型：' },
  'map.legend.densityHint': {
    en: 'Color by log-scaled coin count.',
    zh: '按当前视图钱币数量对数分级—。',
  },
  'map.legend.singleFind': { en: 'Single find', zh: '孤品发现' },
  'map.filter.l0': { en: 'Coin / Mould', zh: '钱币 / 钱范' },
  'map.filter.l1': { en: 'Category', zh: '类别' },
  'map.filter.l2': { en: 'Type', zh: '类型' },
  'map.filter.l3': { en: 'Subtype', zh: '亚型' },
  'map.filter.l4': { en: 'Variant', zh: '形制' },
  'map.filter.inscription': { en: 'Inscription', zh: '铭文' },
  'map.filter.none': { en: 'None', zh: '无' },
  'map.legend.title': { en: 'Percentage of total coins:', zh: '出土单位内占比：' },

  // ── mints page ────────────────────────────────────────────────────────
  'mints.title': { en: 'Mint Town Locations', zh: '铸币城邑位置' },
  'mints.description': {
    en: 'Recorded coin-producing centres of pre-Qin and early Han China.',
    zh: '记录中国先秦至汉初的铸币中心。',
  },
  'mints.townsDocumented': { en: '{count} towns currently documented.', zh: '目前已收录 {count} 处城邑。' },
  'mints.sheetError': {
    en: 'Could not load Google Sheet ({message}). Showing data from the local file instead.',
    zh: '无法加载 Google 表格（{message}）。改为显示本地文件中的数据。',
  },
  'mintList.searchPlaceholder': { en: 'Search by name, state, coin type…', zh: '按名称、诸侯国、币种搜索…' },
  'mintList.noResults': { en: 'No mint towns match “{query}”.', zh: '没有匹配 “{query}” 的铸币城邑。' },
  'mintList.coinsInSites': {
    en: '{coins} coins found in {sites} sites',
    zh: '{sites} 个遗址中共发现 {coins} 枚钱币',
  },
  'mintList.sortBy': { en: 'Sort by', zh: '排序方式' },
  'mintList.sort.name': { en: 'Name', zh: '名称' },
  'mintList.sort.finds': { en: 'Number of finds', zh: '出土记录数' },
  'mintList.sort.coins': { en: 'Number of coins', zh: '钱币数量' },
  'mintList.sort.issues': { en: 'Number of issues', zh: '钱币品种数' },
  'mintList.sort.completeness': { en: 'Completion of information', zh: '信息完整度' },
  'mintList.localDataTag': {
    en: 'From local reference data, not the live database',
    zh: '来自本地参考资料，非数据库实时数据',
  },
  'mintDetail.back': { en: '← Mint Town Locations', zh: '← 铸币城邑位置' },
  'mintDetail.location': { en: 'Location', zh: '位置' },
  'mintDetail.information': { en: 'Information', zh: '基本信息' },
  'mintDetail.description': { en: 'Description', zh: '描述' },
  'mintDetail.mapsImages': { en: 'Maps & Images', zh: '地图与图片' },
  'mintDetail.inscriptionMaterials': { en: 'Inscription materials', zh: '铭文材料' },
  'mintDetail.references': { en: 'References', zh: '参考文献' },
  'mintDetail.noReferences': { en: 'No references recorded yet.', zh: '暂无参考文献。' },
  'mintDetail.row.state': { en: 'State', zh: '诸侯国' },
  'mintDetail.row.modernLocation': { en: 'Modern location', zh: '现代位置' },
  'mintDetail.row.coordinates': { en: 'Coordinates', zh: '坐标' },
  'mintDetail.row.name': { en: 'Name', zh: '名称' },
  'mintDetail.row.coinTypes': { en: 'Coin types', zh: '币种' },
  'mintDetail.coinTypeHint.viewMore': { en: 'View coin type', zh: '查看币种' },
  'mintDetail.row.inscriptions': { en: 'Inscriptions', zh: '铭文' },
  'mintDetail.row.coinsAndSites': { en: 'Finds', zh: '钱币数／出土遗址数' },
  'mintDetail.issueDistribution.caption': {
    en: 'Pin: mint location. Dots: findspots where coins issued by this mint were found.',
    zh: '大头针：铸地位置。圆点：出土此铸地钱币的发现地点。',
  },
  'mintDetail.issueDistribution.captionNoMint': {
    en: "This mint town's location is not yet established. Dots: findspots where coins issued by this mint were found.",
    zh: '该铸地的位置尚未确定。圆点：出土此铸地钱币的发现地点。',
  },

  // ── coin types list + detail pages ───────────────────────────────────
  'coinTypeList.searchPlaceholder': { en: 'Search by name, state…', zh: '按名称、诸侯国搜索…' },
  'coinTypeList.noResults': { en: 'No coin types match “{query}”.', zh: '没有匹配 “{query}” 的币种。' },
  'coinTypeList.coinsInSites': {
    en: '{coins} coins found in {sites} sites',
    zh: '{sites} 个遗址中共发现 {coins} 枚钱币',
  },
  'coinTypeList.sortBy': { en: 'Sort by', zh: '排序方式' },
  'coinTypeList.sort.hierarchy': { en: 'Hierarchy order', zh: '层级顺序' },
  'coinTypeList.sort.level': { en: 'Level (broadest first)', zh: '层级（从大类开始）' },
  'coinTypeList.sort.finds': { en: 'Number of finds', zh: '出土记录数' },
  'coinTypeList.sort.coins': { en: 'Number of coins', zh: '钱币数量' },
  'coinTypeList.sort.issues': { en: 'Number of issues', zh: '钱币品种数' },
  'coinTypeList.typologyViewer.title': { en: 'Typology Viewer', zh: '类型图谱' },
  'coinTypeList.typologyViewer.hint': {
    en: 'Scroll or pinch to zoom, drag to pan. Click any coin type to zoom into it.',
    zh: '滚动或双指缩放，拖动可平移。点击任意币种即可放大查看。',
  },
  'coinTypeList.typologyViewer.zoomIn': { en: 'Zoom in', zh: '放大' },
  'coinTypeList.typologyViewer.zoomOut': { en: 'Zoom out', zh: '缩小' },
  'coinTypeList.typologyViewer.reset': { en: 'Reset view', zh: '重置视图' },
  'coinTypeList.description': {
    en: '{count} coin types documented, grouped by the typology hierarchy.',
    zh: '已收录 {count} 个币种，按类型学层级分组。',
  },
  'coinTypeDetail.back': { en: '← Coin Types', zh: '← 币种分布' },
  'coinTypeDetail.row.level': { en: 'Level', zh: '层级' },
  'coinTypeDetail.row.parentTypes': { en: 'Parent types', zh: '上级类型' },
  'coinTypeDetail.row.states': { en: 'States', zh: '诸侯国' },
  'coinTypeDetail.row.mints': { en: 'Mints', zh: '铸地' },
  'coinTypeDetail.relatedFinds': { en: 'Related Sites', zh: '相关出土记录' },
  'coinTypeDetail.noSites': {
    en: 'No find sites recorded yet for this coin type.',
    zh: '该币种暂无出土遗址记录。',
  },
  'coinTypeDetail.noDescription': {
    en: 'No description recorded yet for this coin type.',
    zh: '该币种暂无描述。',
  },
  'coinTypeDetail.issues.title': { en: 'Coin Issues ({count})', zh: '钱币品种（{count}）' },
  'coinTypeDetail.issues.noIssues': {
    en: 'No coin issues catalogued yet under this type.',
    zh: '该类型下暂无具体钱币品种记录。',
  },
  'coinTypeDetail.hierarchy': { en: 'Typology Hierarchy', zh: '类型学层级' },
  'coinTypeDetail.hierarchy.visual': { en: 'Visual', zh: '图谱' },
  'coinTypeDetail.hierarchy.list': { en: 'List', zh: '列表' },
  'coinTypeDetail.hierarchyHint': {
    en: 'Five nested levels, broadest to most specific: Coin/Mould (an actual coin vs. a casting mould) → Category → Type → Subtype → Variant. Archaeological reports describe finds at very different levels of specificity — some only as broad as Category, others down to an exact Variant — so branches in this tree stop at whatever level the source material actually supports.',
    zh: '共五级，由粗到细：钱币/钱范（实际钱币还是铸范）→ 类别 → 类型 → 亚型 → 形制。考古报告记录的精细程度不一，有的仅到"类别"，有的可细至具体"形制"，因此树状图中各分支会停留在原始材料所能支持的层级。',
  },
  'coinTypeList.mapPanel.mintTowns': { en: 'View Mint Towns', zh: '查看铸地' },
  'coinTypeList.mapPanel.findSpots': { en: 'Find Spots by Coin Type', zh: '按币种查看出土遗址' },
  'coinTypeDetail.imagePlaceholder': { en: 'Coin image', zh: '钱币图片' },
  'coinType.mouldTag': { en: 'M', zh: '范' },

  'home.mapSection.title': { en: 'View More Map Visualizations', zh: '查看更多地图可视化' },
  'home.coinTypesSection.title': { en: 'Explore Coin Types', zh: '探索币种分类' },

  // ── shared bits reused across several components ──────────────────────
  'ui.close': { en: '✕ Close', zh: '✕ 关闭' },
  'ui.copy': { en: 'Copy', zh: '复制' },
  'ui.copied': { en: 'Copied', zh: '已复制' },
  'ui.code': { en: 'Code', zh: '编号' },
  'ui.coins': { en: 'Coins', zh: '钱币数' },
  'ui.toggleLanguage': { en: 'Toggle language', zh: '切换语言' },
  'ui.toggleNavMenu': { en: 'Toggle navigation menu', zh: '切换导航菜单' },
  'ui.toggleFilters': { en: 'Toggle filters', zh: '切换筛选面板' },
  'stats.coinsAcrossSites': { en: '{coins} coins across {sites} sites', zh: '{sites} 个遗址，共 {coins} 枚钱币' },

  // ── home demo carousel controls ────────────────────────────────────────
  'home.demos.prev': { en: 'Previous', zh: '上一张' },
  'home.demos.next': { en: 'Next', zh: '下一张' },
  'home.demos.goToSlide': { en: 'Go to slide {n}', zh: '跳转到第 {n} 张' },

  // ── coin type pie chart (site detail) ──────────────────────────────────
  'site.pieChart.ariaLabel': { en: 'Coin type and inscription breakdown', zh: '币种与铭文分布图' },
  'site.pieChart.unquantifiedHint': {
    en: '{count} unquantified type(s) not shown as slices',
    zh: '{count} 个数量不明的类型未显示为切片',
  },

  // ── mint image gallery ──────────────────────────────────────────────────
  'mintDetail.gallery.imageAlt': { en: 'Site map', zh: '遗址地图' },
  'mintDetail.gallery.clickToEnlarge': { en: 'Click to enlarge', zh: '点击放大' },

  // ── typology viewer poster ──────────────────────────────────────────────
  'coinTypeList.typologyViewer.diagramAlt': { en: 'Coin type hierarchy diagram', zh: '币种层级关系图' },

  // ── map popup additions ──────────────────────────────────────────────────
  'map.popup.viewMintTown': { en: 'View mint town →', zh: '查看铸地 →' },

  // ── mint/site origin-distribution shared filter (MintIssueDistribution,
  // SiteMintOrigins) ────────────────────────────────────────────────────
  'originDistribution.filterLabel': { en: 'Coin type filter:', zh: '币种筛选：' },
  'mintDetail.issueDistribution.allTypes': {
    en: 'All issued coin types ({count} sites)',
    zh: '全部已铸币种（{count} 处遗址）',
  },
  'siteMintOrigins.allTypes': { en: 'All coin types ({count} mints)', zh: '全部币种（{count} 处铸地）' },

  // ── mint detail page additions ───────────────────────────────────────────
  'mintDetail.notYetEstablished': { en: 'Not yet established', zh: '尚未确定' },
  'mintDetail.noGeolocation': {
    en: 'Geolocation not yet established for this mint town.',
    zh: '该铸地的地理位置尚未确定。',
  },
  'mintDetail.noEnglishDescription': { en: 'No English description recorded yet.', zh: '暂无英文描述。' },
  'mintDetail.noDescription': {
    en: 'No description recorded yet for this mint town.',
    zh: '该铸地暂无描述。',
  },
  'mintDetail.issueDistribution.title': { en: 'Issued Coin Distribution', zh: '钱币流布' },
  'mintDetail.issueDistribution.noFindspots': {
    en: 'No findspot records linked to this mint in the current database.',
    zh: '数据库中暂无与该铸地关联的出土记录。',
  },
  'mintDetail.citationLabel': { en: 'Citation:', zh: '引用：' },

  // ── mint placeholder checklist ───────────────────────────────────────────
  'mintDetail.placeholder.geolocation': { en: 'Geolocation established', zh: '已确定地理位置' },
  'mintDetail.placeholder.description': { en: 'Site description', zh: '遗址描述' },
  'mintDetail.placeholder.images': { en: 'Maps & site images', zh: '地图与遗址图片' },
  'mintDetail.placeholder.recordInPrep': { en: 'Record in preparation', zh: '记录编制中' },
  'mintDetail.placeholder.note': {
    en: 'This entry is a placeholder. Content will be added progressively.',
    zh: '此条目为占位记录，内容将逐步完善。',
  },
  'mintDetail.placeholder.toBeAdded': { en: 'To be added', zh: '待补充' },
  'mintDetail.placeholder.completed': { en: 'Completed', zh: '已完成' },
  'mintDetail.placeholder.noneYet': { en: 'None yet', zh: '暂无' },

  // ── coin type detail page additions ──────────────────────────────────────
  'coinTypeDetail.table.site': { en: 'Site', zh: '遗址' },
  'coinTypeDetail.table.province': { en: 'Province', zh: '省份' },
  'coinTypeDetail.table.quantity': { en: 'Quantity', zh: '数量' },

  // ── sources page ──────────────────────────────────────────────────────────
  'sources.title': { en: 'Sources', zh: '文献来源' },
  'sources.summary': {
    en: '{sources} catalogued sources, {links} linked citations across sites, contexts, finds, and museum specimens.',
    zh: '共收录 {sources} 条文献、{links} 条引用，涵盖遗址、出土单位、出土记录与馆藏标本。',
  },
  'sources.searchPlaceholder': {
    en: 'Search by code, author, title, publication, or citation text…',
    zh: '按编号、作者、标题、出版信息或引文内容搜索…',
  },
  'sources.countAll': { en: '{count} sources', zh: '共 {count} 条文献' },
  'sources.countFiltered': { en: '{filtered} of {total} sources', zh: '{total} 条中的 {filtered} 条文献' },
  'sources.pageOf': { en: 'page {page} of {total}', zh: '第 {page} / {total} 页' },
  'sources.noneYet': { en: 'No sources catalogued yet.', zh: '暂无文献记录。' },
  'sources.noMatches': { en: 'No sources match this search.', zh: '没有符合搜索条件的文献。' },
  'sources.citedBy': { en: 'Cited by ({count})', zh: '被引用次数（{count}）' },
  'sources.noLinkedRecords': { en: 'No linked records yet.', zh: '暂无关联记录。' },
  'sources.missingTarget': { en: '{label} (missing)', zh: '{label}（缺失）' },
  'sources.notFound': { en: 'Source not found.', zh: '未找到该文献。' },
  'sources.legacyReferences': { en: 'Legacy / unlinked references', zh: '旧版／未关联引用' },
} as const

export type DictionaryKey = keyof typeof DICTIONARY
