# Zotero 划词翻译：怎样分析论文长难句，把生词同步到扇贝单词？

用 Zotero 打开英文 PDF，选中一句话，点击扇贝翻译插件的翻译图标。在弹窗中看中文译文，切到「长难句分析」就能查看句子成分。只想查一个单词时，单击它就能看到词卡。

[下载扇贝翻译插件](https://web.shanbay.com/bay-translate/zotero) · [安装教程](install.md) · [PDF 全文翻译](translate-pdf.md)

## 1. 选中一句话，看中文翻译

读摘要时，遇到一句很长的研究结论，可以从句首选到句号，把限定条件一起选进去。按提示登录扇贝账号后即可使用扇贝的翻译服务，无需自行申请 API Key。

<img src="../images/sentence-translation.jpg" width="560" alt="Zotero 英文论文中选中 This theory 开头的句子，弹窗的翻译标签下显示整句中文译文">

## 2. 看懂每个单词，还是不知道句子在说什么？

保留选中的原句，在同一个弹窗里点击「长难句分析」。以下面这句话为例，先找出作者说的是谁、做了什么，再看后面的修饰语。

> This theory isolates nonadiabatic loss arising from the geometric phase in integrated photonic bends with continuously varying curvature.

- **This theory** 是主语，指上文提到的理论。
- **isolates** 是谓语，表示把某一部分单独分离出来。
- **nonadiabatic loss** 是宾语的核心，指非绝热损耗。
- **arising from the geometric phase** 修饰前面的 *loss*，说明这种损耗源于几何相位。

这样回看原文，就能分清作者在说“这种理论分离出了哪种损耗”，以及“这种损耗从哪里来”。

<img src="../images/sentence-analysis.jpg" width="500" alt="同一句话的长难句分析，This theory、isolates 和后面的宾语分别标注">

## 3. 怎么设置选中后自动翻译？

打开 Zotero 的「设置 → 扇贝翻译 → 划词翻译」，在「打开方式」里选一种。

- **点击图标**　选中文字后再点图标。经常选中文本做摘录、加批注时，可以选这一项。
- **直接触发**　选中文字就打开弹窗。连续读几句难懂的英文时，可以少点几次鼠标。

如果弹窗里只有翻译，看不到句子分析，检查下方是否已开启「长难句分析」。

<img src="../images/selection-settings.jpg" width="590" alt="划词翻译设置中可选择点击图标或直接触发，并分别开启划词翻译和长难句分析">

## 4. 怎么把论文里的生词留到以后复习？

以上面的 *loss* 为例，光学论文里的 *nonadiabatic loss* 指「非绝热损耗」。单击 *loss*，在词卡里看释义、听发音，点击「加入生词本」。如果平时用扇贝单词 App 背词，登录同一个扇贝账号，就能在 App 里复习这些词。

想在下一篇论文里认出这个词，可以打开「设置 → 扇贝翻译 → 高亮单词」，勾选「生词本」。想看看今天背的词在论文里怎么用，就选「今日单词」。也可以按当前单词书标记「已学词」或「未学词」。

<img src="../images/word-highlights.jpg" width="520" alt="高亮单词设置可分别标记今日单词、生词本、已学词和未学词，并查看当前单词书">

## 只有一篇论文划词没反应，怎么办？

试着从 PDF 里复制一行英文，粘贴到文本编辑器里。如果选不到文字，或者粘贴出来是乱码，先换一份文字版 PDF 试试。纯图片扫描件需要先做文字识别（OCR），再打开识别后的文件。

[返回扇贝翻译插件首页](../README.md) · [生成中英对照 PDF](translate-pdf.md)
