# 使用教程 · User Guide

> 写给运营人员和开发者，小白也能看懂

---

## 目录

1. [管理后台 — 运营人员用](#一管理后台运营人员)
2. [小程序 — 学生和老师用](#二小程序学生和老师)
3. [开发者 — 修改和维护](#三开发者修改和维护)

---

## 一、管理后台（运营人员）

### 1.1 打开后台

用电脑浏览器打开这个网址：

```
https://yibaiyi-prod-d6g1bfe0z2bfba04a-1341332766.tcloudbaseapp.com/admin/index.html
```

→ 输入管理员账号密码 → 登录

> ⚠️ 如果打不开，检查链接是否完整复制，不要漏掉 `https://`

### 1.2 数据概览

登录后看到的第一页，显示4个数字：
- **老师总数**: 平台有多少老师
- **待审核老师**: 需要你处理的入驻申请
- **咨询总数**: 学生提交了多少咨询
- **待处理咨询**: 还没联系学生的咨询

### 1.3 审核老师

```
左侧菜单 → 老师审核 → 看到待审核列表

操作步骤：
  1. 点「查看」→ 看老师的资料、证书照片、课程方案
  2. 确认资质没问题 → 点「通过」
  3. 资质有问题 → 点「拒绝」→ 选择拒绝原因 → 确认
  4. 已通过的老师 → 可以「下架」不让显示
```

### 1.4 手动添加老师

```
左侧菜单 → 添加老师

操作步骤：
  1. 填写姓名、手机号、性别、教龄、学历、城市
  2. 点击你想选的乐器标签（可以多选）
  3. 填写个人简介、获奖情况
  4. 添加课程方案 → 点「+ 添加课程」增加行
  5. 上传证书：
     - 直接拖拽图片到虚线框里
     - 或者点击虚线框选择文件
  6. 上传教学展示：
     - 同样拖拽照片/视频
     - 最多6个
  7. 点「保存老师」
```

### 1.5 处理咨询

```
左侧菜单 → 咨询管理

学生在小程序里点「咨询老师」后，这里就会出现：

操作步骤：
  1. 先看「待处理」里的新咨询
  2. 点「详情」看学生填了什么
  3. 你电话联系老师确认能不能接
  4. 能接 → 电话回访学生 → 点「标记已联系」→ 对接成功后点「标记已对接」
  5. 不能接 → 添加跟进备注 → 推荐其他老师给这个学生
```

### 1.6 管理轮播图

```
左侧菜单 → 轮播图管理

轮播图出现在小程序首页最上面。可以：
- 点「+ 新增轮播图」添加新Banner
- 填图片URL（网上找的图片链接）
- 填跳转链接（点了跳到哪里）
- 排序数字越小越靠前
- 不想显示就点「下架」
```

### 1.7 管理活动

```
左侧菜单 → 活动管理

出现在小程序「活动」Tab里。操作和轮播图类似。
```

---

## 二、小程序（学生和老师）

### 2.1 学生怎么用

```
第1步：微信里搜索小程序「艺百艺音乐」打开
第2步：点「微信一键登录」
第3步：首页浏览热门老师，或者点底部「老师」查看全部
第4步：筛选乐器（钢琴/吉他/小提琴...）或搜索姓名
第5步：点老师卡片 → 看详情（证书、课程、评价）
第6步：想学 → 点底部「咨询老师」→ 填姓名和手机号 → 提交
第7步：等待电话联系（24小时内）
```

### 2.2 老师入驻流程

```
第1步：小程序底部「我的」→ 或者首页点「教师入驻」
第2步：如果还没登录，先微信登录
第3步：填入驻表单：
  - 真实姓名、手机号
  - 选择教授乐器（可多选）
  - 选择教龄
  - 填写所获奖项
  - 上传资质证书照片
  - 可上传教学展示照片或视频
第4步：提交 → 等待审核（3个工作日内）
第5步：审核通过后，你的资料会展示在小程序里
```

### 2.3 我的咨询

学生提交咨询后，可以在「我的」页面看到咨询记录和状态。

---

## 三、开发者（修改和维护）

### 3.1 项目位置

```
C:\yibaiyi\yibaiyi-music
```

### 3.2 常用命令

```bash
# 进入项目目录
cd C:\yibaiyi\yibaiyi-music

# 安装依赖（首次）
npm install

# 开发模式（自动监听文件变化）
npm run dev:mp-weixin

# 生产构建（准备上线）
npm run build:mp-weixin

# 按Ctrl+C停止
```

### 3.3 修改小程序

```
1. 修改 src/pages/ 下的 .vue 文件
2. 保存后自动编译到 dist/build/mp-weixin/
3. 微信开发者工具会自动刷新
4. 确认效果后点击「上传」提交
```

### 3.4 修改管理后台

```
1. 修改 admin-web/index.html
2. 保存后部署到CloudBase：
   npx mcporter call cloudbase --tool auth --args '{"action":"set_env","envId":"yibaiyi-prod-d6g1bfe0z2bfba04a"}'
   npx mcporter call cloudbase --tool manageHosting --args '{"action":"upload","localPath":"C:/yibaiyi/yibaiyi-music/admin-web/index.html","cloudPath":"admin/index.html"}'
3. 刷新浏览器（Ctrl+F5）即可看到更新
```

### 3.5 查看数据库

```
浏览器打开：
https://tcb.cloud.tencent.com/dev?envId=yibaiyi-prod-d6g1bfe0z2bfba04a#/db/doc
```

### 3.6 其他平台的 CloudBase MCP

如果换了电脑或者 MCP 掉了，重新配置：

```bash
# 安装CloudBase技能
npx skills add tencentcloudbase/cloudbase-skills -y

# MCP登录
npx mcporter call cloudbase --tool auth --args '{"action":"start_auth","authMode":"device"}'
# → 浏览器打开链接授权

# 绑定环境
npx mcporter call cloudbase --tool auth --args '{"action":"set_env","envId":"yibaiyi-prod-d6g1bfe0z2bfba04a"}'
```

### 3.7 部署管理后台

```
# 修改 admin-web/index.html 后执行
npx mcporter call cloudbase --tool manageHosting --args '{"action":"upload","localPath":"C:/yibaiyi/yibaiyi-music/admin-web/index.html","cloudPath":"admin/index.html"}'
```

### 3.8 添加管理员账号

```
1. 打开 https://tcb.cloud.tencent.com/dev?envId=yibaiyi-prod-d6g1bfe0z2bfba04a#/identity/login-manage
2. 左侧「用户管理」→「新建用户」
3. 填用户名和密码
4. 把用户名密码给运营人员
```

### 3.9 小程序上线流程

```
1. npm run build:mp-weixin     # 构建生产版本
2. 微信开发者工具打开 dist/build/mp-weixin
3. 检查各页面效果
4. 点击「上传」→ 填版本号（如 1.0.1）
5. 打开 mp.weixin.qq.com → 版本管理
6. 选择刚上传的版本 → 提交审核
7. 等待微信审核通过 → 发布
```

### 3.10 文件结构速查

```
src/
├── pages/           # 8个页面 — 改功能在这里
│   ├── index/       # 首页
│   ├── auth/login/  # 登录
│   ├── teachers/    # 老师列表、详情
│   ├── activities/  # 活动
│   ├── my/          # 个人中心
│   ├── notifications/# 通知
│   └── teacher-join/# 教师入驻
├── api/             # 接口层 — 改数据获取在这里
├── store/modules/   # 状态管理 — 改全局数据在这里
├── components/      # 组件 — 改UI组件在这里
├── styles/          # 样式 — 改配色/主题在这里
└── utils/           # 工具 — CloudBase连接在这里

admin-web/           # 管理后台 — 单文件HTML
cloudfunctions/      # 云函数 — 后端逻辑
docs/                # 文档
```

### 3.11 关键数据流

```
小程序页面 → Pinia Store → API函数 → CloudBase数据库
                                ↓
管理后台 → CloudBase JS SDK → 同一个数据库

两者共享一套数据库，后台改了数据，小程序刷新就能看到。
```

---

## 四、故障排查

### 小程序加载不出来数据

1. 确认网络连接正常
2. 在微信开发者工具里点「编译」刷新
3. 在模拟器里下拉页面刷新
4. 确认 CloudBase 环境没有欠费

### 管理后台打不开

1. 确认链接完整复制（包括 `https://`）
2. 换个浏览器试试（推荐Chrome）
3. 清除浏览器缓存（Ctrl+Shift+Delete）

### 管理后台登录失败

1. 确认用户名密码正确
2. 检查 CloudBase 控制台里该用户是否存在
3. 确认「用户名密码登录」方式已启用

### 拖拽上传不生效

1. 确认文件格式正确（JPG/PNG/MP4）
2. 确认单个文件不超过10MB
3. 尝试用点击方式替代拖拽

### 图片不显示

1. 确认图片链接是 `https://` 开头的
2. 小程序只支持已配置白名单的域名
3. 建议把图片上传到 CloudBase 云存储

---

**文档版本**: 1.0  
**最后更新**: 2026-06-02
