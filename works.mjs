export const groups = ['商业广告','剧情影视','音乐影像','游戏CG与动画'];

const entries = [
 ['phone',0,'手机','tvc广告','手机','手机','暗场里的轮廓光依次揭示金属中框、镜头结构与整机线条。'],
 ['car',0,'纯电超跑','tvc广告','纯电超跑','纯电超跑','从环形灯展厅走向夜间隧道和海岸，围绕银色超跑展开。'],
 ['skincare',0,'护肤广告','tvc广告','护肤广告','护肤广告','以窗边护肤台和日常护肤动作呈现产品质感。'],
 ['balm',0,'润唇膏','tvc广告','润唇膏','润唇膏','将椰子、织物和圆罐编排为一组产品特写。'],
 ['fashion',0,'服装种草','电商/种草','服装种草','服装种草','雨巷、红伞和黑衣龙纹串起竖屏服装影像。'],
 ['tea',0,'茶叶种草','电商/种草','茶叶','茶叶-','从茶园晨光、鲜叶和冲泡细节，过渡到湖畔品饮与瓶装茶展示。'],
 ['lotion',0,'乳液带货','电商/带货','乳液--中文','乳液--中文',null,'中文'],
 ['perfume',0,'香水内容','电商',null,[['中文带货','带货/香水--中文','带货/香水--中文'],['无语言种草','种草/香水--无语言','种草/香水--无语言']]],
 ['serum',0,'精华液种草','电商/种草',null,[['英文版本一','精华液--英文','精华液--英文'],['英文版本二','精华液-英文','精华液-英文']],null,'英文'],
 ['lipstick',0,'口红种草','电商/种草','口红--无语言','口红--无语言',null,'无语言'],
 ['salon',0,'美发沙龙','电商/种草','美发沙龙','美发沙龙'],
 ['boxing',3,'拳击','信息流','拳击','拳击','从科技选人舱切入拳击竞技场的游戏信息流内容。'],
 ['town',3,'游戏《诡异小镇》','信息流','诡异小镇','游戏《诡异小镇》','以马戏团、人偶和小丑构建悬疑的游戏信息流内容。'],
 ['house',1,'《诡厝》','短剧/台剧','诡厝',[['第一集','《诡厝》第一集'],['第二集','《诡厝》第二集']]],
 ['doll',1,'《怪偶屋》','短剧/短剧横屏中文',null,[['第一集','怪偶屋---第一集'],['第二集','怪偶屋--第二集']],null,'中文'],
 ['fox',1,'《狐契》','短剧/短剧横屏中文','狐契',[['第一集','狐契---第一集'],['前传','狐契---前传']],null,'中文'],
 ['sirius',1,'《天狼星》','短剧/短剧横屏出海','天狼星',[['第一集','天狼星-第一集英文'],['第二集','天狼星-第二集英文']],null,'英文'],
 ['you',1,'《我与你》','短剧/短剧横屏出海','我与你',[['第一集','我与你-第一集韩文']],null,'韩文'],
 ['marriage',1,'《老婆背着我结婚了》','短剧/短剧竖屏中文','老婆背着我结婚了',[['第一集','老婆背着我结婚了-第一集'],['第二集','老婆背着我 结婚了-第二集']],null,'中文'],
 ['talent',1,'《什么？我是天才赋能哥？》','短剧/短剧竖屏中文','天才赋能哥',[['第一集','什么？我是天才赋能哥？-第一集'],['第二集','什么？我是天才赋能哥？-第二集']],null,'中文'],
 ['journey',1,'《到此一游》','短片','到此一游','到此一游','从观景车厢穿过瀑布之门，进入武侠山峰、云上仙宫与霓虹城市。'],
 ['poem',1,'《示儿》','短片','示儿','示儿','以古城、雪夜战壕和海岸等跨时空场景展开诗意叙事。'],
 ['seaside',1,'《海边漫步》','短片','海边漫步','海边漫步','以海湾、阳光和相机串起一段海边叙事。'],
 ['conics',3,'圆锥曲线与哲学','MG动画',null,'圆锥曲线与哲学','以动态标注和几何图解串联圆锥曲线、轨道与光学应用。','中文','MG 动画']
];

export const featured = ['tea','fox','conics'];

export const projectCredits = {
  tea: {
    type:'个人电商视觉练习',
    role:'候宇独立完成，负责从创意、分镜和画面制作到剪辑成片。',
    featured:'独立完成 · 从创意、分镜到剪辑成片'
  },
  fox: {
    role:'使用参考图和 LoRA 统一人物与画风，完成图生视频、修瑕调色与镜头质检。',
    delivery:'整理角色参考卡与画风规范，向后期交付素材、色卡和镜头说明。',
    featured:'人物与画风统一 · 图生视频、修瑕调色和镜头质检'
  }
};

// These captions describe the delivered shots and what to check across cuts.
export const teaBreakdown = [
  {time:4.2, title:'03 · 纱帘打开', note:'白纱和手的运动引出茶园。检查前后镜头的采光方向，以及纱面与手指相接的位置。'},
  {time:10.9, title:'05 · 鲜叶入水', note:'从叶脉特写切到茶叶落入水中。检查叶片在水中是否有清楚的轮廓，气泡和水波能否读出入水动作。'},
  {time:17.9, title:'08 · 茶汤注入', note:'把焦点交给落入杯中的茶汤。检查壶嘴、茶流和杯口的位置是否衔接，茶汤颜色是否稳定。'},
  {time:25, title:'11 · 亭中品饮', note:'画面回到人物和茶杯。检查同一连贯动作里杯口、握姿和视线的位置。'},
  {time:32.1, title:'13 · 湖畔休憩', note:'沿用开头的白纱，再把场景换到湖畔。检查纱帘、藤椅和人物之间的前后关系。'},
  {time:39.7, title:'16 · 茶园远景', note:'用茶垄的走势把视线引向小径，为湖畔的瓶装茶收尾留出节奏。'}
];

export const projectHighlights = {
  phone: '用掠过边框和镜头的轮廓光，把产品的金属材质与结构细节分层呈现。',
  car: '用整车轮廓、座舱和车身特写交替展示造型及材质。',
  fashion: '用龙纹刺绣的特写、红伞与雨巷的环境镜头表现服装细节和国风氛围。',
  tea: '把茶园的晨光、纱帘和人物活动连在一起，用环境氛围引出产品。',
  lotion: '用斜向日光与局部微距突出乳液瓶的泵头、标识和瓶身。',
  perfume: '由人物试香切向金色绸缎上的瓶身特写，用光线和材质营造香气联想。',
  serum: '把蜜桃静物、滴管与上脸动作接在一起，呈现产品质地与使用过程。',
  lipstick: '通过金色光带、外壳旋转与膏体显露，依次交代包装、结构和色彩。',
  salon: '把居家梳头的困扰和进入沙龙的过程串成一段服务情境。',
  journey: '保持观景车厢作为视觉锚点，用窗外变化串联武侠、赛博和幻想场景。',
  house: '以日常照看、民俗仪式和储藏室的异常声响交错推进悬疑。',
  doll: '用旧屋入口、磨损的人偶与偏冷的光线营造悬疑氛围。',
  fox: '将古装人物、烛光室内与云海远景交替组合，建立人物和奇幻环境的关系。',
  sirius: '以异星仪式、角色造型与营火叙事塑造同一世界观。',
  you: '交错呈现相遇、医院和调查段落，在不同空间中逐步揭示悬疑信息。',
  marriage: '在竖屏里结合群聊、婚照与人物反应，把关系冲突交代清楚。',
  talent: '将少年日常、奔赴俱乐部的路途和短暂的冠军意象并置，表现角色的目标。',
  conics: '用曲线、动点、焦点、轨迹与光学示意，把几何关系分步呈现。'
};

export const conicsBreakdown = [
  {time:39, frame:'conics-1.jpg', title:'先看截面如何变化',
    note:'用同一几何示意呈现切面角度与截面形状的关系，给后面的二维曲线建立空间参照。'},
  {time:46, frame:'conics-2.jpg', title:'用动点解释椭圆',
    note:'两个焦点保持可见，随动点变化更新连线与条形图，让观众比较两段距离及总和。'},
  {time:72, frame:'conics-3.jpg', title:'从几何过渡到轨道',
    note:'保留椭圆和焦点，把太阳放到焦点处，再用位置变化和速度提示说明行星运动。'},
  {time:136, frame:'conics-4.jpg', title:'用路径呈现光学应用',
    note:'跟随分色光线与反射路径，观察双镜面如何配合汇聚光线。'}
];

export const projects = entries.map(([id, group, title, folder, assets, videos, description, language, format]) => ({
 id, group, title, description, language, format,
 frames: id === 'fashion' ? ['09','16','21'].map(n => '检查/电商新增/服装/' + n + '.jpg')
   : id === 'tea' ? ['08','16','24'].map(n => '检查/电商新增/茶叶/' + n + '.jpg') : [],
 episodes: (typeof videos === 'string' ? [['成片', videos]] : videos).map(([label, name, collection]) => ({
   label, video: folder + '/' + name + '.mp4',
   assets: collection || assets ? folder + '/' + (collection || assets) + '_图片资产' : null
 }))
}));


export const designGroups = ["品牌与营销视觉","电商与产品视觉","IP与概念设计","文字设计"];
export const designCollections = [
  {id:'lemon', legacyId:'amantou', group:0, folder:'brand', title:'檬冻 · 品牌设计', cover:13, count:20, excluded:[1,2,6], summary:'品牌标志、色彩与字形规范、包装与物料应用'},
  {id:'uomipet', legacyId:'dolcesole', group:1, folder:'commerce', title:'又宠 · 电商设计', cover:24, count:24, excluded:[2], summary:'中英文字标、猫狗视觉元素与两款产品的电商海报'},
  {id:'yangfugui', group:2, folder:'ip', title:'富贵小羊 · 羊年 IP', cover:16, count:23, excluded:[3], summary:'角色设定、三视图、节日海报、线下场景与周边展示'},
  {id:'type-design', group:3, folder:'type', title:'字形设计合集', cover:13, count:16, summary:'字形结构、笔画变形、字标和标题字实验'}
].map(({count, excluded = [], ...collection}) => {
  const images = Array.from({length:count}, (_, index) => index + 1).filter(number => !excluded.includes(number));
  return {...collection, count:images.length, images};
});

export const designCategoryNotes = [
  "品牌全案、LOGO/VI、品牌主视觉、活动视觉及线下物料。",
  "商品主图、详情页、产品海报、Banner、H5 及社媒推广图。",
  "IP 角色、人物资产、场景概念、道具设定与插画。",
  "字形结构、笔画变形及不同风格的标题字。"
];

// Each frame uses a color sampled from the image edge when the source is not 16:9.
export const designFrameColors = {
  brand: ["#ffffff","#bee481","#ffffff","#bee481","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#ffffff","#fcfcfc","#ffffff","#0e2023","#ffffff","#fefefe","#181818"],
  type: ["#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000","#000000"]
};

// Vertical framing of the edge-to-edge previews, indexed by original image number.
export const designCropPositions = {
  commerce: [50,50,24,41,23,50,18,50,0,44,50,82,8,54,66,28,50,50,50,51,7,50,49,48],
  ip: [28,10,19,50,27,50,10,42,16,49,18,45,24,46,64,55,50,52,50,33,40,25,31]
};
