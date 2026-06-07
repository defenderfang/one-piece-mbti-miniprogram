const QUESTIONS = [
  {
    text: "刚登上陌生岛屿，你通常会——",
    options: [
      { label: "立刻找当地人打听情报，和谁都聊得起来", axis: "E" },
      { label: "先独自观察环境，再决定要不要接触他人", axis: "I" },
    ],
  },
  {
    text: "解读历史正文（Poneglyph）时，你更依赖——",
    options: [
      { label: "已知的文献、地图和确凿的证据", axis: "S" },
      { label: "图案背后的象征、联想与多种可能性", axis: "N" },
    ],
  },
  {
    text: "伙伴为了救你违反了船规，你会——",
    options: [
      { label: "先冷静分析对错与后果，再谈感情", axis: "T" },
      { label: "先感谢这份心意，再一起商量怎么办", axis: "F" },
    ],
  },
  {
    text: "出航前，你更喜欢——",
    options: [
      { label: "列好航线、补给清单，按计划推进", axis: "J" },
      { label: "大致有个方向，路上随机应变", axis: "P" },
    ],
  },
  {
    text: "宴会上的你更像——",
    options: [
      { label: "带动气氛，和很多人一起唱歌大笑", axis: "E" },
      { label: "和两三个知己深聊，或安静享受美食", axis: "I" },
    ],
  },
  {
    text: "面对「传说中的宝藏」，你更相信——",
    options: [
      { label: "亲眼所见、亲手摸到的真实", axis: "S" },
      { label: "世代流传的信念与未来的意义", axis: "N" },
    ],
  },
  {
    text: "两个伙伴激烈争吵，你会——",
    options: [
      { label: "指出谁逻辑不对、怎样解决最有效", axis: "T" },
      { label: "先安抚情绪，让大家重新团结", axis: "F" },
    ],
  },
  {
    text: "面对四皇级别的强敌，你的心态更接近——",
    options: [
      { label: "按既定战略执行，步步为营", axis: "J" },
      { label: "临场发挥，相信直觉与临场爆发", axis: "P" },
    ],
  },
];

const CHARACTERS = {
  INTJ: {
    name: "妮可·罗宾",
    crew: "草帽海贼团 · 考古学家",
    traits: ["深沉", "博学", "独立"],
    desc: "你像罗宾一样冷静而深邃，善于在混乱中看清本质。你不爱张扬，却拥有支撑团队的关键智慧。",
  },
  INTP: {
    name: "特拉法尔加·罗",
    crew: "红心海贼团 · 船长",
    traits: ["理性", "布局", "冷静"],
    desc: "你与罗相似：逻辑清晰、计划周密，表面冷淡，内心却有明确的信念与底线。",
  },
  ENTJ: {
    name: "波雅·汉库克",
    crew: "九蛇海贼团 · 船长",
    traits: ["强势", "领袖", "决断"],
    desc: "你具备汉库克的领袖气场：目标明确、执行力强，对认定的人会付出全部忠诚。",
  },
  ENTP: {
    name: "乌索普",
    crew: "草帽海贼团 · 狙击手",
    traits: ["机智", "脑洞", "应变"],
    desc: "你像乌索普一样点子多，危机时刻总能想出离谱却有效的办法，创意就是你的恶魔果实。",
  },
  INFJ: {
    name: "甚平",
    crew: "草帽海贼团 · 舵手",
    traits: ["仁义", "洞察", "稳重"],
    desc: "你与甚平一样重情重义，善于在冲突中调和，是团队里的「精神压舱石」。",
  },
  INFP: {
    name: "乔巴",
    crew: "草帽海贼团 · 船医",
    traits: ["温柔", "敏感", "治愈"],
    desc: "你拥有乔巴般的赤子之心：善良、细腻，内心的勇气会在最需要时闪耀。",
  },
  ENFJ: {
    name: "萨博",
    crew: "革命军 · 参谋总长",
    traits: ["理想", "凝聚", "担当"],
    desc: "你像萨博一样胸怀理想，善于点燃他人的信念，是天生的「革命火种」。",
  },
  ENFP: {
    name: "蒙奇·D·路飞",
    crew: "草帽海贼团 · 船长",
    traits: ["自由", "热血", "感染"],
    desc: "你就是路飞本路：单纯、执着，把「伙伴」看得比一切都重，是行走的太阳。",
  },
  ISTJ: {
    name: "罗罗诺亚·索隆",
    crew: "草帽海贼团 · 剑士",
    traits: ["坚毅", "自律", "可靠"],
    desc: "你与索隆一样沉默可靠：话不多，承诺必达，是团队最稳的刀刃。",
  },
  ISFJ: {
    name: "娜美",
    crew: "草帽海贼团 · 航海士",
    traits: ["细致", "守护", "务实"],
    desc: "你像娜美一样务实而细腻，把伙伴护在最深处，是团队的「天气管理者」。",
  },
  ESTJ: {
    name: "弗兰奇",
    crew: "草帽海贼团 · 船匠",
    traits: ["实干", "豪迈", "组织"],
    desc: "你与弗兰奇一样超级能干，喜欢把想法变成现实，用钢铁般的热情支撑大家。",
  },
  ESFJ: {
    name: "山治",
    crew: "草帽海贼团 · 厨师",
    traits: ["体贴", "礼仪", "奉献"],
    desc: "你像山治一样温柔而讲究，照顾每个人的胃与心，温柔是为守护而燃烧的火焰。",
  },
  ISTP: {
    name: "罗罗诺亚·索隆",
    crew: "草帽海贼团 · 剑士",
    traits: ["酷静", "行动派", "专注"],
    desc: "你是索隆式的行动派：不爱废话，用实力说话，三刀流人生，一刀一事。",
  },
  ISFP: {
    name: "布鲁克",
    crew: "草帽海贼团 · 音乐家",
    traits: ["浪漫", "艺术", "洒脱"],
    desc: "你与布鲁克一样：灵魂里住着音乐与幽默，用艺术与微笑化解黑暗。",
  },
  ESTP: {
    name: "艾斯",
    crew: "白胡子海贼团 · 二番队队长",
    traits: ["冲劲", "义气", "直率"],
    desc: "你像艾斯一样热血直率：敢作敢当，享受当下的战斗与自由。",
  },
  ESFP: {
    name: "波特卡斯·D·艾斯",
    crew: "白胡子海贼团 · 二番队队长",
    traits: ["阳光", "派对", "魅力"],
    desc: "你拥有艾斯般的阳光气场：走到哪都能成为焦点，用最直接的方式表达爱。",
  },
};

function calcType(scores) {
  return (
    (scores.E >= scores.I ? "E" : "I") +
    (scores.S >= scores.N ? "S" : "N") +
    (scores.T >= scores.F ? "T" : "F") +
    (scores.J >= scores.P ? "J" : "P")
  );
}

function getCharacter(type) {
  return CHARACTERS[type] || CHARACTERS.ENFP;
}

function emptyScores() {
  return { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
}

module.exports = {
  QUESTIONS,
  CHARACTERS,
  calcType,
  getCharacter,
  emptyScores,
};
