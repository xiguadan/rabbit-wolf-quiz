/**
 * 《兔系还是狼系？· 双生相处图鉴》
 * 精简一行内选项版：10 道日常情境题 + 四维计分 + 6 档兔狼光谱图鉴
 */

window.RW_DATA = {
  dimensions: [
    { key: 'care', title: '关照方式', leftLabel: '情绪安抚', rightLabel: '行动护航' },
    { key: 'boundary', title: '边界习惯', leftLabel: '亲密贴贴', rightLabel: '领地分寸' },
    { key: 'express', title: '表达节奏', leftLabel: '温柔试探', rightLabel: '直球坦率' },
    { key: 'recover', title: '恢复方式', leftLabel: '抱团倾诉', rightLabel: '独处回血' }
  ],

  questions: [
    {
      id: 1,
      tag: '01 / 陌生聚会',
      scene: '推门进入一场大多是陌生人的聚会，你第一时间的自然状态是？',
      options: [
        { label: 'A', text: '紧贴熟人坐下，等别人来搭话', scores: { care: -1, boundary: -2, express: -2, recover: -1 }, wolf: -2 },
        { label: 'B', text: '找个安静角落，礼貌微笑不硬聊', scores: { care: 0, boundary: 2, express: 0, recover: 2 }, wolf: 2 },
        { label: 'C', text: '顺手帮忙倒水，怕有人被冷落', scores: { care: -2, boundary: -1, express: 1, recover: -1 }, wolf: -1 },
        { label: 'D', text: '只挑气场合拍的一两人深聊', scores: { care: 1, boundary: 2, express: 2, recover: 1 }, wolf: 2 }
      ]
    },
    {
      id: 2,
      tag: '02 / 突发大雨',
      scene: '约好短途出游却突降大雨，行程全乱、对方很自责。你会？',
      options: [
        { label: 'A', text: '先抱抱安慰，陪 ta 窝咖啡馆听雨', scores: { care: -2, boundary: -1, express: 0, recover: -1 }, wolf: -2 },
        { label: 'B', text: '火速定好室内方案，直接接管安排', scores: { care: 2, boundary: 1, express: 2, recover: 1 }, wolf: 2 },
        { label: 'C', text: '嘴上说没事，心里有点小失落', scores: { care: -2, boundary: -1, express: -2, recover: -1 }, wolf: -2 },
        { label: 'D', text: '利落给两个备选，商量完立刻行动', scores: { care: 2, boundary: 2, express: 2, recover: 1 }, wolf: 2 }
      ]
    },
    {
      id: 3,
      tag: '03 / 边界试探',
      scene: '一位熟人总爱替你做决定，还随口评价你的生活习惯。你会？',
      options: [
        { label: 'A', text: '当场划清界限：这件事我自己定', scores: { care: 1, boundary: 2, express: 2, recover: 1 }, wolf: 2 },
        { label: 'B', text: '怕僵场先笑过去，回家再郁闷', scores: { care: -2, boundary: -2, express: -2, recover: -1 }, wolf: -2 },
        { label: 'C', text: '表面不争辩，心里默默拉远距离', scores: { care: 0, boundary: 2, express: -2, recover: 2 }, wolf: 1 },
        { label: 'D', text: '半开玩笑挡回去，温和提醒对方', scores: { care: -1, boundary: 1, express: 0, recover: 0 }, wolf: 0 }
      ]
    },
    {
      id: 4,
      tag: '04 / 消息敷衍',
      scene: '兴冲冲发了一大段分享，对方半天才简短回一句“哈哈好”。你？',
      options: [
        { label: 'A', text: '瞬间失落，怀疑自己话太多惹人烦', scores: { care: -2, boundary: -2, express: -2, recover: -2 }, wolf: -2 },
        { label: 'B', text: '直接撒娇追问：你是不是没认真看', scores: { care: -1, boundary: -2, express: 2, recover: -1 }, wolf: -1 },
        { label: 'C', text: '觉得对方在忙，收起手机做自己的事', scores: { care: 1, boundary: 2, express: 0, recover: 2 }, wolf: 2 },
        { label: 'D', text: '默默记账，敷衍几次就不再主动', scores: { care: 1, boundary: 2, express: -1, recover: 2 }, wolf: 2 }
      ]
    },
    {
      id: 5,
      tag: '05 / 深夜低谷',
      scene: '累到电量归零的深夜，情绪突然跌到谷底。此时你最想？',
      options: [
        { label: 'A', text: '找亲近的人连麦吐槽，听一句我在', scores: { care: -2, boundary: -2, express: 1, recover: -2 }, wolf: -2 },
        { label: 'B', text: '开启免打扰，自己躲回被窝放空', scores: { care: 0, boundary: 2, express: -2, recover: 2 }, wolf: 2 },
        { label: 'C', text: '很想被抱抱，但不好意思主动开口', scores: { care: -2, boundary: -1, express: -2, recover: -1 }, wolf: -1 },
        { label: 'D', text: '自己复盘理清思路，稳住了再说', scores: { care: 2, boundary: 2, express: 0, recover: 2 }, wolf: 2 }
      ]
    },
    {
      id: 6,
      tag: '06 / 护短时刻',
      scene: '看到你在乎的人被人阴阳怪气或欺负了，你的本能反应是？',
      options: [
        { label: 'A', text: '气场全开，毫不客气当场怼回去', scores: { care: 2, boundary: 1, express: 2, recover: 1 }, wolf: 2 },
        { label: 'B', text: '立刻把人护到身后，先轻声顺毛', scores: { care: -2, boundary: -1, express: 0, recover: -1 }, wolf: -1 },
        { label: 'C', text: '用一两句冷静狠话，体面反击回去', scores: { care: 2, boundary: 2, express: 2, recover: 1 }, wolf: 2 },
        { label: 'D', text: '心里有点紧张，但坚定站 ta 身旁', scores: { care: -2, boundary: -1, express: -1, recover: -1 }, wolf: -1 }
      ]
    },
    {
      id: 7,
      tag: '07 / 联系频率',
      scene: '在一段舒服的亲密关系里，你最享受的日常联系节奏是？',
      options: [
        { label: 'A', text: '随时随地报备，看见朵云都想拍给 ta', scores: { care: -2, boundary: -2, express: 2, recover: -2 }, wolf: -2 },
        { label: 'B', text: '平时各自专注，见面时百分百在线', scores: { care: 1, boundary: 2, express: 0, recover: 2 }, wolf: 2 },
        { label: 'C', text: '白天各自忙碌，睡前留一段专属聊天', scores: { care: -1, boundary: 0, express: 0, recover: -1 }, wolf: 0 },
        { label: 'D', text: '嘴上说不用常聊，收到消息立刻开心', scores: { care: 0, boundary: 1, express: -2, recover: 0 }, wolf: 1 }
      ]
    },
    {
      id: 8,
      tag: '08 / 表达喜欢',
      scene: '当你非常喜欢或欣赏一个人时，你最容易露出的信号是？',
      options: [
        { label: 'A', text: '完全藏不住，疯狂夸夸加小惊喜', scores: { care: -2, boundary: -2, express: 2, recover: -1 }, wolf: -2 },
        { label: 'B', text: '不爱说情话，直接用行动帮 ta 搞定', scores: { care: 2, boundary: 1, express: -1, recover: 1 }, wolf: 2 },
        { label: 'C', text: '对外高冷，唯独在 ta 面前变柔软', scores: { care: 1, boundary: 1, express: -2, recover: 1 }, wolf: 1 },
        { label: 'D', text: '大方直球出击，想见就直接约', scores: { care: 1, boundary: 0, express: 2, recover: 0 }, wolf: 1 }
      ]
    },
    {
      id: 9,
      tag: '09 / 吵架破冰',
      scene: '和亲近的人起了小争执，气氛冷下来。你通常会怎么破冰？',
      options: [
        { label: 'A', text: '受不了冷战，过会儿就先软下来哄', scores: { care: -2, boundary: -2, express: -1, recover: -2 }, wolf: -2 },
        { label: 'B', text: '先各自冷静半小时，理智后再复盘', scores: { care: 2, boundary: 2, express: 1, recover: 2 }, wolf: 2 },
        { label: 'C', text: '对事不对人，没错绝不违心低头', scores: { care: 1, boundary: 2, express: 2, recover: 1 }, wolf: 2 },
        { label: 'D', text: '发个可爱表情包，悄悄给个台阶下', scores: { care: -2, boundary: -1, express: -1, recover: -1 }, wolf: -1 }
      ]
    },
    {
      id: 10,
      tag: '10 / 理想相处',
      scene: '哪一句最接近你心底最向往的相处状态？',
      options: [
        { label: 'A', text: '偏爱明目张胆，情绪永远有人接住', scores: { care: -2, boundary: -2, express: 0, recover: -2 }, wolf: -2 },
        { label: 'B', text: '势均力敌不内耗，有事能并肩抗风', scores: { care: 2, boundary: 2, express: 2, recover: 2 }, wolf: 2 },
        { label: 'C', text: '外表软萌好相处，心里各有清晰底线', scores: { care: 0, boundary: 1, express: 1, recover: 0 }, wolf: 0 },
        { label: 'D', text: '外人面前克制，关上门只对你柔软', scores: { care: 0, boundary: 0, express: -2, recover: 0 }, wolf: 1 }
      ]
    }
  ],

  archetypes: [
    {
      id: 'lop_bunny',
      name: '垂耳奶兔',
      badge: '高纯度兔系',
      english: 'LOP-EARED BUNNY',
      side: 'rabbit',
      spriteCol: 0,
      spriteRow: 0,
      targetWolf: 14,
      vector: [18, 18, 36, 16],
      tagline: '软糯赤诚，把满格温柔都留给在意的人',
      keywords: ['情绪感知力', '高频贴贴', '治愈系软萌'],
      story: '你是天生带着暖绒气息的垂耳奶兔。你的世界很看重“被回应”与“被珍视”，只要对方释放一点善意，你就会捧出满满的真诚与分享欲。和你在一起，日常里最普通的小事都会变得毛茸茸、很安心。',
      strengths: [
        '极高的情绪共情力，总能第一时间察觉身边人的低落并给出温暖安抚。',
        '真诚不设防，喜欢就坦荡表达，能给关系源源不断的情绪价值。',
        '自带松弛可爱的氛围感，让你爱的人觉得“被需要”特别幸福。'
      ],
      drains: [
        '最怕忽冷忽热和敷衍冷暴力，对方一句冷淡回应就能让你内耗一整晚。',
        '太怕破坏关系和谐，常常把委屈咽回肚子里去迁就别人。'
      ],
      careNeeded: [
        '需要明确、及时的安全感反馈——忙前提前说一声，回来给个大大的回应。',
        '当你悄悄安静下来时，其实是在等一句温柔的“怎么啦，说给我听听”。'
      ],
      companions: [
        { name: '雾林银狼', reason: '沉稳专一又有行动力，能稳稳兜住你的敏感。' },
        { name: '狼壳兔心', reason: '外冷内热的反差搭子，只有你能轻松融化 ta。' }
      ],
      tip: '这周试着练习一次“先照顾自己”：遇到不舒服的小事，温和但坚定地说出你的真实想法。'
    },
    {
      id: 'meadow_hare',
      name: '林间野兔',
      badge: '轻敏兔系',
      english: 'MEADOW HARE',
      side: 'rabbit',
      spriteCol: 1,
      spriteRow: 0,
      targetWolf: 32,
      vector: [30, 58, 30, 56],
      tagline: '外表软萌好相处，心里住着一片自由草地',
      keywords: ['温柔有分寸', '慢热敏锐', '需要呼吸感'],
      story: '你像清晨跃过草地的林间野兔，乍看温和灵动、毫无攻击性，但其实骨子里有着极敏锐的直觉与领地感。你喜欢真诚的亲近，但一旦感觉到被过度掌控或催促，就会本能地往后轻轻跳开一步。',
      strengths: [
        '兼具兔系的细腻体贴与恰到好处的分寸感，相处温暖又无压迫感。',
        '观察力极强，能看穿场面话背后的真实情绪，特别懂事贴心。',
        '懂得给自己留白，独处时也能把生活经营得有声有色。'
      ],
      drains: [
        '最怕没有边界感的追问、情绪勒索，以及让人喘不过气的高压社交。',
        '心里有很多想法，却因为怕说错话憋着不说，容易被误解。'
      ],
      careNeeded: [
        '需要对方尊重你的慢热节奏，给你信任和自由奔跑的留白空间。',
        '沟通时语气柔和、不带评判，会让你更愿意敞开心扉。'
      ],
      companions: [
        { name: '狼壳兔心', reason: '彼此都懂分寸又藏着温柔，相处轻松不内耗。' },
        { name: '孤峰雪狼', reason: '边界感高度契合，互相尊重独立空间。' }
      ],
      tip: '电量不足想躲回草丛喘口气时，直接说“我今晚想静音充会儿电”，不用觉得抱歉。'
    },
    {
      id: 'moon_bunny',
      name: '兔壳狼心',
      badge: '反差双生 · 60%兔',
      english: 'RABBIT SHELL · WOLF HEART',
      side: 'rabbit',
      spriteCol: 2,
      spriteRow: 0,
      targetWolf: 44,
      vector: [56, 56, 72, 46],
      tagline: '平时软萌好说话，关键时刻最护短也最果决',
      keywords: ['反差魅力', '外软内刚', '超护短'],
      story: '你是自带迷人反差感的“兔壳狼心”！日常相处里你温柔可爱、笑眼弯弯，大家总觉得你好脾气好拿捏；可一旦触碰到底线，或者你保护的人受了委屈，你体内的狼性会瞬间觉醒——逻辑清晰、果断飒爽、绝不退让。',
      strengths: [
        '平时亲和力满满，遇事又能立刻切到冷静靠谱模式，安全感拉满。',
        '超级护短讲义气，是朋友眼里最值得信赖的“隐形靠山”。',
        '既懂人情世故，又守得住原则底线，不轻易被情绪带偏。'
      ],
      drains: [
        '最反感被人把“好脾气”当成“好欺负”，发现对方得寸进尺会瞬间下头。',
        '习惯在大家面前撑起温柔又靠谱的样子，偶尔会默默透支。'
      ],
      careNeeded: [
        '需要一个既欣赏你的可爱、也真正尊重你主见和锋芒的伙伴。',
        '在你切换成“坚强模式”时，有人看穿你的逞强说“这次换我来扛”。'
      ],
      companions: [
        { name: '雾林银狼', reason: '势均力敌又互相护短，两个靠谱灵魂的顶级默契。' },
        { name: '垂耳奶兔', reason: '纯粹依赖能激发你的保护欲，彼此治愈。' }
      ],
      tip: '本周允许自己不用事事周全，在信任的人面前偶尔任性提一个小要求吧。'
    },
    {
      id: 'cozy_wolf',
      name: '狼壳兔心',
      badge: '反差双生 · 60%狼',
      english: 'WOLF SHELL · RABBIT HEART',
      side: 'wolf',
      spriteCol: 0,
      spriteRow: 1,
      targetWolf: 58,
      vector: [44, 52, 24, 58],
      tagline: '初见清冷有距离，熟了之后是最粘人的傲娇鬼',
      keywords: ['外冷内热', '慢热专一', '反差软糯'],
      story: '你是典型的“狼壳兔心”！面对陌生人时自带一层清冷酷感，话不多、眼神克制；可只有真正走进你领地的人才知道，你关上门后有多细腻、多嘴硬心软，甚至会悄悄期待对方的一句夸夸。',
      strengths: [
        '极度重情且专一，一旦认定就会把全部柔软都只给对方。',
        '外人面前冷静体面，能给关系带来很强的“独一份偏爱”。',
        '心思极其细腻，总能记住对方不经意提过的小喜好。'
      ],
      drains: [
        '最怕明明心里很在意，却因为嘴硬或不好意思表达导致误会。',
        '讨厌肤浅客套和试探，觉得不够真诚就会立刻缩回冷酷外壳。'
      ],
      careNeeded: [
        '需要对方多一点耐心穿过你的“初始冷淡期”，看懂你的别扭关心。',
        '被坚定选择和直接偏爱时，你会迅速卸下所有防备。'
      ],
      companions: [
        { name: '垂耳奶兔', reason: '直球暖意能轻松融化你的高冷外壳，让你安心变柔软。' },
        { name: '林间野兔', reason: '同样慢热细腻，懂你未说出口的潜台词。' }
      ],
      tip: '下次心里很想念时，试着把“还行吧”换成“我今天其实挺想你的”。'
    },
    {
      id: 'silver_wolf',
      name: '雾林银狼',
      badge: '沉稳狼系',
      english: 'SILVER MIST WOLF',
      side: 'wolf',
      spriteCol: 1,
      spriteRow: 1,
      targetWolf: 78,
      vector: [82, 68, 66, 72],
      tagline: '话不多说，但风雨来时永远站在你身前',
      keywords: ['行动派守护', '情绪稳定', '靠谱兜底'],
      story: '你像晨雾森林中从容穿行的银狼，情绪稳定、目光笃定。你不爱把关心挂在嘴边，却习惯用实打实的行动替在乎的人扫清障碍；你珍惜彼此的独立，也会在关键时刻成为最稳固的靠山。',
      strengths: [
        '顶级的“定心丸”体质，遇事不慌不乱，总能迅速给出靠谱方案。',
        '承诺极有分量，说到做到，能给身边人踏实的长期安全感。',
        '护短且大度，不计较鸡毛蒜皮，精力都花在重要的人和事上。'
      ],
      drains: [
        '最怕反复情绪拉扯、话只说一半让你猜，以及无端试探。',
        '习惯自己扛下所有压力，很少求助，久而久之容易默默透支。'
      ],
      careNeeded: [
        '需要坦诚、直接、少弯弯绕绕的沟通，以及对你付出的真诚看见。',
        '偶尔也需要有人拍拍你的肩膀，允许你卸下“强者”角色歇一歇。'
      ],
      companions: [
        { name: '垂耳奶兔', reason: '柔软治愈能温暖你的克制，你的稳重正好守护 ta。' },
        { name: '兔壳狼心', reason: '默契极高的强强组合，既能玩一起也能并肩抗风。' }
      ],
      tip: '下次帮在意的人解决难题前，先花 30 秒顺着对方情绪安慰两句，会显得更温柔。'
    },
    {
      id: 'snow_wolf',
      name: '孤峰雪狼',
      badge: '高纯度狼系',
      english: 'SNOW-PEAK WOLF',
      side: 'wolf',
      spriteCol: 2,
      spriteRow: 1,
      targetWolf: 92,
      vector: [80, 90, 82, 88],
      tagline: '清醒独立，把边界感活成最迷人的气场',
      keywords: ['高边界感', '直球清醒', '独立领地'],
      story: '你是站在雪峰之巅的孤峰雪狼，清醒、利落、自带气场。你清楚自己要什么、底线在哪里，从不靠讨好换取喜欢；你享受高质量的独处，也更欣赏旗鼓相当、互不束缚的成熟关系。',
      strengths: [
        '极度清醒通透，不内耗、不拖泥带水，能一针见血看清问题本质。',
        '边界感极佳，守得住自己的生活秩序，也绝不越界干涉他人。',
        '自我修复能力超强，低谷时靠独处就能迅速重整旗鼓。'
      ],
      drains: [
        '最反感道德绑架、过度黏腻的依赖，以及无逻辑的情绪化指责。',
        '被迫参与低质量、无意义的客套社交，会让你迅速掉电。'
      ],
      careNeeded: [
        '需要高度信任、独立空间，以及能平等对话、共同成长的灵魂同盟。',
        '看似无坚不摧，其实也很珍视那个“不必多言就懂你”的安静陪伴者。'
      ],
      companions: [
        { name: '林间野兔', reason: '清爽不粘腻的舒展组合，懂留白又能温柔互补。' },
        { name: '雾林银狼', reason: '清醒直率、高效同频，绝佳的成长型战友。' }
      ],
      tip: '在非常信任的人面前，试着偶尔展露一点“我今天也有点累”的脆弱，关系会更有温度。'
    }
  ]
};
