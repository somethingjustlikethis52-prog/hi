# 部署指南 - AI Santa Videos

## 步骤 1：推送代码到 GitHub

```bash
cd /Users/maviskwan/santa-video-store
git add .
git commit -m "feat: add refund policy, contact page, and fix build errors"
git push origin main
```

## 步骤 2：部署到 Vercel

### 方法 A：通过 Vercel 网站（推荐）

1. 访问 https://vercel.com
2. 用 GitHub 账号登录
3. 点击 "Add New Project"
4. 选择你的 GitHub 仓库 `hi`
5. Vercel 会自动检测 Next.js 项目
6. 点击 "Deploy"

**环境变量配置：**
在 Vercel 项目设置中添加以下环境变量：
- `DATABASE_URL` - 数据库路径（可选，默认使用本地 SQLite）
- `WAFFO_ENVIRONMENT` - `prod` 或 `dev`
- `WAFFO_STORE_ID` - Waffo 商店 ID
- `WAFFO_MERCHANT_ID` - Waffo 商户 ID
- `WAFFO_PRIVATE_KEY` - Waffo 私钥
- `ADMIN_PASSWORD` - 管理员密码
- `NEXT_PUBLIC_BASE_URL` - 你的 Vercel 部署 URL

### 方法 B：通过 Vercel CLI

```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署
vercel --prod
```

## 步骤 3：更新域名

部署后你会得到一个 `.vercel.app` 的永久 URL，例如：
`https://your-project-name.vercel.app`

把这个 URL 提交给审核员即可。

## 步骤 4：截图准备

审核员要求提供以下页面的截图：

1. **首页** - `/`
2. **定价页** - `/pricing`
3. **下单表单** - `/` (滚动到 Order Form 部分)
4. **服务条款** - `/terms`
5. **隐私政策** - `/privacy`
6. **退款政策** - `/refund`
7. **客服联系方式** - `/contact`
8. **AI 内容政策** - `/aup`

## 快速截图方法

1. 部署完成后，打开网站
2. 访问每个页面
3. 使用浏览器截图功能 (Cmd+Shift+3 或 Cmd+Shift+4)
4. 保存截图用于提交

## 文件清单

✅ 已完成的页面：
- [x] 首页 (带导航栏)
- [x] 定价页
- [x] 联系页
- [x] 服务条款
- [x] 隐私政策
- [x] 退款政策 (新增)
- [x] AI 内容政策
- [x] 关于我们

✅ 技术修复：
- [x] 修复 admin 页面构建错误
- [x] 修复 webhook 类型错误
- [x] 添加导航栏
- [x] 添加退款政策页面
- [x] 添加联系客服页面
