<p align="center">
  <img src="images/shanbay.png" width="56" height="56" alt="扇贝">
</p>

<h1 align="center">扇贝翻译插件</h1>

<p align="center">在电脑或 iPad 上对照中英文读网页。读论文时，可以在线翻译 PDF，也可以在 Zotero 里生成双语版。</p>

<p align="center">
  <a href="https://shanbay.github.io/shanbay-translate/"><strong>中文使用指南</strong></a> · <a href="https://shanbay.github.io/shanbay-translate/en/"><strong>English Docs</strong></a>
</p>

<p align="center">
  <a href="https://web.shanbay.com/bay-translate/download">下载浏览器插件</a> · <a href="https://web.shanbay.com/bay-translate/zotero">下载 Zotero 插件</a>
</p>

| 阅读场景 | 使用方法 |
| --- | --- |
| 电脑浏览器 | [整页翻译](https://shanbay.github.io/shanbay-translate/zh/guide/web-translation.html)可逐段对照中英文。只想读其中一段，用[选区翻译](https://shanbay.github.io/shanbay-translate/zh/guide/region.html)点选那一块，其他地方保留原文。 |
| iPad Safari | 在 Safari 中[启用扇贝翻译插件](https://shanbay.github.io/shanbay-translate/zh/guide/ipad-install.html)，[对照中英文读外刊](https://shanbay.github.io/shanbay-translate/zh/guide/ipad-web.html)，查到的词可以[存进扇贝生词本](https://shanbay.github.io/shanbay-translate/zh/guide/ipad-vocabulary.html)。 |
| 在线 PDF | 在[扇贝 PDF 翻译](https://web.shanbay.com/bay-translate/pdf)登录后，[上传或导入英文 PDF](https://shanbay.github.io/shanbay-translate/zh/guide/pdf-online.html)，对照阅读后可[导出双语版](https://shanbay.github.io/shanbay-translate/zh/guide/pdf-export.html)。无需安装 Zotero。 |
| Zotero | 按[安装教程](docs/install.md)装好插件，打开论文即可[翻译全文](docs/translate-pdf.md)或[划词翻译、分析长难句](docs/selection.md)。[译文保存在原文献条目下](https://shanbay.github.io/shanbay-translate/zh/guide/saved-files.html)。 |

## 在 Zotero 里对照阅读英文论文

支持 Windows 和 macOS 上的 **Zotero 10 / 11**，无需自行配置 API Key。生成译文时可以选择左右对照、逐段对照或纯译文。

![扇贝翻译插件生成的左右对照 PDF，左侧是英文原文，右侧是中文译文，可对照图 6、图注和公式](images/bilingual-pdf.png)

**左右对照**　图 6 里的黑色曲线和红色虚线分别代表什么？先看右侧的中文图注，再对照左侧的 *black curve* 和 *red dashed line*。往下读到公式（10.1），也能在同一页核对两边的符号。

<details>
<summary><strong>逐段对照</strong>　读一段英文，紧接着看中文，适合用笔记本精读摘要。</summary>

![逐段对照模式下，英文段落下方紧跟对应的中文译文](images/paragraphs.jpg)

</details>

<details>
<summary><strong>纯译文</strong>　先通读中文，找出值得精读的段落。</summary>

<p align="center">
  <img src="images/translated-pdf.png" width="580" alt="同一篇论文第 13 页的纯译文，图 6 下方是中文图注，正文中仍能看到公式和编号">
</p>

</details>

## 在原句里查词、复习生词

图 6 下方的 **correspond** 是什么意思？点开词卡，会看到“相对应”和“通信”两种释义。读到 *smaller values correspond to a lower envelope*，就能看出这里的 *correspond to* 表示“与……相对应”。

在词卡上可以听英美发音、查看例句，或点「加入生词本」。选中整句后，可以在「翻译」和「长难句分析」之间切换。[查看划词翻译和长难句分析图解](docs/selection.md)

<details>
<summary>查看 <strong>correspond</strong> 的查词卡片</summary>

<p align="center">
  <img src="images/lookup-correspond.jpg" width="600" alt="点击原文中的 correspond，弹出包含发音、释义、查看例句和加入生词本的词卡">
</p>

</details>

打开「高亮单词」，论文里正在学的词会被标出来。点一下右下角「生词本」里的 **level**，就能在原文中找到它。这里的 *expected loss level* 指的是“预期损耗水平”。

![Zotero 阅读器中，点击本页生词本里的 level，左侧英文原文的 expected loss level 中出现定位圈](images/word-list.png)

## 在 Zotero 里生成第一份译文

1. 确认电脑上安装的是 Zotero 10 或 11，再从[扇贝官网下载](https://web.shanbay.com/bay-translate/zotero) `shanbay-zotero.zip`，无需解压。
2. 打开 Zotero，进入「工具 → 插件」，点击齿轮，选择「从文件安装插件」，选中下载的 ZIP 文件。[查看安装图解](docs/install.md)
3. 打开文献条目下的英文 PDF，按提示登录扇贝账号。点击阅读器右侧的绿色扇贝图标，选择「左右对照」「逐段对照」或「纯译文」，点击「生成」。[查看操作图解](docs/translate-pdf.md)

**译文保存在原文献条目下，原 PDF 会保留。** 下次打开文献库，展开这篇论文，双击想读的版本即可。下图是生成逐段对照译文后的样子。

<img src="images/attachments.png" width="500" alt="同一条目下，PDF 是原文，PDF - 扇贝翻译（逐段对照）是新生成的译文">

## Zotero 常见问题

**Zotero 11 能用吗？**

扇贝翻译插件 0.1.11 的[兼容版本说明](https://apiv3.shanbay.com/bay-translate/zotero/update.json)列出了 Zotero 10 和 11。如果你还在使用 0.1.9，请先[更新插件](docs/install.md)。

**在 Zotero 里翻译论文需要申请 API Key 吗？**

使用扇贝提供的翻译服务，按提示登录扇贝账号即可，无需申请或填写第三方翻译服务的 API Key。

**右键菜单里找不到「翻译 PDF」，从哪里开始？**

展开文献条目，双击英文 PDF。进入阅读器后，点击右侧的绿色扇贝图标。想把中英文放在同一页，选「左右对照」再点「生成」。[看入口截图和双语 PDF 示例](docs/translate-pdf.md)

**已经在用扇贝单词 App，怎么在论文里复习今天背的词？**

用同一个扇贝账号登录，在「设置 → 扇贝翻译 → 高亮单词」中打开「今日单词」。如果只想看自己收藏过的词，单独打开「生词本」即可。

**开了会员还需要积分吗？**

需要。免费版每份 PDF 最多 **10 页**，会员每份最多 **200 页**。两者都需要足够的积分才能翻译全文。点击查词、加入生词本和单词书高亮不消耗积分。[查看会员权益](https://web.shanbay.com/bay-translate/membership)

**扫描版 PDF 能翻译吗？**

纯图片的扫描件需要先做文字识别（OCR）。另存为能选中文字的 PDF 后，在 Zotero 中打开新文件再翻译。

## 关于本仓库

本仓库提供扇贝翻译插件的安装和使用文档。插件未开源，请从扇贝官网下载[浏览器插件](https://web.shanbay.com/bay-translate/download)或 [Zotero 插件](https://web.shanbay.com/bay-translate/zotero)。

[扇贝翻译用户使用协议](https://web.shanbay.com/bay-translate/terms)
