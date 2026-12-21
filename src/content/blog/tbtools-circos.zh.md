---
postSlug: tbtools-circos
order: 6
title: "TBtools画Cricos图"
description: "最好是在linux下安装circos来画Cricos图，circos的官网也有online的画图网址，但是这需要一定的时间来理解其画图思路，并在理解之后准备一大堆的配置文件，准备好这些，就能画出CNS级别的图，官方展示的效果如下，如有需要请自行查阅相关资料（主要是因为我也没用过！！！）。"
date: 2019-09-09
category: "生信工具"
lang: zh
draft: false
---
最好是在linux下安装`circos`来画Cricos图，circos的官网也有online的画图[网址](http://mkweb.bcgsc.ca/tableviewer/)，但是这需要一定的时间来理解其画图思路，并在理解之后准备一大堆的配置文件，准备好这些，就能画出CNS级别的图，官方展示的效果如下，如有需要请自行查阅相关资料（主要是因为我也没用过！！！）。

<img src="/images/blog/tbtools-circos/6-1.png" width="400" height="396" alt="最好是在linux下安装circos来画Cricos图，circos的官网也有online的画图网址，但是这需要一定的时间来理解其画图思路，并在理解之后准备一大堆的配置文件，准备好这些，就能画出CNS级别的图，官方展示的效果如下，如有需要请自行查阅相关资料（主要是因为我也没用过！！！）。（图 6-1）" loading="lazy" decoding="async" />

本文主要针对想画出Cricos图但没有linux基础的人群，所以有不对的地方请大佬留言指正。

## 1. TBtools下载及安装

无官方下载网址，主要通过开发者的QQ交流群进行下载，可以通过关注**生信扎记**来进入交流群下载，安装与window上软件安装一致。

## 2. 目的

本文想实现标记所某个基因的所有SNP位点，并且将外显子同时显示出来。同一般Cricos图的用途略有不同，但是**殊途同归**。

## 3. TBtools配置文件准备

TBtools画Cricos图需要准备3种类型的配置文件：**骨架文件**，**标记文件**和**Track文件**。

### 3.1 骨架文件

骨架文件是**必须**文件，是Cricos图的基础。本文是在某个基因上进行作图，该文件格式如下图所示：

<img src="/images/blog/tbtools-circos/6-2.png" width="400" height="44" alt="骨架文件是必须文件，是Cricos图的基础。本文是在某个基因上进行作图，该文件格式如下图所示：（图 6-2）" loading="lazy" decoding="async" />

- 共两列，第一列为基因名，第二列基因长度
- 箭头标记为 `\t` 分割（即 `Tab 键`分割）
- 若想展示多个基因，再添加相同格式的一行即可
- Cricos原本是用来展示全基因组上的信息，本文用来展示基因的信息

### 3.2 标记文件

本文起名为标记文件，因为在本文是用该文件来对SNP位点标记的，具体格式如下图所示：

<img src="/images/blog/tbtools-circos/6-3.png" width="400" height="350" alt="本文起名为标记文件，因为在本文是用该文件来对SNP位点标记的，具体格式如下图所示：（图 6-3）" loading="lazy" decoding="async" />

- 共4列，依次为基因名、标记信息、起始位置和终止位置
- 每列之间使用`\t` 分割（即 `Tab 键`分割）

### 3.3 Track文件

Track文件，可以有一个或者多个，根据不同的Track类型进行相应的修改，有数种Track类型，根据需求进行选择即可。
- Line 线图
- Bar 柱形图
- Heatmap 热图
- Tile 画矩形：主要是做注释，在极坐标系下就变成Ring

本文时通 Tile 类型对外显子区域使用不同的颜色进行标记，文件格式如下：

<img src="/images/blog/tbtools-circos/6-4.png" width="400" height="348" alt="本文时通 Tile 类型对外显子区域使用不同的颜色进行标记，文件格式如下：（图 6-4）" loading="lazy" decoding="async" />

- 共有共4列，依次为基因名、起始位置、终止位置和标记颜色（RGB）
- 颜色格式使用RGB的三组数字的模式
- 每列之间使用`\t` 分割（即 `Tab 键`分割）

## 4. 画图

### 4.1 进入circos画图功能界面

按照下图红框所示，进入circos画图功能界面。

<img src="/images/blog/tbtools-circos/6-5.png" width="600" height="260" alt="按照下图红框所示，进入circos画图功能界面。（图 6-5）" loading="lazy" decoding="async" />

界面如下图所示：

<img src="/images/blog/tbtools-circos/6-6.png" width="600" height="442" alt="界面如下图所示：（图 6-6）" loading="lazy" decoding="async" />

其中每个项目含义如下：

1: **骨架文件（必须）**
2: **标记文件**
3: **关联文件**，展示一些区域之间的**关联**关系，如共线性基因或者大片段区域，如，颜色是可选的，开始是`#`号的行，会被忽略
4: **Track文件**

作者很用心的把每个项目输入文件所需的格式及大致含义均展示在文件输入栏中，如上图中3的项目。
`Drag Input Links Info.` =  `拖入关联文件.`
`(ChrID\tStartPos\tEndPos\tChrID\tStartPos\tEndPos[\tR,G,B])` =
`（染色体ID+分隔符+起点+分隔符+终点+分隔符+染色体ID+分隔符+起点+分隔符+终点+分隔符+RGB色系）`

其中括号代表可选，不添加并不影响出图。

### 4.2 导入前面准备好的配置文件

导入文件比较简单，直接**拖拽**配置文件进入对应项目即可，文件导入之前会显示软件读取到文件中的信息，**便于检查**文件准备是否出现格式上的错误。

将本次画图的配置文件导入，如下图所示：

<img src="/images/blog/tbtools-circos/6-7.png" width="600" height="439" alt="将本次画图的配置文件导入，如下图所示：（图 6-7）" loading="lazy" decoding="async" />

点击 `Show My Circos Plot!`，根据图形复杂程度，等待一定时间后，就会出现下图界面。

<img src="/images/blog/tbtools-circos/6-8.png" width="600" height="600" alt="点击 Show My Circos Plot!，根据图形复杂程度，等待一定时间后，就会出现下图界面。（图 6-8）" loading="lazy" decoding="async" />

感觉和想象的图不太一样！！！这种时候不要慌张，只需调整图形的一些参数即可。

## 4.3 图形的参数调整

点击图形界面的 `Show Control Dialog`，出现下图所示调节面板。

<img src="/images/blog/tbtools-circos/6-9.png" width="600" height="248" alt="点击图形界面的 Show Control Dialog，出现下图所示调节面板。（图 6-9）" loading="lazy" decoding="async" />

参数修改如下所示：

<img src="/images/blog/tbtools-circos/6-10.png" width="600" height="274" alt="参数修改如下所示：（图 6-10）" loading="lazy" decoding="async" />

上图主要修改了图形尺寸、图形起始的角度（**水平向左的直线为0度**）和终止的角度、染色体标记位置（**0为圆心，其余数字均是依据圆半径**）、染色体bar的起始终止位置、基因标记的起始和终止位置、连接的大小和位置。

完成修改参数后，点击`Refresh Graph`后等待一定时间，即可呈现修改后的效果，**其余参数试着改一下就可以大致了解**。

至此，TBtools出图如下：

<img src="/images/blog/tbtools-circos/6-11.png" width="600" height="600" alt="至此，TBtools出图如下：（图 6-11）" loading="lazy" decoding="async" />

## 5. 图形的导出及后续编辑

点击 `Save Cur Setting` 可以保存当前设置，以供后续继续修改，如果已经满意了，可以在调整界面点击 `Save Graph` 来保存图片，有如下几种保存的格式。

<img src="/images/blog/tbtools-circos/6-12.png" width="300" height="221" alt="点击 Save Cur Setting 可以保存当前设置，以供后续继续修改，如果已经满意了，可以在调整界面点击 Save Graph 来保存图片，有如下几种保存的格式。（图 6-12）" loading="lazy" decoding="async" />

根据需求进行选择，强烈推荐同时保存一份**SVG**格式的图片，后期可以用AI来修图，非常方便，比如修改某一处标记、字体大小、字体颜色、线条粗细等等需求。

## 6. 几点使用体会

- 图形丑没关系，**调整参数**即可，实在调整不出来期望图形，那可能是配置文件的问题了。
- 报错的原因多半是配置文件的**格式**不对，**不推荐使用Excel**来准备配置文件，因为其中可能包含一些不可见的格式信息，**推荐使用Notepade++**来准备配置文件，最后实在不行，那就写个脚本生成配置文件。（这些坑我都踩了，最后是按照上述方法解决的！）
- 近期作者更新了一个**适应高分辨率**的TBtools版本，不像我以前用的时候需要贴着屏幕仔细看那些选项，安装包在**TBtools安装及说明**中。
- 本次作图的配置文件在**示例文件**文件夹中，可供参考使用。
- 正如前面所说的，本次所做的Cricos图，同Cricos图常用的地方略有不同，Cricos图只是一种展示方式，用在什么地方，主要看使用者的意图，**能够展示出数据表达的意思就是一张合格的图**。

----

参考资料：
[1.任何人！十分钟掌握Circos图绘制](https://www.jianshu.com/p/13c25157219b)
