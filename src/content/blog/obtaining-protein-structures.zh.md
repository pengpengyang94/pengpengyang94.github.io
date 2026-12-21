---
postSlug: obtaining-protein-structures
order: 4
title: "蛋白三维结构的获取"
description: "若需要了解的蛋白三维结构已经被其他人解析出来，直接打开PDB官网搜索下载即可，具体按照下图红框所示。将下载的PDB格式的文件用VMD打开即可对蛋白进行查看和修改。"
date: 2019-06-08
category: "蛋白结构与分子模拟"
lang: zh
draft: false
---
若需要了解的蛋白三维结构已经被其他人解析出来，直接打开[PDB官网](http://www.rcsb.org/)搜索下载即可，具体按照下图红框所示。将下载的**PDB格式的文件**用**VMD**打开即可对蛋白进行查看和修改。

<img src="/images/blog/obtaining-protein-structures/4-1.png" width="500" height="239" alt="若需要了解的蛋白三维结构已经被其他人解析出来，直接打开PDB官网搜索下载即可，具体按照下图红框所示。将下载的PDB格式的文件用VMD打开即可对蛋白进行查看和修改。（图 4-1）" loading="lazy" decoding="async" />

若是不幸还没有解析出来，有两条路可以走，土豪可以自己做提取蛋白做核磁来解析三维结构，贫民可以网站或者计算机预测三维结构，本文主要介绍贫民路线，预测三维结构。

## 蛋白质三维结构的预测

预测结构的流程如下图所示，四种方法**从上到下**依次进行，至获得合格模型。

<img src="/images/blog/obtaining-protein-structures/4-2.png" width="600" height="187" alt="预测结构的流程如下图所示，四种方法从上到下依次进行，至获得合格模型。（图 4-2）" loading="lazy" decoding="async" />

上图中的4种手段分为对应4类方法：（按照下面顺序依次进行预测，因计算量依次递增）
1. 同源建模法预测：SWISS-MODEL
1. 穿线法：I-TASSER
1. 从头计算法：QUARK
1. 综合法：ROBETTA

### SWISS-MODEL

[SWISS-MODEL官网](https://www.swissmodel.expasy.org/)

根据一般有相似氨基酸序列的蛋白具有相似的三维结构的原理进行结构预测。
具体步骤如下：
1.官网点击 **Start Modeling**进入预测界面。

<img src="/images/blog/obtaining-protein-structures/4-3.png" width="500" height="114" alt="1.官网点击 Start Modeling进入预测界面。（图 4-3）" loading="lazy" decoding="async" />

2.将**氨基酸序列**复制进入序列框，也可以上传整理好的氨基酸序列；放入序列后点击 **Build Model** 会跳转到***running*** 界面，等待数分钟后查看结果。

<img src="/images/blog/obtaining-protein-structures/4-4.png" width="500" height="200" alt="2.将氨基酸序列复制进入序列框，也可以上传整理好的氨基酸序列；放入序列后点击 Build Model 会跳转到*running* 界面，等待数分钟后查看结果。（图 4-4）" loading="lazy" decoding="async" />

**3.结果界面说明**

<img src="/images/blog/obtaining-protein-structures/4-5.png" width="600" height="327" alt="3.结果界面说明（图 4-5）" loading="lazy" decoding="async" />

首先查看**模板相似度（Seq Identity）**，如果想要发表在文章中，要求**不低于 30 %**，如果放在毕业论文中，不低于 20 %就可以。

相似度满足要求后下构建的模型文件，上图中 **Structure Assessment** 中可以选择 **pdb** 格式的文件下载，点击最上方下载图标同样也能获得 **pdb** 文件，只不过此处下载的是一份完整的报告，解压后点击**html结尾**的文件即可打开报告，再点击下图中红圈部分会显示 **pdb** 文件的具体内容，根据**浏览器地址栏**显示的路径即可找到对应文件的位置。

<img src="/images/blog/obtaining-protein-structures/4-6.png" width="500" height="83" alt="相似度满足要求后下构建的模型文件，上图中 Structure Assessment 中可以选择 pdb 格式的文件下载，点击最上方下载图标同样也能获得 pdb 文件，只不过此处下载的是一份完整的报告，解压后点击html结尾的文件即可打开报告，再点击下图中红圈部分会显示 pdb 文件的具体内容，根据浏览器地址栏显示的路径即可找到对应文件的位…（图 4-6）" loading="lazy" decoding="async" />

SWISS-MODEL自带两种评分如下：
- GMQE：可信范围 0~1，数值越大，质量越高
- QMEAN：可信范围 -4~0，数值越接近于0，质量越高

### I-TASSER

[ I-TASSER官网](https://zhanglab.ccmb.med.umich.edu/I-TASSER/)

据PDB官网统计，已知蛋白结构约十万个，但是其中不同的结构拓扑只有1393个，08年以后就没有新的结构拓扑产生，I-TASSER就是基于此情况，选择匹配能量最低的结构拓扑来预测三维结构。

具体操作如下：
1.进入官网提交序列、填写邮箱及密码，最后点击 **Run I-TASSER**即可。

有几点需要注意：

- 邮箱必须为教育邮箱，即edu结尾的邮箱
- 新邮箱需要注册后使用，会向该邮箱发送注册信息，重点是获得注册密码，密码包含空格
- 需要等待时间较长，约 2-3天 才能获取结果

<img src="/images/blog/obtaining-protein-structures/4-7.png" width="500" height="399" alt="- 需要等待时间较长，约 2-3天 才能获取结果（图 4-7）" loading="lazy" decoding="async" />

2.成功提交后会提示下图信息，会给你一个ID和网址。

有几点需要注意：

- 网址因为需要用来查看结果，所以可以记住，当然邮箱中也会收到邮件提示运行结束

<img src="/images/blog/obtaining-protein-structures/4-8.png" width="500" height="58" alt="- 网址因为需要用来查看结果，所以可以记住，当然邮箱中也会收到邮件提示运行结束（图 4-8）" loading="lazy" decoding="async" />

-  ID可以用来查看所提交任务的相关信息，点击主界面中 **Queue** ，根据ID查看信息，如下图所示

<img src="/images/blog/obtaining-protein-structures/4-9.png" width="500" height="197" alt="- ID可以用来查看所提交任务的相关信息，点击主界面中 Queue ，根据ID查看信息，如下图所示（图 4-9）" loading="lazy" decoding="async" />

- 一个用户只能提交一个任务，一个IP只能提交一个任务

3.结果界面说明
分析结果[链接](https://zhanglab.ccmb.med.umich.edu/I-TASSER/output/S467066/)

从上到下依次为：
3.1 提交的序列
3.2 预测的二级结构
3.3 预测的残基可溶性（9表示完全暴露，0表示完全隐藏）
3.4 预测标准化B-factor

B因子可被看作是结构中不同部分的相对振动。低B因子的原子从属于结构中良好有序的部分，而高B因子的原子一般属于结构中非常柔性易变的部分。

3.5 建模所用的前10个模板基序列
**3.6 预测的5个模型**。下载预测模型的pdb文件如下图所示

<img src="/images/blog/obtaining-protein-structures/4-10.png" width="300" height="346" alt="3.6 预测的5个模型。下载预测模型的pdb文件如下图所示（图 4-10）" loading="lazy" decoding="async" />

上图中包含三个参数，含义如下：
- **C-score**：模型质量系数，在-5 ~ 2间，值**越大**模型质量**越高**
- **Estimated TM-score**：两两结构相似度系数，**> 0.5** 为**可信**模型，**< 0.17**为随机模型，**不可信**
- **Estimated RMSD**：两结构间距离偏差

3.7 PDB数据中与排名第一的模型相似的结构

如下图所示，可下载对应结构也能下载蛋白间三维建构的比对文件

<img src="/images/blog/obtaining-protein-structures/4-11.png" width="450" height="240" alt="如下图所示，可下载对应结构也能下载蛋白间三维建构的比对文件（图 4-11）" loading="lazy" decoding="async" />

3.8 功能预测

包括以下三项：

- 预测出可以与蛋白结合的配体及配体结合位点
- 酶及酶活位点
- PDB数据中与排名第一的模型相似的结构的蛋白的GO分析结果

### QUARK

[QUARK ONLINE](https://zhanglab.ccmb.med.umich.edu/QUARK/)

从头计算来预测三级结构适用于没有同源模板，且氨基酸序列200以内，模拟肽段在三维空间中所有可能的姿态，并计算出自由能最低的一个。

都是一个实验室构建的网站，所以操作和风格比较类似，具体步骤如下：
1.进入官网提交序列、填写邮箱及密码，最后点击 **Run QUARK**即可。

几点注意：

- 邮箱必须为教育邮箱，即edu结尾的邮箱
- 与I-TASSER密码不通用，需要重新注册

<img src="/images/blog/obtaining-protein-structures/4-12.png" width="500" height="579" alt="- 与I-TASSER密码不通用，需要重新注册（图 4-12）" loading="lazy" decoding="async" />

2.结果同样会发到邮箱中。

3.结果同I-TASSER类似，从上到下依次如下。
3.1 提交的序列
3.2 预测的二级结构
3.3 预测的残基可溶性（9表示完全暴露，0表示完全隐藏）
3.4 预测模型的的前5名：如下图点击 `Download Model 1`下载pdb文件即可。

<img src="/images/blog/obtaining-protein-structures/4-13.png" width="300" height="352" alt="3.4 预测模型的的前5名：如下图点击 Download Model 1下载pdb文件即可。（图 4-13）" loading="lazy" decoding="async" />

### ROBETTA

[ROBETTA官网](http://robetta.bakerlab.org/)

综合同源建模、穿线法和从头计算法，根据氨基酸序列分段，不同片段根据不同方法进行构建。

具体按照下图说明：

<img src="/images/blog/obtaining-protein-structures/4-14.png" width="500" height="374" alt="具体按照下图说明：（图 4-14）" loading="lazy" decoding="async" />

<img src="/images/blog/obtaining-protein-structures/4-15.png" width="500" height="281" alt="具体按照下图说明：（图 4-15）" loading="lazy" decoding="async" />

<img src="/images/blog/obtaining-protein-structures/4-16.png" width="500" height="266" alt="具体按照下图说明：（图 4-16）" loading="lazy" decoding="async" />

### 模型质量评估

模型预测出来后需要有3个评估软件认为合格才能用，下载PDB文件，提交到测评软件。

[**SAVES**](http://servicesn.mbi.ucla.edu/SAVES/)（⚠️ 链接已失效：HTTP 404，检查于 2026-12-20）一次性提供6个软件进行评估，其中有**三个通过**即表示模型可用。如下图提交pdb后，即可运行。

<img src="/images/blog/obtaining-protein-structures/4-17.png" width="300" height="340" alt="模型预测出来后需要有3个评估软件认为合格才能用，下载PDB文件，提交到测评软件。（图 4-17）" loading="lazy" decoding="async" />

网站默认不勾选CRYST，其余5个软件说明如下：

- **Verify 3D**
超过 **80%** 的残基拥有 **3D-1D score >= 0.2**，则模型质量**合格**，低于0.2的部分需要进一步修正。

<img src="/images/blog/obtaining-protein-structures/4-18.png" width="550" height="207" alt="超过 80% 的残基拥有 3D-1D score &gt;= 0.2，则模型质量合格，低于0.2的部分需要进一步修正。（图 4-18）" loading="lazy" decoding="async" />

- **ERRAT**
计算0.35 nm范围之内，不同的原子类型对之间形成的非键相互作用的数目（侧链）；得分 **>85 较好**，**晶体可达到 95**，**一般**来说结果在**91以内**。
- **PROVE**
与预先计算好的一系列标准体积的差别，用 z-score 来表示，显示模版蛋白质与待测蛋白之间的匹配程度，**越高越好**。
- **PROCHECK**
拉氏图检查Cα的两面角是否合理，合格的模型超过 **90 %** 的残基都应该落在**红色**（允许区域）和**正黄色**（额外允许区域），落到其他区域的残基应当查看并修正，按照下图所示查看拉氏图。

<img src="/images/blog/obtaining-protein-structures/4-19.png" width="250" height="297" alt="拉氏图检查Cα的两面角是否合理，合格的模型超过 90 % 的残基都应该落在红色（允许区域）和正黄色（额外允许区域），落到其他区域的残基应当查看并修正，按照下图所示查看拉氏图。（图 4-19）" loading="lazy" decoding="async" />

<img src="/images/blog/obtaining-protein-structures/4-20.png" width="300" height="374" alt="拉氏图检查Cα的两面角是否合理，合格的模型超过 90 % 的残基都应该落在红色（允许区域）和正黄色（额外允许区域），落到其他区域的残基应当查看并修正，按照下图所示查看拉氏图。（图 4-20）" loading="lazy" decoding="async" />

- **WHATCHECK**
提交的蛋白结构与正常结构之间的差异，指标非常多，所以获得结果比较慢，绿色多就是通过。

总的结果如下图所示：

<img src="/images/blog/obtaining-protein-structures/4-21.png" width="600" height="115" alt="总的结果如下图所示：（图 4-21）" loading="lazy" decoding="async" />

## 核酸突变对蛋白质的影响评判（侧重在线工具）

### PolyPhen-2

[PolyPhen-2官网](http://genetics.bwh.harvard.edu/pph2/)

PolyPhen-2 研究**核苷酸多态**和**表型**间的关系，核苷酸多态性指是非同义突变**nonsynonymous SNP**位点，简称nsSNPs。表型指的就是蛋白质的结构和功能，注意 PolyPhen-2 **只适用于人**。

PolyPhen-2 预测氨基酸改变对蛋白质的影响时提供 HumDiv 和 HumVar 两套建模数据，都会给出三个值：蛋白质结构和功能发生改变的概率值、假阳性率（FPR）和真阳性率（TPR）。
- HumVar 用于评估**孟德尔遗传病**相关的突变位点
- HumDiv 用于评估**复杂疾病**或者表型的突变位点

**界面介绍**

<img src="/images/blog/obtaining-protein-structures/4-22.png" width="400" height="194" alt="界面介绍（图 4-22）" loading="lazy" decoding="async" />

- Protein or SNP identifier ：填写蛋白或者核酸ID，蛋白序列默认支持UniProtKB、RefSeq和Ensembl的ID，核酸序列默认支持dbSNP的DD（即rs11689281）
- Protein sequence in FASTA format ：不填写ID时，可以在此项中直接输入fasta格式的蛋白序列
- Position ：填写突变氨基酸的位置
- Substitution ：AA1选择原始氨基酸，AA2选择突变后的氨基酸
- Query description	：填写此次预测的名称（随意填写即可）

填写好上述项目后，点击 **Submit Query**，会弹出下图界面，点击 **Refresh** 刷新到，**Results**下方变成 **View** 后，点击 **View** 进入结果界面。

<img src="/images/blog/obtaining-protein-structures/4-23.png" width="400" height="309" alt="填写好上述项目后，点击 Submit Query，会弹出下图界面，点击 Refresh 刷新到，Results下方变成 View 后，点击 View 进入结果界面。（图 4-23）" loading="lazy" decoding="async" />

**结果说明**

结果界面分为 Query 和 Results 两部分，Query 是对输入文件蛋白的描述，Results 又分为 Prediction/Confidence、Multiple sequence alignment 和3D Visualization 三部分。

<img src="/images/blog/obtaining-protein-structures/4-24.png" width="400" height="204" alt="结果界面分为 Query 和 Results 两部分，Query 是对输入文件蛋白的描述，Results 又分为 Prediction/Confidence、Multiple sequence alignment 和3D Visualization 三部分。（图 4-24）" loading="lazy" decoding="async" />

1.Prediction/Confidence

基于 HumDiv 和 HumVar 给出一个在0-1间的评分，越接近1，说明氨基酸替换对蛋白质结构和功能造成影响的概率越大。

<img src="/images/blog/obtaining-protein-structures/4-25.png" width="500" height="271" alt="基于 HumDiv 和 HumVar 给出一个在0-1间的评分，越接近1，说明氨基酸替换对蛋白质结构和功能造成影响的概率越大。（图 4-25）" loading="lazy" decoding="async" />

2.Multiple sequence alignment

多序列比对结果

<img src="/images/blog/obtaining-protein-structures/4-26.png" width="400" height="222" alt="多序列比对结果（图 4-26）" loading="lazy" decoding="async" />

3.3D Visualization

蛋白质三维结构

<img src="/images/blog/obtaining-protein-structures/4-27.png" width="400" height="249" alt="蛋白质三维结构（图 4-27）" loading="lazy" decoding="async" />

可以按照下图所示将3D结构导出，然后导入至VMD中进行修改

<img src="/images/blog/obtaining-protein-structures/4-28.png" width="400" height="259" alt="可以按照下图所示将3D结构导出，然后导入至VMD中进行修改（图 4-28）" loading="lazy" decoding="async" />

**多个位点同时预测**

网址：http://genetics.bwh.harvard.edu/pph2/bgi.shtml

<img src="/images/blog/obtaining-protein-structures/4-29.png" width="500" height="418" alt="网址：http://genetics.bwh.harvard.edu/pph2/bgi.shtml（图 4-29）" loading="lazy" decoding="async" />

按照上图红圈部分的格式说明真理好格式进行相应的填写提交即可。

### SIFT

[SIFT官网](https://sift.bii.a-star.edu.sg/)
[SIFT在线预测网址](https://sift.bii.a-star.edu.sg/www/SIFT4G_vcf_submit.html)

基于氨基酸序列的同源性和物理性质来预测氨基酸的替换对蛋白质功能是否造成影响，用来评估基因变异的有害程度。
可本地运行，需要下载相应安装包和数据库，从官网链接中查找下载即可，同样也可以在线评估，在线只提供**常见物种**的预测，链接见上。

评估界面如下：

<img src="/images/blog/obtaining-protein-structures/4-30.png" width="450" height="556" alt="评估界面如下：（图 4-30）" loading="lazy" decoding="async" />

输入：
- 选择对应的基因组
- 上传vcf文件，其中 vcf 文件需要包含`INFO`列，如下图所示

<img src="/images/blog/obtaining-protein-structures/4-31.png" width="600" height="197" alt="- 上传vcf文件，其中 vcf 文件需要包含INFO列，如下图所示（图 4-31）" loading="lazy" decoding="async" />

输出：
- VCF File：添加 INFO 的 vcf 文件，不包括所需信息
- XLS File：评分和判定结果，有很多列，需要关注 SIFT_SCORE 和 SIFT_PREDICTION

<img src="/images/blog/obtaining-protein-structures/4-32.png" width="500" height="113" alt="- XLS File：评分和判定结果，有很多列，需要关注 SIFT_SCORE 和 SIFT_PREDICTION（图 4-32）" loading="lazy" decoding="async" />

SIFT_SCORE 取值范围为 0-1之间
- 评分0-0.05之间：变异位点有害，会导致蛋白质功能的改变，数值越小，引起蛋白质功能改变的可能性越大
- 评分0.05-1之间：变异位点良性，数值越接近1，对蛋白质功能的影响越小。

SIFT_PREDICTION 对变异位点的有害程度进行了描述。
- TOLERATED：良性，对蛋白质功能影响不大
- DELETERIOUS：有害，对蛋白质功能造成了影响

### CADD

其结合等位基因的多态性，变异的致病性等多个因素，构建了一套模型，对每个变异位点进行评估，并给出一个具体的得分，简称 **C-Scores**。 统计模型直接给出的打分叫做 **RawScore**，这个值**越高**，代表该变异位点是一个**有害突变的概率越高**。

不同组的变异位点（比如1000G和ESP两批变异位点），由于各因素的差异，模型是不同的，**RawScore在不同模型间是无法直接比较**。所以提出了 **scaled C-scores** 的概念。**RawScores** 进行从大到小排序后，用 `-10*log10(rank/total)` 计算出 **scaled C-scores**。由于此公式和 phread 的定义方式类似，所以 scaled C-scores 也叫做 **PHREAD**

分析潜在的致病变异位点时，通常会对 PHREAD 进行**过滤**。官方推荐**阈值为10、15和20**都可以，更加推荐结合 C-Scores 和其他实验证据来对变异位点的致病性进行评估，而不是单纯的进行一个数值过滤。

CADD提供3中方式进行评分：
1.下载至本地

下载链接：http://cadd.gs.washington.edu/download

2.在线注释

在线注释链接：http://cadd.gs.washington.edu/score

上传 vcf 文件后点击 **Upload variants** 即可，单次最多10万个变异位点

<img src="/images/blog/obtaining-protein-structures/4-33.png" width="500" height="308" alt="上传 vcf 文件后点击 Upload variants 即可，单次最多10万个变异位点（图 4-33）" loading="lazy" decoding="async" />

3.在线检索

在线检索链接：http://cadd.gs.washington.edu/snv

填写好对应信息点击 **Lookup variant** 即可返回查询结果

<img src="/images/blog/obtaining-protein-structures/4-34.png" width="500" height="255" alt="填写好对应信息点击 Lookup variant 即可返回查询结果（图 4-34）" loading="lazy" decoding="async" />

----

说明：
1.先进行蛋白损伤评价，再进行三维结构损伤模拟
2.SPDBV包含对蛋白的结构比对及定点突变等功能
3.VMD同样具有类似功能，个人认为VMD对蛋白三维结构美化做的比 SPDBV 更友好

----

参考资料：
[1. 蛋白质的结构-山东大学-生物信息学](https://www.jianshu.com/p/bd6dca2873f0)
[2. 蛋白质三维结构预测、结果解读与评分](https://www.jianshu.com/p/f4e37c62399b)
[3. PolyPhen:分析人类非同义突变对蛋白质的影响](https://www.jianshu.com/p/020314102f63)（⚠️ 链接已失效：HTTP 404，检查于 2026-12-20）
[4. SIFT score 预测基因突变对蛋白质功能的影响](https://www.jianshu.com/p/48a147d7458f)（⚠️ 链接已失效：HTTP 404，检查于 2026-12-20）
[5. CADD数据库简介](https://www.jianshu.com/p/9b73eddd171f)（⚠️ 链接已失效：HTTP 404，检查于 2026-12-20）
