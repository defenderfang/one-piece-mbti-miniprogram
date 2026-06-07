# 海贼王 MBTI 人格测试 · 微信小程序

8 道选择题，根据 MBTI 四维度匹配《海贼王》角色。

## 本地运行

1. 安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 打开开发者工具 → **导入项目**
3. 目录选择本文件夹：`one-piece-mbti-miniprogram`
4. AppID：
   - 正式上架：填写你在 [微信公众平台](https://mp.weixin.qq.com/) 注册的小程序 AppID
   - 仅本地体验：选 **测试号** 或 **游客模式**（`project.config.json` 里默认为 `touristappid`）
5. 点击 **编译** → 在模拟器或真机预览中测试

## 页面结构

| 页面 | 说明 |
|------|------|
| `pages/welcome` | 首页介绍与开始测试 |
| `pages/quiz` | 8 道题逐题作答 |
| `pages/result` | 人格类型 + 角色结果 + 分享 |

## 发布上线

1. 注册小程序账号（个人 / 企业）并完成认证（按类目要求）
2. 在开发者工具 **详情 → 本地设置** 中确认 AppID 已改为你的正式 AppID
3. **上传** 代码 → 登录 [微信公众平台](https://mp.weixin.qq.com/) → **版本管理** → 提交审核 → 发布

## 分享

- 结果页按钮 **分享给好友** 使用 `open-type="share"`
- 各页已配置 `onShareAppMessage`，好友点击会进入首页重新测试

## 说明

角色与 MBTI 的对应为趣味解读，仅供娱乐，非《海贼王》官方设定。
