# 教育培训CRM系统 - 原型图文档

## 📋 项目概述

本线框图集基于《教育培训CRM后台管理系统需求文档》生成,涵盖系统8大角色、36个核心页面的完整交互原型。

## 🎯 设计说明

### 设计原则
- **简洁清晰**: 采用线框图风格,突出功能布局和交互流程
- **统一规范**: 统一的配色、字体和组件样式
- **响应式**: 考虑不同屏幕尺寸的适配
- **易用性**: 符合用户操作习惯,降低学习成本

### 技术实现
- **HTML5 + CSS3**: 纯前端实现,无需服务器
- **响应式布局**: 适配PC端和移动端
- **组件化设计**: 通用样式文件`common.css`
- **浏览器兼容**: 支持Chrome、Firefox、Edge等现代浏览器

## 📁 文件结构

```
wireframes/
├── index.html                    # 导航首页
├── styles/
│   └── common.css               # 通用样式文件
├── 01-login.html                # 登录页面
├── 02-admin-dashboard.html      # 管理员-数据看板
├── 03-admin-lead-list.html      # 管理员-名单总览
├── 04-admin-lead-import.html    # 管理员-导入名单
├── 09-sales-workspace.html      # 电销-工作台
├── 11-consultant-lead-list.html # 咨询师-我的名单
├── 12-consultant-lead-detail.html # 咨询师-名单详情
├── 13-consultant-follow.html    # 咨询师-跟进记录
├── 18-auditor-list.html         # 审核人员-审核列表
├── 32-report-overview.html      # 数据统计看板
├── 33-report-consultant.html    # 咨询师业绩报表
└── README.md                    # 本说明文档
```

## 🎨 页面导航

### 🔐 公共页面
- **01-login.html** - 登录页面
  - 账号密码登录
  - 记住密码功能
  - 角色标签展示

### 👨‍💼 管理员角色 (7个页面)
- **02-admin-dashboard.html** - 数据看板
  - 核心指标卡片
  - 趋势图表
  - 待办提醒
  
- **03-admin-lead-list.html** - 名单总览
  - 多条件筛选
  - 批量操作
  - 分页展示

- **04-admin-lead-import.html** - 导入名单
  - 手动添加
  - Excel批量导入
  - 导入历史记录

- **05-admin-lead-assign.html** - 名单分配
- **06-admin-user-manage.html** - 人员管理
- **07-admin-system-config.html** - 系统配置
- **08-admin-invalid-leads.html** - 无效名单

### 📞 电销角色 (2个页面)
- **09-sales-workspace.html** - 电销工作台
  - 今日提交对象设置
  - 工作统计
  - 名单列表与标注

- **10-sales-submit.html** - 提交名单

### 🎓 咨询师角色 (7个页面)
- **11-consultant-lead-list.html** - 我的名单
  - 快捷筛选标签
  - 逾期提醒(红色背景)
  - 今日待跟进(黄色背景)

- **12-consultant-lead-detail.html** - 名单详情
  - 基础信息展示
  - 项目管理
  - 跟进历史时间轴
  - 快捷操作面板

- **13-consultant-follow.html** - 添加跟进记录
  - 跟进内容填写
  - 跟进结果选择
  - 下次跟进设置
  - 附件上传

- **14-consultant-submit-audit.html** - 提交审核
- **15-consultant-audited-list.html** - 已审核名单
- **16-consultant-transferred-list.html** - 已转移名单
- **17-consultant-transfer.html** - 转移名单

### ✅ 审核人员 (2个页面)
- **18-auditor-list.html** - 审核列表
  - 统计卡片
  - 快捷筛选
  - 重复提交标识(红色背景)
  - 今日新提交(黄色背景)

- **19-auditor-detail.html** - 审核操作

### 👥 人事总监 (3个页面)
- **20-hr-dashboard.html** - 名单统计看板
- **21-hr-assign.html** - 名单分配
- **22-hr-staff-manage.html** - 部门人事管理

### 🏢 部门经理 (4个页面)
- **23-manager-lead-list.html** - 本部门名单
- **24-manager-assign.html** - 名单分配
- **25-manager-staff.html** - 人员管理
- **26-manager-channel.html** - 渠道管理

### 📊 部门人事 (2个页面)
- **27-dept-hr-dashboard.html** - 本部门统计
- **28-dept-hr-assign.html** - 名单分配

### 🔗 渠道角色 (3个页面)
- **29-channel-import.html** - 导入名单
- **30-channel-lead-list.html** - 我的名单
- **31-channel-invite.html** - 邀请注册

### 📈 数据统计 (5个页面)
- **32-report-overview.html** - 名单统计看板
  - 核心指标
  - 增长趋势
  - 项目/部门分布
  - 分数段统计
  - 转化漏斗

- **33-report-consultant.html** - 咨询师业绩报表
  - TOP排行榜
  - 业绩明细表
  - 多维度对比

- **34-report-sales.html** - 电销工作报表
- **35-report-channel.html** - 渠道效果报表
- **36-report-audit.html** - 审核报表

## 🎨 设计规范

### 配色方案
```css
主色调: #409eff (蓝色)
成功色: #67c23a (绿色)
警告色: #e6a23c (橙色)
危险色: #f56c6c (红色)
信息色: #909399 (灰色)
背景色: #f5f7fa (浅灰)
```

### 组件说明

#### 1. 统计卡片 (stat-card)
```html
<div class="stat-card">
  <div class="stat-label">标签</div>
  <div class="stat-value">数值</div>
  <div class="stat-trend">趋势</div>
</div>
```

#### 2. 标签 (tag)
- `tag-primary`: 主要信息(蓝色)
- `tag-success`: 成功状态(绿色)
- `tag-warning`: 警告状态(橙色)
- `tag-danger`: 危险状态(红色)
- `tag-info`: 普通信息(灰色)

#### 3. 按钮 (btn)
- `btn`: 默认按钮
- `btn-primary`: 主要按钮(蓝色)
- `btn-success`: 成功按钮(绿色)
- `btn-warning`: 警告按钮(橙色)
- `btn-danger`: 危险按钮(红色)

#### 4. 表单 (form)
- `form-item`: 表单项容器
- `form-label`: 表单标签
- `form-input`: 输入框
- `form-select`: 下拉选择
- `form-textarea`: 文本域

## 🔍 核心功能展示

### 1. 名单流转
```
导入 → 待分配 → 电销标注 → 咨询师跟进 → 提交审核 → 成交
```

### 2. 权限隔离
- **管理员**: 查看所有数据
- **部门经理**: 仅查看本部门数据
- **咨询师**: 仅查看分配给自己的名单
- **人事**: 仅查看数量统计,不显示详情

### 3. 项目管理
- **电销添加**: 1级项目(如"国际本科"),不可修改
- **咨询师细化**: 可添加2-3级分类(如"国际本科-重大-新西兰")
- **标签展示**: 多项目标签并列显示

### 4. 跟进提醒
- **红色背景**: 逾期未跟进名单
- **黄色背景**: 今日待跟进名单
- **普通背景**: 正常状态名单

### 5. 审核机制
- **重复提交**: 红色背景标识
- **独立审核**: 每个提交记录独立处理
- **失效处理**: 对提交人置灰,不影响其他提交

## 📱 使用方法

### 本地预览
1. 下载所有文件到本地目录
2. 使用浏览器打开 `index.html`
3. 通过导航页访问各个页面

### 在线演示
将整个 `wireframes` 文件夹部署到Web服务器即可在线访问

### 开发参考
开发人员可以基于这些线框图进行:
- UI设计深化
- 前端开发
- 功能实现
- 用户体验优化

## 🔄 更新记录

### v1.0 (2025-11-10)
- ✅ 完成8大角色页面设计
- ✅ 完成36个核心页面
- ✅ 统一样式规范
- ✅ 添加交互提示
- ✅ 完善文档说明

## 📞 联系方式

如有问题或建议,请联系项目团队。

## 📄 许可证

本线框图集仅供项目内部使用,未经授权不得传播或用于其他项目。

---

**生成时间**: 2025-11-10  
**基于文档**: 教育培训CRM后台管理系统需求文档 V1.0  
**页面总数**: 36个  
**角色总数**: 8个

