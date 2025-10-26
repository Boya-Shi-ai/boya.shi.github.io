# 个人主页（GitHub Pages 模板）

这是一个即开即用的静态个人主页，适合放到 **GitHub Pages** 上展示你的简介、项目和联系方式。

## 快速发布

1. 在 GitHub 新建一个公开仓库，**仓库名必须是**：`<你的用户名>.github.io`  
   例如用户名是 `boya-shi`，仓库名应为 `boya-shi.github.io`。
2. 把本项目中的所有文件上传到仓库根目录并提交（或直接拖拽上传到网页）。
3. （通常会自动启用）如果没有自动发布：到仓库 **Settings → Pages**，把 *Build and deployment* 设置为 **Deploy from a branch**，分支选 `main`，文件夹 `/(root)`。
4. 等待 1–2 分钟，访问 `https://<你的用户名>.github.io/` 即可看到网站。

## 个性化修改

- 修改主页文案：编辑 `index.html` 对应段落（Hero / 关于我 / 经历 / 联系）。
- 项目卡片：编辑 `projects.json`，新增或删除条目。
- 主题与样式：调整 `styles.css` 中的 CSS 变量或样式。
- 头像与简历：
  - 把你的头像图片放到 `assets/`，并在 `index.html` 替换 `assets/avatar.svg` 路径。
  - 替换 `assets/resume.pdf` 为你的 PDF 简历。
- 联系方式：将 `index.html` 中的邮箱、GitHub、LinkedIn 链接改为你的信息。

## 进阶（可选）

- 自定义域名：在 **Settings → Pages** 里添加你的域名，并在 DNS 服务商添加 `CNAME` 记录指向 `<用户名>.github.io`。
- 分析统计：可插入 Google Analytics / Umami 等脚本。
- 表单收集：使用 Formspree、Netlify Forms 等服务将示例表单变为可用表单。

祝你搭建顺利！
