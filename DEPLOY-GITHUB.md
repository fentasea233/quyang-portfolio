# 部署到 GitHub Pages（图文步骤）

本仓库已配好一键部署：**推送到 GitHub 后自动构建并发布**，无需本地手动上传。

## 一、前置准备（只需一次）
1. 注册 GitHub 账号（没有就先去 github.com 注册）。
2. 安装 git：`git --version` 能输出版本即可（macOS 自带）。

## 二、在 GitHub 上建仓库
1. 打开 https://github.com/new
2. **Repository name**：建议 `quyang-portfolio`（可随意，用英文小写+连字符）。
3. 选 **Public**（免费公开）或 Private（私有，发布链接仍需公开页面）。
4. 不要勾选 “Add a README / .gitignore / license”（避免和本地冲突），直接 **Create repository**。
5. 创建后记下仓库地址，形如：`https://github.com/你的用户名/quyang-portfolio.git`

## 三、把本地项目推上去
在**项目根目录**（`quyang-portfolio` 文件夹）打开终端，执行：

```bash
# 1. 初始化 git（首次）
git init
git add -A
git commit -m "init portfolio"

# 2. 关联你的远程仓库（把下面地址换成你的）
git branch -M main
git remote add origin https://github.com/你的用户名/quyang-portfolio.git

# 3. 推送（会要求输入 GitHub 用户名 + Personal Access Token 或密码）
git push -u origin main
```

> 如果第 3 步要求密码：GitHub 已不再支持密码推送，需要创建 token：
> 头像 → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token，
> 勾选 `repo`，复制生成的 `ghp_xxx`，推送时粘贴作为密码即可。

## 四、开启 GitHub Pages（关键，一次）
1. 进入仓库页面 → **Settings**
2. 左侧 **Pages**
3. **Build and deployment** → **Source** 选 **GitHub Actions**（⚠️ 不要选 Branch 模式）
4. 保存后，去仓库 **Actions** 页，会看到 `Deploy to GitHub Pages` 正在运行，等它跑完（绿勾）

## 五、访问网址
部署成功后，访问：
```
https://你的用户名.github.io/quyang-portfolio/
```
之后的每次 `git push` 都会**自动重新构建并上线**（约 1-2 分钟）。

---

## 常见问题

**Q1：网站打不开 / 样式乱了？**
- 确认 Pages 的 Source 是 **GitHub Actions**（不是 Branch）。
- 确认部署的是最新 main 分支，Actions 里最后一次运行是绿色的。

**Q2：想部署到 `https://用户名.github.io/`（不带仓库名路径）？**
两种方式：
1. 把仓库名改成 `用户名.github.io`（必须完全一致），直接以根路径访问；
2. 在 Pages 设置里填一个**自定义域名**（需要你拥有域名并在 DNS 配置 CNAME）。

本项目的 `vite.config.js` 已设置 `base: './'`（相对路径），两种部署方式都能正常工作，无需改代码。

**Q3：改了仓库名 / 换了域名，需要改代码吗？**
不需要。相对路径方案对任意子路径和根路径都兼容。

**Q4：想本地预览生产版？**
```bash
pnpm build
pnpm preview   # 或 npm run preview
```

---

## 涉及文件
| 文件 | 作用 |
|---|---|
| `.github/workflows/deploy.yml` | 自动构建 + 部署到 GitHub Pages 的流水线 |
| `vite.config.js` | `base: './'` 相对路径，保证子路径部署可用 |
| `public/.nojekyll` | 让 GitHub Pages 跳过 Jekyll 处理 |
| `.gitignore` | 忽略 node_modules / dist / 本地预览图等 |
