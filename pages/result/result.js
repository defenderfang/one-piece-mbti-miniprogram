const { calcType, getCharacter } = require("../../utils/data.js");

Page({
  data: {
    type: "",
    character: {},
    dimensions: [],
  },

  onLoad() {
    const app = getApp();
    const scores = app.globalData.scores || {};
    const total =
      scores.E +
      scores.I +
      scores.S +
      scores.N +
      scores.T +
      scores.F +
      scores.J +
      scores.P;
    if (total === 0) {
      wx.reLaunch({ url: "/pages/welcome/welcome" });
      return;
    }
    const type = calcType(scores);
    const character = getCharacter(type);

    const dimensions = [
      { label: "E / I", value: scores.E >= scores.I ? "E" : "I" },
      { label: "S / N", value: scores.S >= scores.N ? "S" : "N" },
      { label: "T / F", value: scores.T >= scores.F ? "T" : "F" },
      { label: "J / P", value: scores.J >= scores.P ? "J" : "P" },
    ];

    this.setData({ type, character, dimensions });
  },

  onRetry() {
    wx.reLaunch({
      url: "/pages/welcome/welcome",
    });
  },

  onShareAppMessage() {
    const { type, character } = this.data;
    return {
      title: `我是 ${type} · ${character.name}！海贼王 MBTI 测试`,
      path: "/pages/welcome/welcome",
    };
  },
});
