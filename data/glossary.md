# GitHub 中文化 · 术语表与翻译规范

## 词库分层与优先级

1. `data/dict-overrides.json`：最高优先级，用来纠正参考词库的错误译法。
2. `data/dict-part-*.json`、`data/dict-manual.json`：人工校订词条，优先于参考词库。
3. `data/ref-dict.json`：由 `tools/import-ref.cjs` 从参考词典导入的生成物，勿手改。

参考词库按页面聚合投票（同一英文在不同页面译法不同时取出现次数最多者），并过滤短词与黑名单词（如 `with`）。发现误译一律改 overrides，不改生成文件。

## 铁律

1. **只翻译 GitHub 界面自身的固定文案**。用户名、仓库名、组织名、项目名、代码、URL、邮箱、版本号、品牌名一律丢弃（不要翻译，也不要保留进词典）。
2. **宁缺毋滥**：不确定是否为固定 UI 文案的条目，直接丢弃，不要猜测。
3. **简体中文**；按钮/菜单用简短动词（尽量 ≤6 字）；说明性长句可完整翻译。
4. 保留原文的省略号（…）、问号、冒号、括号等标点结构；中文标点用全角。
5. 术语必须按下表统一，不得自创译法；同一英文在不同页面保持同一译法。
6. 输出 JSON：`{"英文原文": "中文译文"}`，UTF-8，无注释、无尾逗号；键必须与输入文本逐字一致（不要改大小写、不要改省略号样式）。

## 术语对照表

| 英文 | 中文 |
| --- | --- |
| Sign in | 登录 |
| Sign up | 注册 |
| Sign out | 退出登录 |
| Log in | 登录 |
| Log out | 退出登录 |
| Register | 注册 |
| Create an account | 创建账户 |
| Create your account | 创建你的账户 |
| Already have an account? | 已有账户？ |
| Forgot password? | 忘记密码？ |
| Reset your password | 重置密码 |
| Password | 密码 |
| Username | 用户名 |
| Email address | 邮箱地址 |
| Username or email address | 用户名或邮箱地址 |
| Pull requests | 拉取请求 |
| Pull request | 拉取请求 |
| Issues | 议题 |
| Issue | 议题 |
| Discussions | 讨论 |
| Discussion | 讨论 |
| Actions | 操作 |
| Projects | 项目 |
| Project | 项目 |
| Wiki | 维基 |
| Security | 安全 |
| Insights | 洞察 |
| Settings | 设置 |
| Code | 代码 |
| Releases | 发行版 |
| Release | 发行版 |
| Packages | 软件包 |
| Deployments | 部署 |
| Environments | 环境 |
| Repository | 仓库 |
| Repositories | 仓库 |
| Branch | 分支 |
| Branches | 分支 |
| Commit | 提交 |
| Commits | 提交 |
| Merge | 合并 |
| Merged | 已合并 |
| Fork | 复刻 |
| Forks | 复刻 |
| Star | 星标 |
| Stars | 星标 |
| Watch | 关注 |
| Watching | 关注中 |
| Sponsor | 赞助 |
| Agent | 智能体 |
| Cloud agent | 云端智能体 |
| Session | 会话 |
| Artifact | 构件 |
| AI credits | AI 额度 |
| Sponsors | 赞助者 |
| Gist | 代码片段 |
| Organization | 组织 |
| Organizations | 组织 |
| Team | 团队 |
| Teams | 团队 |
| Profile | 个人资料 |
| Dashboard | 仪表盘 |
| Notifications | 通知 |
| Marketplace | 市场 |
| Explore | 探索 |
| Trending | 趋势 |
| Topics | 主题 |
| Collections | 合集 |
| Events | 活动 |
| Feed | 动态 |
| Account | 账户 |
| Appearance | 外观 |
| Accessibility | 无障碍 |
| Billing | 账单 |
| Emails | 邮箱 |
| Workflow | 工作流 |
| Workflows | 工作流 |
| Runner | 运行器 |
| Job | 作业 |
| Check | 检查 |
| Checks | 检查 |
| Status | 状态 |
| Label | 标签 |
| Labels | 标签 |
| Milestone | 里程碑 |
| Milestones | 里程碑 |
| Assignee | 负责人 |
| Assignees | 负责人 |
| Reviewer | 审查者 |
| Reviewers | 审查者 |
| Draft | 草稿 |
| Public | 公开 |
| Private | 私有 |
| Archived | 已归档 |
| Open | 开启 |
| Closed | 已关闭 |
| Approved | 已批准 |
| Changes requested | 请求更改 |
| Comment | 评论 |
| Reply | 回复 |
| Quote reply | 引用回复 |
| Copy | 复制 |
| Download | 下载 |
| Upload | 上传 |
| Search | 搜索 |
| Filter | 筛选 |
| Sort | 排序 |
| Advanced search | 高级搜索 |
| Clear | 清除 |
| Apply | 应用 |
| Reset | 重置 |
| Refresh | 刷新 |
| Loading | 加载中 |
| More | 更多 |
| View all | 查看全部 |
| Show more | 显示更多 |
| Show less | 收起 |
| Previous | 上一个 |
| Next | 下一个 |
| Back | 返回 |
| Home | 首页 |
| Documentation | 文档 |
| Docs | 文档 |
| Support | 支持 |
| Contact | 联系 |
| Terms | 服务条款 |
| Privacy | 隐私 |
| Community | 社区 |
| Blog | 博客 |
| Careers | 招聘 |
| About | 关于 |
| Enterprise | 企业 |
| Pricing | 定价 |
| Features | 功能 |
| Solutions | 解决方案 |
| Resources | 资源 |
| Platform | 平台 |
| Partners | 合作伙伴 |
| Education | 教育 |
| Customers | 客户 |
| Customer Stories | 客户案例 |
| Roadmap | 路线图 |
| Compare GitHub | 对比 GitHub |
| Ecosystem | 生态系统 |
| Developer API | 开发者 API |
| Community Forum | 社区论坛 |
| Professional Services | 专业服务 |
| Premium Support | 高级支持 |
| Skills | 技能 |
| Contact GitHub | 联系 GitHub |
| What is Git? | 什么是 Git？ |
| The developer newsletter | 开发者通讯 |
| Subscribe | 订阅 |
| Manage cookies | 管理 Cookie |
| Do not share my personal information | 不要分享我的个人信息 |
| Skip to content | 跳到内容 |
| Navigation Menu | 导航菜单 |
| Footer navigation | 页脚导航 |
| Site-wide Links | 全站链接 |
| Repository navigation | 仓库导航 |
| Security and quality | 安全与质量 |
| Homepage | 主页 |
| Global | 全局 |
| Go to GitHub homepage | 前往 GitHub 主页 |
| Legal and Resource Links | 法律与资源链接 |
| GitHub's Social Media Links | GitHub 社交媒体链接 |
| English - Select language | 英语 - 选择语言 |
| Back to top | 回到顶部 |
| Close | 关闭 |
| Announcement | 公告 |
| Pause | 暂停 |
| Pause animation | 暂停动画 |
| Pause video | 暂停视频 |
| Available | 可用 |
| Not available | 不可用 |
| An anchored navigation | 锚点导航 |
| Open Source | 开源 |
| Team | 团队 |
| Community | 社区 |
| Status | 状态 |
| Docs | 文档 |
| Contact | 联系 |
| Pricing | 定价 |
| Security | 安全 |
| Enterprise | 企业 |

## 保留原文（不翻译）

- 品牌/产品名：GitHub、Git、Copilot、Copilot Chat、Codespaces、Actions（作为产品名出现时）、Dependabot、CodeQL、GitHub Pages、GitHub CLI、GitHub Desktop、GitHub Mobile、GitHub Copilot、GitHub Sponsors、MCP、API、SDK、OAuth、SAML、SSO、LDAP、2FA、TOTP、SSH、GPG、Webhook、Webhooks、Markdown、REST、GraphQL、CI/CD、DevOps、IDE、VS Code、JetBrains、Slack、Microsoft Teams、Discord、Twitter/X、LinkedIn、Instagram、YouTube、TikTok、Twitch、Spotify、SAP、Stripe、Ford、Nubank、Duolingo、Gartner、Trustpilot、Netdata、American Airlines（客户 logo 的 alt 全部丢弃）
- 编程语言名：JavaScript、TypeScript、Python、Java、C、C++、C#、Go、Rust、Ruby、PHP、Swift、Kotlin、Shell、HTML、CSS、SCSS、Vue、React、Dockerfile、Makefile、Jupyter Notebook、Objective-C、Scala、Haskell、Lua、Perl、R、Dart、Elixir、Erlang、Clojure、Julia、Zig、Nim、OCaml、F#、PowerShell、Batchfile、CMake、Groovy、HCL、JSON、YAML、TOML、XML、SQL
- 许可证名：MIT、Apache-2.0、GPL-3.0、AGPL-3.0、BSD-3-Clause、MPL-2.0 等
- 文件/代码：任何形如 `foo.js`、`README.md`、`a/b`、`v1.2.3`、`@user`、`#123` 的文本

## 翻译风格示例

- "Sign in" → "登录"（按钮，短）
- "Sign in to GitHub" → "登录 GitHub"
- "Sign in to your account" → "登录你的账户"
- "Create an account" → "创建账户"
- "New to GitHub? Create an account" → "初次使用 GitHub？创建账户"
- "Terms" → "服务条款"
- "Privacy" → "隐私"
- "Learn more" → "了解更多"
- "Get started" → "开始使用"
- "Read more" → "阅读更多"
- "See all" → "查看全部"
- "View on GitHub" → "在 GitHub 上查看"
- "Edit this file" → "编辑此文件"
- "Copy raw contents" → "复制原始内容"
- "Download ZIP" → "下载 ZIP"
- "Clone" → "克隆"
- "Open in GitHub Desktop" → "在 GitHub Desktop 中打开"
- "Add file" → "添加文件"
- "Go to file" → "转到文件"
- "Find file" → "查找文件"
- "Create new file" → "新建文件"
- "Upload files" → "上传文件"
- "Compare" → "比较"
- "Contribute" → "贡献"
- "Sync fork" → "同步复刻"
- "Discard changes" → "放弃更改"
- "Commit changes" → "提交更改"
- "Create pull request" → "创建拉取请求"
- "New pull request" → "新建拉取请求"
- "New issue" → "新建议题"
- "New discussion" → "新建讨论"
- "New repository" → "新建仓库"
- "Import repository" → "导入仓库"
- "Create repository" → "创建仓库"
- "Repository name" → "仓库名称"
- "Description" → "描述"
- "Visibility" → "可见性"
- "Add a README file" → "添加 README 文件"
- "Choose a license" → "选择许可证"
- "Initialize this repository with" → "初始化此仓库，包含"
- "Create" → "创建"
- "Cancel" → "取消"
- "Save changes" → "保存更改"
- "Discard" → "放弃"
- "Submit" → "提交"
- "Update" → "更新"
- "Delete" → "删除"
- "Rename" → "重命名"
- "Transfer" → "转移"
- "Archive" → "归档"
- "Unarchive" → "取消归档"
- "Restore" → "恢复"
- "Danger Zone" → "危险区域"
- "Change visibility" → "更改可见性"
- "Delete this repository" → "删除此仓库"
- "I understand the consequences, delete this repository" → "我了解后果，删除此仓库"
