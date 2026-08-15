# iruhh.github.io

使用 [Hugo](https://gohugo.io/) 和 [PaperMod](https://github.com/adityatelange/hugo-PaperMod) 构建的个人博客。

## 本地预览

安装 Hugo 0.146.0 或更高版本后运行：

```bash
git submodule update --init --recursive
hugo server -D
```

访问 <http://localhost:1313/>。

## 新建文章

```bash
hugo new content posts/文章文件名.md
```

编辑文章并将头部的 `draft` 改为 `false`，推送到 `main` 分支后，GitHub Actions 会自动发布。
