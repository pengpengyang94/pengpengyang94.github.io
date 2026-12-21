---
postSlug: seqman-quick-start
order: 1
title: "Seqman简明教程"
description: "Seqman是DNAstar中的一个子功能，主要作用是序列的比对拼接，其功能实用且操作简单。"
date: 2019-03-05
category: "生信工具"
lang: zh
draft: false
---
Seqman是**DNAstar**中的一个子功能，主要作用是序列的比对拼接，其功能实用且操作简单。

## 软件的安装

安装**DNAstar**后，即可使用**Seqman**，安装后位置如下图所示。

<img src="/images/blog/seqman-quick-start/1-1.png" width="200" height="312" alt="Lasergene 程序菜单，SeqMan 被红框标出" loading="lazy" decoding="async" />

## 序列的导入

Seqman支持常规的序列格式文件`.fast`，也支持保存在`.txt`中的序列，但是导入`.txt`文件之后会额外产生一个文件，不会影响序列比对。

Seqman默认起始界面如下，可以点击`Add Sequence`添加序列，也可以直接拖拽序列至下图中的序列框中添加序列（推荐）。

<img src="/images/blog/seqman-quick-start/1-2.png" width="300" height="224" alt="SeqMan 起始界面，显示了添加序列与拼接的按钮" loading="lazy" decoding="async" />

## 序列的比对

导入序列后点击 `Assemble` 进行拼接。（注意：若序列过多会出现如下提示，点击`Use Pro`即可）

<img src="/images/blog/seqman-quick-start/1-3.png" width="400" height="193" alt="SeqMan 询问使用 Classic 还是 Pro assembler 的提示框" loading="lazy" decoding="async" />

拼接完成显示如下结果，其中`Contig`是拼接出的结果序列，根据需求找自己需要的（如下图`Contig4`有1万bp，满足3b全长9千bp左右，可以认为`Contig4`是所需拼接结果），双击`Contig`即可查看拼接结果。

<img src="/images/blog/seqman-quick-start/1-4.png" width="250" height="419" alt="SeqMan 拼接结果列表，红框标出约 10000 bp 的 Contig 4" loading="lazy" decoding="async" />

## 结果的查看

### 结果界面的简介

双击`Contig`后出现下图所示界面，简单说明如下：
**红1**-对序列中碱基的间距进行调整
**红2**-光标所处的碱基位置（注意：同一碱基在拼接前后的位置是不同的）
**红3**-序列名称
**红4**-序列的方向，绿色箭头表示`5'`到`3'`，红色表示相反
**红5**-拼接后序列的位置

<img src="/images/blog/seqman-quick-start/1-5.png" width="600" height="240" alt="SeqMan 结果界面，用红色数字标注了五个区域" loading="lazy" decoding="async" />

### 变异位点的查询

如图点击界面最左下方红圈部分并在弹出的提示框中选择`SNP`，点击`Find Previous`或者`Find Next`即可定位到当前位置前后的变异位点。

<img src="/images/blog/seqman-quick-start/1-6.png" width="500" height="396" alt="SeqMan 的 Search 对话框，SNP 选项和 Find Previous、Find Next 按钮被标出" loading="lazy" decoding="async" />

Tips：图中`‘SNP’`左侧的`《`和`》`同样可以查看前后变异位点

下图是突变位点展示界面，会改变碱基的颜色突出变异位点。

<img src="/images/blog/seqman-quick-start/1-7.png" width="600" height="270" alt="SeqMan 中的突变位点视图，不同颜色的碱基显示变异位置" loading="lazy" decoding="async" />
