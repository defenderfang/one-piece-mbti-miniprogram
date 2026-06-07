const { emptyScores } = require("./utils/data.js");

App({
  globalData: {
    scores: emptyScores(),
    questionIndex: 0,
  },
  onLaunch() {},
});
