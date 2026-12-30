<p align="center">
  <img src="images/shanbay.png" width="56" height="56" alt="扇贝">
</p>

<h1 align="center">扇贝翻译插件</h1>

<p align="center">在 Zotero 里划词翻译、生成中英对照 PDF，也能在电脑和 iPad 上读双语网页。</p>

<p align="center">
  <a href="https://shanbay.github.io/shanbay-translate/"><strong>中文使用指南</strong></a> · <a href="https://shanbay.github.io/shanbay-translate/en/"><strong>English Docs</strong></a>
</p>

<p align="center">
  <a href="https://web.shanbay.com/bay-translate/download">下载浏览器插件</a> · <a href="https://apps.apple.com/cn/app/id6802539928">安装 iPad Safari 扩展</a> · <a href="https://web.shanbay.com/bay-translate/pdf">在线翻译 PDF</a> · <a href="https://web.shanbay.com/bay-translate/zotero">下载 Zotero 插件</a>
</p>

## 什么情况下适合选择扇贝翻译插件？

**研究生做文献综述，要从几十篇英文论文里挑出几篇精读。** 先读摘要里的研究对象、方法和结论。哪一句影响你判断这篇论文要不要细读，就[选中那一句看翻译和句子结构](docs/selection.md)。确定要精读的论文，再生成中英对照 PDF。

**给 Zotero 选插件，想把读论文和记专业词汇放在一起。** 如果你经常反复查同一个词，可以在 Zotero 里用扇贝翻译查词，加入生词本后在手机上的扇贝单词 App 复习。下次读同一领域的论文，打开「生词本」高亮，就能在新的上下文里认出它。

**准备组会，需要一份能随时重看的双语 PDF。** 已经用 Zotero 管理论文，可以[在原条目下生成左右对照附件](docs/translate-pdf.md)，讲到图表时直接核对英文图注。临时收到一份 PDF、还没装 Zotero，也可以[在浏览器里上传并导出双语 PDF](docs/online-pdf.md)。

## 在 Zotero 里怎么安装扇贝、划词翻译和翻译整篇论文？

扇贝翻译插件（Shanbay Translation）适合在 **Zotero 10 / 11** 里读英文论文、查词并复习专业词汇的人。Windows 和 macOS 上安装后登录扇贝账号即可，无需安装 Python 或自备 API Key。

[下载 Zotero 插件（GitHub Releases）](https://github.com/shanbay/shanbay-translate/releases/latest) · [安装图解](docs/install.md) · [English documentation](https://shanbay.github.io/shanbay-translate/en/)

| 阅读时遇到的问题 | 在 Zotero 里怎么做 | 结果在哪看 |
| --- | --- | --- |
| 摘要里每个词都认识，整句话却读不懂 | [选中整句，打开「长难句分析」](docs/selection.md) | 在原文旁看译文，拆出主语、谓语和修饰关系 |
| 想把论文里的术语带到手机上复习 | [单击单词，加入生词本](docs/selection.md) | 用同一账号在扇贝单词 App 复习，也能在下一篇论文里高亮这些词 |
| 组会上要对照英文图注讲实验结果 | [点击阅读器右侧绿色扇贝图标，选择「左右对照」并生成](docs/translate-pdf.md) | 展开原文献条目，打开新增的中英对照 PDF，原件也在 |
| 笔记本屏幕太窄，左右两栏看不清 | [改选「逐段对照」](docs/translate-pdf.md) | 在同一份附件里读一段英文，紧接着看中文 |

**全文翻译会上传 PDF。** 如果论文必须留在本机，请勿使用云端全文翻译。生成前请确认文件页数和账户积分符合[使用条件](docs/translate-pdf.md)。

### 双语 PDF 是什么样的？

看下面这篇光学论文的图 6。读中文图注时，可以直接在左侧英文里核对黑色曲线和红色虚线各代表什么，再对照下方公式（10.1）的下标。两种语言排在同一页，重新打开译文附件时仍能对照阅读。

![Zotero 生成的左右对照版。左侧英文，右侧中文，可在同一页核对图 6 的图注与公式编号](images/bilingual-pdf.png)

[安装 Zotero 插件](docs/install.md) · [翻译全文与查找附件](docs/translate-pdf.md) · [论文划词与长难句分析](docs/selection.md)

<details>
<summary>查看逐段对照示例</summary>

![逐段对照模式下，英文段落下方紧跟对应的中文译文](images/paragraphs.jpg)

</details>

<details>
<summary>查看纯译文示例</summary>

<p align="center">
  <img src="images/translated-pdf.png" width="580" alt="同一篇论文第 13 页的纯译文，图 6 下方是中文图注，正文中仍能看到公式和编号">
</p>

</details>

<details>
<summary>查看 Zotero 常见问题（兼容版本、积分、扫描件等）</summary>

**Zotero 11 能用吗？**

可以。[v0.1.14 发布说明](https://github.com/shanbay/shanbay-translate/releases/tag/v0.1.14)标明支持 Zotero 10.0 至 11.x。如果你还在使用 0.1.9，请先[更新插件](docs/install.md)。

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

</details>

## 电脑上读英文网页

读同一篇文章，可以先看右侧摘要，再决定要不要读全文。

- **只看摘要**　展开扇贝悬浮球，点[选区翻译](https://shanbay.github.io/shanbay-translate/zh/guide/region.html)。把鼠标移到右侧的 *Key Takeaways*，等边框圈住整块摘要再点一下。
- **通读全文**　点悬浮球开启[整页翻译](https://shanbay.github.io/shanbay-translate/zh/guide/web-translation.html)，选「双语对照」。读完一段英文，往下就能核对中文。

| 选区翻译 | 整页翻译 |
| --- | --- |
| [![只有右侧摘要显示译文，左侧正文保留英文](images/web-region.png)](images/web-region.png) | [![正文和右侧摘要均显示中英对照](images/web-page.png)](images/web-page.png) |

第一句里有个词 *serendipity*。选中它，点扇贝图标看释义。两支团队碰巧在同一场会议相遇，中文里可以说「机缘巧合」。想记住这个词，点「加入生词本」，晚上打开扇贝单词 App 就能复习。

[安装与网页翻译图解](docs/browser.md) · [划词、长难句与生词本](docs/web-vocabulary.md) · [高亮正在学的词](https://shanbay.github.io/shanbay-translate/zh/guide/highlights.html)

## 在 iPad 的 Safari 里读外刊

从 [App Store](https://apps.apple.com/cn/app/id6802539928) 安装扇贝翻译插件。在 Safari 里打开文章，轻点搜索栏旁的扩展按钮，进「管理扩展」启用扇贝翻译，允许访问当前网站。刷新后轻点扇贝悬浮球，选「双语对照」。

> Farmers plant hedges to **shelter** young trees from the wind.<br>
> 农民种植树篱，为幼树挡风。

熟悉的 *shelter* 在这里是动词。选中它，打开扇贝词卡，点「加入生词本」。在手机上用同一个扇贝账号登录，就能在扇贝单词 App 里找到它。

[在 iPad 上启用扩展、查词和复习](docs/ipad-safari.md) · [切换双语和原文](https://shanbay.github.io/shanbay-translate/zh/guide/ipad-web.html)

## 在浏览器里翻译英文 PDF

收到一篇英文论文，可以直接在[扇贝 PDF 翻译](https://web.shanbay.com/bay-translate/pdf)登录，[上传文件或导入网页中的 PDF](https://shanbay.github.io/shanbay-translate/zh/guide/pdf-online.html)。直接上传文件无需安装浏览器扩展或 Zotero。等解析完成，点「开始阅读」，就可以选择左右对照看图表，或逐段对照读摘要。

![网页版 PDF 翻译的上传区，可拖入 PDF 或选择文件](images/online-upload.png)

下次接着读，打开网页里的「我的文档」。要把中英对照版带到组会上，等全文译完后，点「导出 → 左右对照 → 导出 PDF」，从浏览器下载记录打开文件。**阅读时选的排版和导出时选的排版可以不同。**

[上传、导入和导出 PDF](docs/online-pdf.md) · [页数、积分与导出问题](https://shanbay.github.io/shanbay-translate/zh/guide/pdf-help.html)

## 关于本仓库

本仓库提供扇贝翻译插件的使用文档和 [Zotero 安装包](https://github.com/shanbay/shanbay-translate/releases/latest)。插件未开源。也可以从扇贝官网下载[浏览器插件](https://web.shanbay.com/bay-translate/download)或 [Zotero 插件](https://web.shanbay.com/bay-translate/zotero)。

[扇贝翻译用户使用协议](https://web.shanbay.com/bay-translate/terms)
