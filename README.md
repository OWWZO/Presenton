<p align="center">
  <img src="./readme_assets/images/logo.png" alt="T0办公" width="180" />
</p>

<p align="center">
  <a href="https://github.com/OWWZO/T0-Office"><strong>GitHub</strong></a> &middot;
  <a href="#-运行方式"><strong>快速开始</strong></a> &middot;
  <a href="#-核心功能"><strong>核心功能</strong></a> &middot;
  <a href="#-部署与配置"><strong>部署与配置</strong></a>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-Apache%202.0-blue?style=flat" alt="Apache 2.0" /></a>
  <a href="https://github.com/OWWZO/T0-Office"><img src="https://img.shields.io/github/stars/OWWZO/T0-Office?style=flat" alt="Stars" /></a>
  <img src="https://img.shields.io/badge/Version-0.9.12--beta-purple?style=flat" alt="Version 0.9.12-beta" />
  <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey?style=flat" alt="Platform" />
</p>

# T0办公：本地优先的 AI 演示文稿生成与表达平台

**T0办公（T0 Office）**是一款面向个人与中小团队的本地优先 AI 演示文稿平台。输入一句话、上传一份文档或基于已有 PPT，就能生成第一版可用演示文稿，再在可视化编辑器中反复修改，最终导出完全可编辑的 PPTX 或 PDF。

项目名中的“T0”寓意把用户从零散素材和繁琐排版中解放出来，用最低的启动成本直接抵达“第一版可用演示文稿”。“T”也保留了对原开源项目模板能力的承接。

> **一句话定位：** 输入想法或文档，在本地生成一份好看、可改、可导出的演示文稿。

本项目基于开源项目 [Presenton](https://github.com/presenton/presenton) 的课程实践定制版本，遵循原项目的 [Apache License 2.0](./LICENSE)。T0办公是该课程实践项目中使用的产品名称。

[▶ 查看产品演示](https://github.com/user-attachments/assets/93e541dc-8487-4dcf-a9a0-95ad5ca94453)

## ✨ 产品特色

- **本地优先、隐私默认**：演示文稿、模板、图片、字体与 API 密钥默认保存在本机 `app_data` 目录，支持本地模型和离线环境。
- **模型自选、拒绝锁定**：可连接 Ollama、LM Studio 等本地模型，也可接入 OpenAI、DeepSeek、Anthropic、Google、Azure OpenAI、Amazon Bedrock 等模型服务。
- **模板即资产**：内置 16 套模板、383 个版式，支持预览、复制为自定义模板，以及从 PPT 导入生成模板。
- **生成不是终点**：所有生成结果都进入可视化编辑器，支持拖拽、缩放、改字、换图、图表编辑与 AI 对话改稿。
- **可编辑交付**：导出可继续编辑的 PowerPoint（`.pptx`）与 PDF，而不是不可修改的图片快照。
- **多端与可集成**：提供 Electron 桌面端、Docker 私有部署、REST API、异步任务、Webhook 与 MCP 服务。
- **完全开源**：采用 Apache 2.0 许可证，源码可查看、修改和二次开发。

## 🎯 目标用户

| 用户 | 典型场景 | 核心诉求 |
| --- | --- | --- |
| 学生与教师 | 课程汇报、答辩、教学课件、竞赛路演 | 上手快、中文模板、文档一键转 PPT、导出不乱版 |
| 职场人士 | 周报月报、客户提案、领导汇报、复盘总结 | 专业版式、数据图表、AI 改稿效率、数据隐私 |
| 模板创作者 | 团队模板、品牌风格、课件模板沉淀 | 模板可编辑、可复制、可导入、可复用 |
| 管理员与开发者 | 团队部署、系统集成、自动化生成 | 管理后台、API Key、异步任务、Webhook、MCP |

## 🔧 核心功能

T0办公围绕“准备 → 生成 → 编辑 → 交付 → 沉淀”组织功能：

1. **新建演示与配置**：输入提示词，或上传 DOCX、PPTX、XLSX、PDF、TXT、图片等文档，配置页数、语言、语气、详略和模板，并在标准/智能模式之间切换。
2. **大纲生成与确认**：流式生成大纲，支持逐页要点编辑、拖拽排序、重新生成，再进入幻灯片生成。
3. **智能演示生成**：通过异步任务自适应选择版式，适合直接成稿。
4. **AI 对话改稿**：在编辑器中用自然语言修改指定页面，支持快捷指令与会话历史。
5. **可视化编辑器**：支持画布拖拽、缩放、对齐吸附、文本编辑、12 类图表、27 类信息图、表格、图片、图标、形状、撤销/重做与自动保存。
6. **模板库**：浏览 16 套内置模板（383 个版式），预览版式、复制为自定义模板、导入 PPT 生成模板，并管理自己的模板资产。
7. **多模型设置**：支持 17 种文本模型、10 种图像模型和多个联网搜索提供商，提供连接测试与本地密钥保存。
8. **导出交付**：导出可编辑 PPTX 与 PDF，并进行导出前预检；文件按用户隔离保存。
9. **工作台与社区**：管理历史演示文稿，支持搜索、复制、删除、续编，以及浏览社区作品和模板。
10. **桌面端、API 与管理后台**：提供 Electron 桌面应用、REST API、API Key、异步任务、Webhook、MCP 和管理后台。

## 🖥️ 界面预览

<p align="center">
  <img src="./readme_assets/images/banner_bg.gif" alt="T0办公 AI 演示生成与编辑流程" />
</p>

<p align="center">
  <img src="./readme_assets/images/drag-and-edit.gif" alt="T0办公幻灯片拖拽编辑" />
</p>

<p align="center">
  <img src="./readme_assets/images/features.png" alt="T0办公功能：自定义设计、AI 生成、自带模型密钥、内置模板" />
</p>

<p align="center">
  <img src="./readme_assets/images/chatgpt-2-1.png" alt="使用已有 ChatGPT 订阅创建演示文稿" />
</p>

### 内置模板

| 模板 | 适用场景 |
| --- | --- |
| Momentum | 销售报告、策略演示、数据叙事 |
| Dynamic | 创意提案、视觉故事、高影响力演示 |
| Executive | 管理汇报、战略规划、决策报告 |
| General | 商务、教育和日常主题的通用版式 |
| Modern | 产品、创业与作品集演示 |
| Standard | 专业报告、提案和公司介绍 |

更多模板可在应用内的模板库查看，也可把自己常用的 PPT 转成 AI 可生成模板。

## 🚀 运行方式

### 方式一：Electron 桌面端

前置条件：Node.js LTS、npm、Python 3.11，以及 [uv](https://docs.astral.sh/uv/)。

```bash
cd electron
npm run setup:env
npm run dev
```

构建安装包：

```bash
npm run build:all
npm run dist
```

安装包输出在 `electron/dist`。macOS 公证打包说明见 [docs/macos/dev/direct-distribution.md](./docs/macos/dev/direct-distribution.md)。

### 方式二：Docker

本仓库的 `docker-compose.yml` 在当前流程下从源码构建服务。启动：

```bash
docker compose up production
```

浏览器打开 <http://localhost:5001>。如需更换端口，可设置 `PRESENTON_HTTP_HOST_PORT`，例如：

```bash
PRESENTON_HTTP_HOST_PORT=8080 docker compose up production
```

也可以直接用官方上游镜像启动（镜像名仍为上游项目标识）：

```bash
docker run -it --name t0-office -p 5001:80 -v "./app_data:/app_data" ghcr.io/presenton/presenton:latest
```

Windows PowerShell：

```powershell
docker run -it --name t0-office -p 5001:80 -v "${PWD}\app_data:/app_data" ghcr.io/presenton/presenton:latest
```

### 方式三：分别启动前后端

前端：

```bash
cd servers/nextjs
npm install
npm run dev
```

后端：

```bash
cd servers/fastapi
uv sync
python server.py
```

## ⚙️ 部署与配置

项目的技术配置名沿用上游标识，以保证 Docker Compose、环境变量、数据库迁移与现有部署脚本继续可用。

| 配置项 | 默认值 | 用途 |
| --- | --- | --- |
| `PRESENTON_PUBLIC_URL` | 空 | 面向浏览器的访问地址，用于生成下载、编辑和预览链接 |
| `PRESENTATION_GENERATION_MODE` | `both` | 生成模式：`both`、`standard` 或 `smart` |
| `LLM` | 空 | 文本模型提供商，如 `openai`、`deepseek`、`ollama`、`anthropic` 等 |
| `IMAGE_PROVIDER` | 空 | 图像服务，如 `pexels`、`pixabay`、`gemini_flash`、`gpt-image-2`、`ollama` 兼容服务等 |
| `PRESENTON_COMMUNITY_ENABLED` | `true` | 是否启用社区画廊；离线环境设为 `false` |
| `PRESENTON_COMMUNITY_API_URL` | 官方社区 API | 社区画廊的数据来源 |
| `DATABASE_URL` | 空 | 数据库地址；为空时使用 `app_data` 下的 SQLite |
| `AUTH_USERNAME` / `AUTH_PASSWORD` | 空 | 首次启动时创建主管理员 |
| `DISABLE_ANONYMOUS_TRACKING` | `false` | 设为 `true` 可关闭匿名统计 |
| `PRESENTON_HTTP_HOST_PORT` | `5001` | Docker 宿主机端口 |

完整环境变量表见上游项目的部署文档；本仓库的 `docker-compose.yml` 列出了当前实际透传的配置项。

### 本地模型

以 Ollama 为例：

```bash
docker run -it --name t0-office -p 5001:80 \
  -e LLM="ollama" \
  -e OLLAMA_MODEL="llama3.2:3b" \
  -e IMAGE_PROVIDER="pexels" \
  -e PEXELS_API_KEY="your-key" \
  -v "./app_data:/app_data" \
  ghcr.io/presenton/presenton:latest
```

更多模型与图像服务配置可在应用内的设置页完成。

### 多用户与隐私

- 首个注册账号成为主管理员，可在 **Admin → Users** 中创建、重置或移除其他账号。
- 每个账号拥有私有工作区，演示文稿、模板、任务和上传文件彼此隔离。
- 管理员可在 **Admin → API keys** 中创建用户级 API Key。
- 离线或受控网络环境建议设置 `PRESENTON_COMMUNITY_ENABLED=false`。

## 🔌 API 与 MCP

T0办公提供 REST API 与 MCP（Streamable HTTP）端点。启用认证后，REST 与 MCP 使用同一种由管理员创建的用户级 API Key。

```json
{
  "servers": {
    "t0-office": {
      "url": "http://localhost:5001/mcp",
      "type": "http",
      "headers": {
        "Authorization": "Bearer sk-presenton-YOUR_KEY"
      }
    }
  }
}
```

生成演示文稿示例：

```bash
curl \
  -X POST http://localhost:5001/api/v1/ppt/presentation/generate \
  -H "Authorization: Bearer sk-presenton-YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "人工智能课程期末汇报",
    "n_slides": 8,
    "language": "Chinese",
    "template": "general",
    "export_as": "pptx"
  }'
```

API Key 的前缀和环境变量名属于运行协议的一部分，目前仍沿用上游标识；这不影响产品名称显示为 T0办公。

## 📁 项目结构

```text
T0办公/
├── servers/nextjs/       # Next.js 前端与编辑器
├── servers/fastapi/      # FastAPI 后端、生成流程与 API
├── electron/             # Electron 桌面应用
├── templates/            # 16 套内置模板
├── scripts/              # 构建、转换、导出与安全检查脚本
├── docs/                 # 生成模式、模板与部署说明
└── docker-compose.yml    # 本地私有部署配置
```

## 👥 课程项目团队

| 成员 | 分工 |
| --- | --- |
| 肖扬 | 需求分析 |
| 王翊嘉 | 架构设计 |
| 王文正 | 后端开发 |
| 何广奇 | 前端开发 |

本项目对应《人机交互与设计心理学》课程期末综合实践，报告版本为 `0.9.12-beta`。

## 📄 许可证

本项目基于 [Presenton](https://github.com/presenton/presenton) 定制，继续使用 [Apache License 2.0](./LICENSE)。
