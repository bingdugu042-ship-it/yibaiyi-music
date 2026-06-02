# 艺百艺音乐 · yibaiyi-music

> 音乐老师展示与撮合平台 — 微信小程序 + Web管理后台

## 快速链接

| 项目 | 地址 |
|------|------|
| **管理后台** | https://yibaiyi-prod-d6g1bfe0z2bfba04a-1341332766.tcloudbaseapp.com/admin/index.html |
| **CloudBase控制台** | https://tcb.cloud.tencent.com/dev?envId=yibaiyi-prod-d6g1bfe0z2bfba04a#/overview |
| **数据库** | https://tcb.cloud.tencent.com/dev?envId=yibaiyi-prod-d6g1bfe0z2bfba04a#/db/doc |
| **云函数** | https://tcb.cloud.tencent.com/dev?envId=yibaiyi-prod-d6g1bfe0z2bfba04a#/scf |

## 技术栈

- **小程序**: uni-app 3.0 (Vue3) + Pinia + SCSS + CloudBase
- **管理后台**: 纯 HTML + CloudBase JS SDK（单文件，浏览器打开即用）
- **后端**: CloudBase 云函数 + NoSQL 文档数据库
- **AppID**: wx1983bf8ec08c183c
- **环境**: yibaiyi-prod-d6g1bfe0z2bfba04a

## 项目结构

```
yibaiyi-music/
├── src/                    # 小程序源码
│   ├── pages/              # 8个页面
│   ├── components/         # 通用组件 (AppIcon, ConsultModal)
│   ├── api/                # API层 (auth, teacher, consultation)
│   ├── store/              # Pinia状态管理
│   ├── styles/             # 黑金主题SCSS
│   └── utils/              # CloudBase连接
├── cloudfunctions/         # 云函数 (uni-auth)
├── admin-web/              # 管理后台 (单HTML文件)
├── docs/                   # 产品+开发文档
└── dist/build/mp-weixin/  # 编译输出
```

## 小程序页面

| 页面 | 功能 |
|------|------|
| 首页 | 轮播图、搜索、热门老师、快捷入口 |
| 老师列表 | 搜索+筛选+分页列表 |
| 老师详情 | 基本信息+课程方案+证书+评价+咨询按钮 |
| 活动 | 双列活动卡片+跳转 |
| 我的 | 头像+咨询记录+菜单+退出 |
| 登录 | 微信一键登录 |
| 通知 | 未读/已读+标记全读 |
| 教师入驻 | 完整表单+证书上传+视频展示 |

## 管理后台功能

| 页面 | 功能 |
|------|------|
| 数据概览 | 老师总数/待审核/咨询统计 |
| 老师审核 | 查看详情→通过/拒绝（附原因）→上下架 |
| 添加老师 | 表单+拖拽上传图片/视频+课程方案配置 |
| 咨询管理 | 列表+状态标记+跟进备注 |
| 轮播图管理 | 新增/编辑/删除/上下架/排序 |
| 活动管理 | 新增/编辑/删除/上下架 |

## 开发命令

```bash
npm install                          # 安装依赖
npm run dev:mp-weixin               # 开发模式
npm run build:mp-weixin             # 生产构建
```

## 上线步骤

1. `npm run build:mp-weixin` — 生产构建
2. 微信开发者工具打开 `dist/build/mp-weixin`
3. 点击「上传」提交代码
4. 微信公众平台 → 版本管理 → 提交审核

## 管理员账号

在 CloudBase 控制台「身份认证 → 用户管理」中创建，使用用户名密码登录管理后台。
