---
postSlug: vmd-quick-guide
order: 19
title: "VMD使用简单说明"
description: "*VMD 主要用来可视化化蛋白质三维结构，但是其功能远远限于此，本文只是对一些基本操作进行说明。"
date: 2020-05-15
category: "蛋白结构与分子模拟"
lang: zh
draft: false
---
**VMD** 主要用来可视化化蛋白质三维结构，但是其功能远远限于此，本文只是对一些基本操作进行说明。

## 1.**VMD**的下载及安装

进入 [**VMD官网**](http://www.ks.uiuc.edu/Research/vmd/) 按照下图箭头提示进入下载界面。

<img src="/images/blog/vmd-quick-guide/19-1.png" width="500" height="250" alt="进入 VMD官网 按照下图箭头提示进入下载界面。（图 19-1）" loading="lazy" decoding="async" />

下载界面如下图所示，**VMD** 非常良心的三系统均支持，下载完成后，双击安装且无需任何依赖库或语言，非常方便。

<img src="/images/blog/vmd-quick-guide/19-2.png" width="500" height="204" alt="下载界面如下图所示，VMD 非常良心的三系统均支持，下载完成后，双击安装且无需任何依赖库或语言，非常方便。（图 19-2）" loading="lazy" decoding="async" />

## 2.文件的导入、保存及图片的导出

打开 **VMD** 会出现下图三个对话框，其中**左边**为三维图像展示界面，**右上方**为 **VMD** 主菜单界面，**右下方**为 **Windows** 的 **cmd** 界面（注意：不同平台对应相应的命令行界面）

<img src="/images/blog/vmd-quick-guide/19-3.png" width="600" height="343" alt="打开 VMD 会出现下图三个对话框，其中左边为三维图像展示界面，右上方为 VMD 主菜单界面，右下方为 Windows 的 cmd 界面（注意：不同平台对应相应的命令行界面）（图 19-3）" loading="lazy" decoding="async" />

### 2.1 **pdb**文件的导入

导入 **pdb** 文件有两种方式：一是将 **pdb** 文件直接拖拽至 **VMD** 主菜单或**图像展示界面**中；二是从 **VMD** 主菜单界面中点击导入，具体过程见下图。

<img src="/images/blog/vmd-quick-guide/19-4.png" width="350" height="193" alt="导入 pdb 文件有两种方式：一是将 pdb 文件直接拖拽至 VMD 主菜单或图像展示界面中；二是从 VMD 主菜单界面中点击导入，具体过程见下图。（图 19-4）" loading="lazy" decoding="async" />

按照上图进行选择后弹出下图对话框，如下图本文导入软件自带 **pdb** 文件作为示范。

<img src="/images/blog/vmd-quick-guide/19-5.png" width="500" height="203" alt="按照上图进行选择后弹出下图对话框，如下图本文导入软件自带 pdb 文件作为示范。（图 19-5）" loading="lazy" decoding="async" />

导入后在 **VMD** 主菜单界面中显示如下，可以导入**多个 pdb** 文件进行操作。

<img src="/images/blog/vmd-quick-guide/19-6.png" width="500" height="244" alt="导入后在 VMD 主菜单界面中显示如下，可以导入多个 pdb 文件进行操作。（图 19-6）" loading="lazy" decoding="async" />

上图红圈部分含义如下：

- `T`  top是置顶，**类似**于图层的概念，导入多个三维结构时有意义
- `A`  active是活动，激活为**不活动**
- `D`  displayed是显示，激活为**不显示**
- `F`  fixed为固定，激活为**不固定**
- 字母**红色**代表**激活**，黑色表示未激活

### 2.2 **pdb**文件的保存

根据下图所示来保存修改后的 **pdb** 文件。

<img src="/images/blog/vmd-quick-guide/19-7.png" width="350" height="165" alt="根据下图所示来保存修改后的 pdb 文件。（图 19-7）" loading="lazy" decoding="async" />

### 2.3 图片的导出

根据下图所示将图片导出，其中导出文件的格式建议**不省略**。

<img src="/images/blog/vmd-quick-guide/19-8.png" width="400" height="331" alt="根据下图所示将图片导出，其中导出文件的格式建议不省略。（图 19-8）" loading="lazy" decoding="async" />

默认背景是黑色，但是出图一般需要**白色**背景，根据下图所示修改将背景为白色。

<img src="/images/blog/vmd-quick-guide/19-9.png" width="400" height="386" alt="默认背景是黑色，但是出图一般需要白色背景，根据下图所示修改将背景为白色。（图 19-9）" loading="lazy" decoding="async" />

出图一般还需要**去除坐标轴**，根据下图所示去除坐标轴。

<img src="/images/blog/vmd-quick-guide/19-10.png" width="350" height="346" alt="出图一般还需要去除坐标轴，根据下图所示去除坐标轴。（图 19-10）" loading="lazy" decoding="async" />

## 3.VMD主菜单界面的基本介绍

**VMD main**界面中上方共有7个选项，主要选项作用如下：

- `File`：有文件导入、文件导出、文件保存及退出程序等
- `Molecule`：设置导入文件的T、A、D、F及对导入文件的重命名删除等操作，具体说明见**pdb文件的导入**部分
- `Graphics`：对三维结构进行修饰，如风格，颜色等
- `Display`：对三维结构的演示效果进行修改，如视角、光源、坐标轴、背景等
- `Mouse`：设置鼠标的模式，平移、缩放、缩放等
- `Extensions`：拓展功能

三维文件导入显示区域见上一小结，下图中红框部分为在导入分子动力学模拟的文件时候，调整播放的一些参数，类似于视频播放器的一些按键，如播放进度、速度及方式等。

<img src="/images/blog/vmd-quick-guide/19-11.png" width="400" height="188" alt="三维文件导入显示区域见上一小结，下图中红框部分为在导入分子动力学模拟的文件时候，调整播放的一些参数，类似于视频播放器的一些按键，如播放进度、速度及方式等。（图 19-11）" loading="lazy" decoding="async" />

### 3.1 **Graphics**中的**Representations**

#### 3.1.1 Style、Color 和 Selection

如下图，我们主要在 **Representations** 窗口来对三维结构进行修饰。通过修改 **Style**、**Color** 和 **Selection** 将三维结构变成更能体现实际问题的样式（其实就是美化）。

<img src="/images/blog/vmd-quick-guide/19-12.png" width="500" height="583" alt="如下图，我们主要在 Representations 窗口来对三维结构进行修饰。通过修改 Style、Color 和 Selection 将三维结构变成更能体现实际问题的样式（其实就是美化）。（图 19-12）" loading="lazy" decoding="async" />

- `Style` 对应下方的 **Drawing Method**，其中常用的有 **Lines**、**Bonds**、**DynamicBonds**、**VDW** 和 **CPK**
- `Color` 对应下方的 **Coloring Method**，其中常用的 **Name** 和 **Element**
- `Selection` 对应下方的 **Selected Atoms**，这里可以输入需要修改原子的名称，可以按照下图所示来查看文件中所包含的原子
- `Material` 是选择显示的透明度，其中 **opaque** 是不透明，其余均为不同的透明样式。

<img src="/images/blog/vmd-quick-guide/19-13.png" width="300" height="356" alt="- Material 是选择显示的透明度，其中 opaque 是不透明，其余均为不同的透明样式。（图 19-13）" loading="lazy" decoding="async" />

#### 3.1.2 图层

想要制作更为复杂的图就需要引入**图层**，通过不同图层的叠加来获得更加凸显问题的结构模式。

通过下图中 **Create Rep** 创建一个与当前三维结构完全相同的三维结构，即新建一个图层，**Delete Rep** 来删除图层；**鼠标双击**来选择是否显示图层，**黑色**为**显示**状态，**红色**为**隐藏**状态，对不同图层进行编辑，最后通过图层的叠加来获得所需的结构模式。

<img src="/images/blog/vmd-quick-guide/19-14.png" width="300" height="646" alt="通过下图中 Create Rep 创建一个与当前三维结构完全相同的三维结构，即新建一个图层，Delete Rep 来删除图层；鼠标双击来选择是否显示图层，黑色为显示状态，红色为隐藏状态，对不同图层进行编辑，最后通过图层的叠加来获得所需的结构模式。（图 19-14）" loading="lazy" decoding="async" />

### 3.2 **Display**

**Display** 中子目录主要说明见下图。

<img src="/images/blog/vmd-quick-guide/19-15.png" width="400" height="429" alt="Display 中子目录主要说明见下图。（图 19-15）" loading="lazy" decoding="async" />

### 3.3 **Mouse**

**Mouse** 中子目录主要说明见下图，其中每个子选项后面的单个字母为快捷键。

<img src="/images/blog/vmd-quick-guide/19-16.png" width="500" height="252" alt="Mouse 中子目录主要说明见下图，其中每个子选项后面的单个字母为快捷键。（图 19-16）" loading="lazy" decoding="async" />

## 4.修改示例

示例结构如下图，本节讲解此图的制作过程。

<img src="/images/blog/vmd-quick-guide/19-17.png" width="500" height="587" alt="示例结构如下图，本节讲解此图的制作过程。（图 19-17）" loading="lazy" decoding="async" />

上图有如下特征：

- 半透明的蛋白外表面
- 蛋白质的二级结构模型，并用不同颜色标记不同二级结构
- 将**ALA**用球棍模型红色显示，并做文字标识

此图使用3个图层重叠而来，分别使用蛋白的 **Surf**、**CPK** 和 **NewCartoon**三种 **Style** 修改而来。

具体步骤如下：（从导入文件后进行说明）

### 4.1 **Surf** 图层的修改

1. **Display** → **Rendermode** → **GLSL**
1. **Graphics** → **Representations**
1. 按照下图修改即可完成该图层的修改

<img src="/images/blog/vmd-quick-guide/19-18.png" width="500" height="478" alt="1. 按照下图修改即可完成该图层的修改（图 19-18）" loading="lazy" decoding="async" />

### 4.2 **NewCartoon **图层的修改

1. 点击 **Create Rep** 创建新的图层
1. 按照下图修改即可完成该图层的修改

<img src="/images/blog/vmd-quick-guide/19-19.png" width="500" height="481" alt="1. 按照下图修改即可完成该图层的修改（图 19-19）" loading="lazy" decoding="async" />

### 4.3 **CPK **图层的修改

1. 点击 **Create Rep **创建新的图层
1. 按照下图修改即可完成该图层的修改

<img src="/images/blog/vmd-quick-guide/19-20.png" width="500" height="475" alt="1. 按照下图修改即可完成该图层的修改（图 19-20）" loading="lazy" decoding="async" />

3. **Mouse** → **Label** → **Atoms** 可将鼠标设定标记模式，在结构界面单击需要标记的原子即可
4. 按照下图所示设置 **label** 的**颜色**

<img src="/images/blog/vmd-quick-guide/19-21.png" width="500" height="518" alt="4. 按照下图所示设置 label 的颜色（图 19-21）" loading="lazy" decoding="async" />

5. 按照下图所示设置 **label** 的**大小**和**粗细**

<img src="/images/blog/vmd-quick-guide/19-22.png" width="500" height="442" alt="5. 按照下图所示设置 label 的大小和粗细（图 19-22）" loading="lazy" decoding="async" />

至此，可以满足大部分的修改需求，本文只是对常用的部分进行了说明，其他部分有兴趣可以自己探究，比如拓展部分的内容等。

----

**参考资料**：
[1. VMD蛋白质三级结构可视化 ](https://www.jianshu.com/p/c875b1254959)
[2. vmd基础使用教学视频](https://www.bilibili.com/video/av45744144?from=search&seid=7907549838235692870)
