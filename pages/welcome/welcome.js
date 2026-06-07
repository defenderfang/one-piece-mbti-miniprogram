const { emptyScores } = require("../../utils/data.js");

Page({
  onStart() {
    const app = getApp();
    app.globalData.scores = emptyScores();
    app.globalData.questionIndex = 0;

    wx.navigateTo({
      url: "/pages/quiz/quiz",
    });
  },

  onShareAppMessage() {
    return {
      title: "海贼王 MBTI 航海测试 · 你是草帽团的谁？",
      path: "/pages/welcome/welcome",
    };
  },
});
