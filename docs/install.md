# Zotero 10 / 11 如何安装扇贝翻译插件？XPI 和 ZIP 怎么选？

Windows 和 macOS 都可以从 [GitHub Releases](https://github.com/shanbay/shanbay-translate/releases/latest) 下载扇贝翻译插件。展开 **Assets**，选择以 `.xpi` 结尾的文件。在 Zotero 里用「从文件安装插件」打开它，无需解压。

## 1. 先看版本，再选安装包

以 [v0.1.14](https://github.com/shanbay/shanbay-translate/releases/tag/v0.1.14) 为例，支持 Zotero 10.0 至 11.x。Windows 在「帮助 → 关于 Zotero」查看版本号，macOS 在「Zotero → 关于 Zotero」查看。

| 下载位置 | 文件 | 怎么用 |
| --- | --- | --- |
| GitHub Releases → Assets | `bay-translate-zotero-0.1.14.xpi`（版本号随发布变化） | 直接安装 |
| [扇贝官网下载页](https://web.shanbay.com/bay-translate/zotero) | `shanbay-zotero.zip` | 保持压缩，直接安装 |
| GitHub 的 Code → Download ZIP 或 Source code | 仓库文件压缩包 | 仅含仓库内容，不能作为插件安装 |

## 2. 在 Zotero 里安装

1. 打开 Zotero 桌面客户端，选择「工具 → 插件」。
2. 点击插件管理窗口的齿轮，选择「Install Plugin From File…」（从文件安装插件）。
3. 选中下载的 XPI 或官网原始 ZIP 文件，按提示完成安装。回到插件列表，确认扇贝翻译插件已启用。

下图以官网下载的 ZIP 为例，XPI 也从同一菜单安装。

![从 Zotero 工具菜单打开插件管理，选择从文件安装](../images/install.jpg)

## 3. 打开一篇论文试用

展开文献条目，双击下面的英文 PDF。按提示登录扇贝账号，使用扇贝提供的翻译服务无需自行配置 API Key。

- **查一个词**　单击正文里的英文单词，查看释义和例句。
- **读懂一句话**　选中整句，根据设置点击翻译图标或直接查看译文。[查看划词和长难句教程](selection.md)
- **翻译整篇论文**　点击阅读器右侧的绿色扇贝图标，选择导出形式，再点击「生成」。[查看全文翻译教程](translate-pdf.md)

## 安装失败或找不到入口怎么办？

| 遇到的情况 | 先检查这里 |
| --- | --- |
| 提示插件与当前版本不兼容 | 同时核对 Zotero 和插件的版本。若使用 Zotero 11 和旧版插件 0.1.9，请从官网重新下载安装新版。 |
| 选不到安装文件，或提示文件无效 | 确认没有选到 Source code 压缩包。若官网 ZIP 已自动解压，可改用 Releases 里的 XPI。 |
| 只看到标题、作者和摘要 | 当前打开的是文献条目。展开条目，双击 PDF 附件进入阅读器。 |
| 已打开 PDF，但没有扇贝图标 | 在「工具 → 插件」里确认扇贝翻译插件已启用，再重新打开 PDF。 |
| 能单击查词，选中句子却没有译文 | 打开「设置 → 扇贝翻译 → 划词翻译」，检查功能开关和打开方式。 |

[返回扇贝翻译插件首页](../README.md)
