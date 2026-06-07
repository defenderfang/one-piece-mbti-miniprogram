const { QUESTIONS } = require("../../utils/data.js");

Page({
  data: {
    current: 0,
    total: QUESTIONS.length,
    question: QUESTIONS[0],
    progressPct: 0,
    letters: ["A", "B"],
  },

  onLoad() {
    this.updateView(0);
  },

  updateView(index) {
    const total = QUESTIONS.length;
    const progressPct = Math.round((index / total) * 100);
    this.setData({
      current: index,
      question: QUESTIONS[index],
      progressPct,
    });
  },

  onSelect(e) {
    const axis = e.currentTarget.dataset.axis;
    const app = getApp();
    app.globalData.scores[axis] += 1;

    const next = this.data.current + 1;
    if (next >= QUESTIONS.length) {
      wx.redirectTo({
        url: "/pages/result/result",
      });
      return;
    }

    app.globalData.questionIndex = next;
    this.updateView(next);
  },

  onShareAppMessage() {
    return {
      title: "海贼王 MBTI 航海测试 · 来测测你是哪位海贼",
      path: "/pages/welcome/welcome",
    };
  },
});
