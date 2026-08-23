# 映迹（sk-content）

映迹是斯黄共和国互联网生态中的生活笔记、图片/短视频资产、标签、评论、点赞与收藏平台。本仓库是一个可运行、可演进的全栈 MVP 基座，包含 NestJS 后端、Next.js 网页/桌面界面和 Expo 移动端；它不是已经达到大规模生产标准的完整社交网络。

## 技术栈

- apps/api：NestJS 11、Prisma 7、PostgreSQL 18、JWT + Argon2id、Swagger。
- apps/web：Next.js 16 App Router、React 19、Tailwind CSS 4、Lucide 图标。
- apps/mobile：Expo SDK 57、React Native 0.86、Expo Router、SecureStore。
- 基础设施：Redis 8、BullMQ、S3 兼容对象存储（本地为 MinIO）。
- 包管理：pnpm workspace；Node.js 固定为 24 LTS，见 .nvmrc。

所有应用均由官方 CLI 初始化：pnpm init、nest new、create-next-app、create-expo-app、prisma init。后续依赖均通过 pnpm 或 expo install 添加。

## 本地启动

~~~bash
nvm use
cp .env.example .env
cp apps/web/.env.example apps/web/.env.local
cp apps/mobile/.env.example apps/mobile/.env
pnpm install
pnpm infra:up
pnpm db:migrate
pnpm --filter @sk-content/api prisma:seed
~~~

分别启动三个应用：

~~~bash
pnpm dev:api       # http://localhost:4103，Swagger: /docs
pnpm dev:web       # http://localhost:3103
pnpm dev:mobile    # Expo 开发服务器
~~~

本地基础设施端口：PostgreSQL 5435、Redis 6382、MinIO API 9003。移动真机不能使用 localhost 访问电脑，请把 EXPO_PUBLIC_API_URL 改成开发机局域网地址。

## 常用命令

~~~bash
pnpm build
pnpm lint
pnpm test
pnpm --filter @sk-content/api test:e2e
pnpm db:generate
pnpm db:migrate
pnpm infra:down
~~~

## 环境变量

根目录 .env.example 完整列出后端变量：API_PORT、DATABASE_URL、JWT_SECRET、JWT_EXPIRES_IN_SECONDS、CORS_ORIGINS、REDIS_URL、S3_REGION、S3_ENDPOINT、S3_BUCKET、S3_ACCESS_KEY、S3_SECRET_KEY、S3_FORCE_PATH_STYLE、PUBLIC_MEDIA_URL。Web 的 NEXT_PUBLIC_* 和移动端的 EXPO_PUBLIC_* 会进入客户端包，只能放公开配置，不能放密钥。

## 目录

~~~text
apps/
  api/       后端 API、领域服务、Prisma 模型和迁移
  web/       网页与桌面浏览器界面
  mobile/    iOS、Android 与移动 Web 客户端
docs/
  ARCHITECTURE.md  调研依据、边界与演进路线
compose.yaml       本地 PostgreSQL、Redis、MinIO
~~~

详细设计见 docs/ARCHITECTURE.md。数据库首次迁移已提交在 apps/api/prisma/migrations/20260813000000_init。

## 当前边界

发现页当前按发布时间返回，不宣称已实现个性化推荐；上线前需要增加召回/排序服务、内容安全、版权申诉和未成年人保护。

上线前仍需完成：刷新令牌与会话撤销、邮件验证/找回密码、限流与反滥用、内容审核、审计日志、可观测性、备份恢复、推送通知、端到端 E2E 和独立安全评审。

