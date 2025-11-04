# 吾兴运营管理

## 项目简介

本项目是吾兴运营管理系统的PC管理端，基于若依管理系统开发。

## 技术栈

- Vue 2.6.12
- Element UI 2.15.14
- Vue Router 3.4.9
- Vuex 3.6.0

## 开发环境要求

- Node.js >= 8.9
- npm >= 3.0.0

## 开发

```bash
# 进入项目目录
cd wuxing-pro

# 安装依赖
npm install

# 建议使用以下命令加速npm下载
npm install --registry=https://registry.npmmirror.com

# 启动开发服务器
npm run dev
```

浏览器访问 http://localhost:80

## 构建与发布

```bash
# 构建测试环境
npm run build:test

# 构建预发布环境
npm run build:stage

# 构建生产环境
npm run build:prod
```

## 许可证

本项目基于MIT许可证开源。
