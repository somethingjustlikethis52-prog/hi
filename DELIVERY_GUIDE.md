# 🎅 手动交付流程指南

## 当客户下单后

### 步骤 1：查看订单
打开 http://localhost:3000/admin
看到新订单，记录：
- 小朋友姓名
- 年龄
- 今年做得好的事
- 宠物/愿望（如有）
- 家长邮箱
- 语言（默认英文）

### 步骤 2：生成 Santa 语音

**用 ElevenLabs 或 ChatGPT + 语音工具**

**Prompt 模板（英文）：**
```
You are Santa Claus. Record a warm, jolly message for a child named [CHILD_NAME] who is [AGE] years old.

This year, they did something amazing: [ACHIEVEMENT].

[Optional: They also have a pet named [PET] / Their Christmas wish is [WISH].]

Tell them:
1. You're proud of them
2. They're on the Nice List
3. Santa loves them and believes in them
4. Merry Christmas!

Keep it 30-60 seconds. Warm, magical, encouraging tone.
```

**示例（Emma, 7岁, 学会了骑车）：**
```
Ho ho ho! Hello Emma! 

Santa here, calling you all the way from the North Pole! 

I'm so proud of you this year. I heard you learned to ride a bike — that's amazing! You were so brave and kept trying even when it was hard. That's exactly what Christmas is about!

Because of your wonderful heart and all your hard work, I'm happy to tell you that you're definitely on my Nice List this year! 

I believe in you, Emma. Keep being kind, keep being brave, and keep trying new things.

Merry Christmas, sweet Emma! See you on Christmas Eve!

Ho ho ho!
```

### 步骤 3：生成视频

**选项 A：用 AI 视频工具**
- HeyGen: https://www.heygen.com
- Synthesia: https://www.synthesia.io
- D-ID: https://www.d-id.com

上传 Santa 图片 + 语音 → 生成视频

**选项 B：简单方法（推荐试水）**
- 用 Santa 静态图片 + 语音 → 做成"音频卡片"
- 或者用 Canva 做个简单动画

### 步骤 4：上传视频

**免费选项：**
- Google Drive（分享链接）
- Dropbox（分享链接）
- YouTube（设为不公开）

拿到下载链接。

### 步骤 5：发邮件给客户

**邮件模板：**
```
Subject: 🎅 Your Personalized Santa Video is Ready!

Hi [Parent Name],

Thank you for ordering a personalized Santa video for [Child Name]!

Your video is ready: [VIDEO_DOWNLOAD_LINK]

[Optional: The video will be available for 30 days. Please download it soon!]

We hope [Child Name] loves their special message from Santa! 

If you have any questions or need anything, just reply to this email.

Merry Christmas! 🎄

The AI Santa Videos Team
```

### 步骤 6：更新订单状态

在 admin 页面把订单状态改为 "delivered"

---

## ⏱️ 每单耗时

- 生成语音：5 分钟
- 生成视频：5-10 分钟
- 上传 + 发邮件：5 分钟
- **总计：15-20 分钟/单**

## 💡 批量处理技巧

积累 3-5 单后一起处理，效率更高。

---

## 📊 定价建议

- 基础价：$19 USD
- 成本（ElevenLabs + 视频工具）：约 $2-5/单
- 利润：$14-17/单

**目标 1000 HKD/月 ≈ $130 USD ≈ 7-10 单**

---

## 🚀 升级到自动化

当你每月有 20+ 单时，花 2 小时设置自动化：
- ElevenLabs API → 自动生成语音
- ffmpeg → 自动合成视频
- Resend → 自动发邮件

这样每单只需 1-2 分钟。
