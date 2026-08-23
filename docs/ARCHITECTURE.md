# 映迹技术架构与调研记录

## 决策摘要

采用“模块化单体 API + 独立 Web/移动客户端 + 可拆分 worker”的起步形态。早期团队可以在一个 TypeScript 语言栈里快速迭代，同时以数据库、实时网关、对象存储和任务队列为明确边界；当流量或组织规模需要时，后台任务和实时节点可以先拆出，不必过早承担微服务的一致性与运维成本。

核心领域：User、Note、MediaAsset、Tag、Comment、Like、Save。

客户端使用预签名 URL 直传对象存储；API 只登记资产元数据；图片优化和短视频处理进入 BullMQ 后台任务。

发现页当前按发布时间返回，不宣称已实现个性化推荐；上线前需要增加召回/排序服务、内容安全、版权申诉和未成年人保护。

## 调研依据

- Matrix 把通讯建模为客户端连接 homeserver、房间由事件序列构成，并建议客户端使用已有 SDK 承担协议和加密重活：[Matrix 架构](https://spec.matrix.org/latest/)、[Rooms & Events](https://matrix.org/docs/matrix-concepts/rooms_and_events/)。
- Mastodon 把 Web 请求、长连接 Streaming API、后台任务分成三类进程，以 PostgreSQL 保存不可丢失数据、Redis 承载时间线/队列/流式分发：[Mastodon 扩容文档](https://docs.joinmastodon.org/admin/scaling/)。
- Mastodon 的 ActivityPub 文档覆盖 Create、Delete、Like、Announce、Follow、Flag、Move 等活动和 HTML 清洗要求：[ActivityPub 实现说明](https://docs.joinmastodon.org/spec/activitypub/)。
- Pixelfed 和 Lemmy 分别验证了媒体优先内容社区、联邦讨论与社区审核边界：[Pixelfed](https://github.com/pixelfed/pixelfed)、[Lemmy](https://github.com/LemmyNet/lemmy)。
- PeerTube 以频道、视频、ActivityPub 和浏览器播放为核心，并采用 server/client/packages 分层：[PeerTube](https://github.com/Chocobozzz/PeerTube)。
- Next.js 官方脚手架默认提供 TypeScript、ESLint、App Router 和 Turbopack；Expo SDK 57 对应 React Native 0.86；Prisma 官方 NestJS 指南使用 PostgreSQL driver adapter。这些决定了当前框架版本与 Node 24 LTS 边界。

## 运行结构

~~~text
Next.js / Expo
      │ HTTPS + JWT
      ▼
NestJS API ───── Socket.IO realtime
      │
      ├── PostgreSQL：账号与领域事实数据
      ├── Redis/BullMQ：可恢复任务、短期缓存、事件分发
      └── S3/MinIO：图片、附件、视频源文件与播放资产
~~~

认证密码使用 Argon2id 哈希；JWT 密钥和过期时间来自环境变量。上传使用 15 分钟预签名 URL，媒体字节不经 API 进程中转。所有写接口使用 class-validator 白名单校验，Swagger 位于 /docs。

## 数据与一致性

PostgreSQL 是唯一事实源。跨表写入使用 Prisma transaction；可重试消息以客户端 clientId 或领域唯一键做幂等。Redis 数据被视为可重建，不能替代数据库。对象存储表只保存 object key、公开/播放 URL 与处理状态，不把二进制写进数据库。

## 扩展顺序

1. 完成账号生命周期、权限、审核、举报与审计日志。
2. 加入 Redis adapter、限流、OpenTelemetry、Prometheus 指标和结构化日志。
3. 把 BullMQ worker 部署为独立进程，并对媒体处理设置 CPU/内存/网络隔离。
4. 按热点索引、游标分页和慢查询证据扩展 PostgreSQL；需要时引入读副本。
5. 只有在模块出现独立容量或团队所有权后再拆服务。

