---
postSlug: you-get-guide
order: 3
title: "下载利器 you-get"
description: "本文编写主要根据you-get中文说明进行删减，并添加一些额外说明。"
date: 2019-03-14
category: "效率工具与写作"
lang: zh
draft: false
---
本文编写主要根据[you-get中文说明](https://github.com/soimort/you-get/wiki/%E4%B8%AD%E6%96%87%E8%AF%B4%E6%98%8E)进行删减，并添加一些额外说明。

## you-get能做什么

- 下载流行网站之音视频，例如YouTube, Youku, Niconico
- 于您心仪的媒体播放器中观看在线视频，脱离浏览器与广告
- 下载您喜欢的网页上的图片
- 下载任何非HTML内容，例如二进制文件

## you-get的安装

### 依赖程序的安装

**必要依赖**，需要单独安装:**Python 3**和**FFmpeg**

**注意：**

Windows用户可以直接安装`exe` (单独文件) 或 `7z`(包括所有依赖)，不过在地址中我没看到`7z`的压缩包，所以就单独安装了。
[下载地址](https://github.com/soimort/you-get/releases/latest)

**Python 3**的安装

参考`Linux上的神器Anaconda.md`中**Anaconda**的安装。

**FFmpeg**的安装

从[FFmpeg官网](http://ffmpeg.org/)下载Windows版本的FFmpeg。

将下载文件解压并将解压的文件全部放入**C盘**中新创建的`FFmpeg`的文件夹中。（注意：根据实际情况选择创建文件夹的位置，任意位置均可）

将`C:\FFmpeg\bin`添加到系统环境变量中即可。

**FFmpeg**环境变量的设置（环境变量设置的**通用手段**，不局限于FFmpeg）

`Windows + E`进入文件资源管理器，如下图右键`此电脑`-`属性`进入系统界面；

<img src="/images/blog/you-get-guide/3-1.png" width="300" height="185" alt="Windows 文件资源管理器首页，红箭头指向“此电脑”" loading="lazy" decoding="async" />

如下图点击`高级系统设置`；

<img src="/images/blog/you-get-guide/3-2.png" width="300" height="204" alt="Windows 系统页面，红箭头指向“高级系统设置”" loading="lazy" decoding="async" />

弹出如下对话框，如图点击`环境变量`；

<img src="/images/blog/you-get-guide/3-3.png" width="300" height="345" alt="Windows 系统属性对话框，红箭头指向“环境变量”按钮" loading="lazy" decoding="async" />

弹出如下对话框，如图在`系统环境变量`中选中`PATH`后点击`编辑`；

<img src="/images/blog/you-get-guide/3-4.png" width="300" height="291" alt="Windows 环境变量对话框，红箭头指向 Path 系统变量对应的“编辑”按钮" loading="lazy" decoding="async" />

弹出如下对话框，如图点击`新建`后在箭头所指处写入`C:\FFmpeg\bin`，后面就挨个点击`保存`或`确定`即可；

<img src="/images/blog/you-get-guide/3-5.png" width="300" height="294" alt="编辑环境变量对话框，红箭头指向“新建”按钮，列表中的 C:\FFmpeg\bin 被标出" loading="lazy" decoding="async" />

`Windows + R`，在对话框中输入`cmd`后回车，在cmd界面输入`ffmpeg`，出现下图提示表示添加成功。

<img src="/images/blog/you-get-guide/3-6.png" width="600" height="324" alt="Windows 命令提示符中运行 ffmpeg 后的帮助输出" loading="lazy" decoding="async" />

### you-get的安装及升级

you-get的官方版本是通过PyPI分发, 可从PyPI镜像中通过pip包管理器安装。

you-get**安装**，在cmd中输入下面命令：
`pip3 install you-get`

you-get**升级**，在cmd中输入下面命令：
`pip3 install --upgrade you-get`

## you-get的简单使用

### 查看视频所有可下载画质与格式

输入`you-get -i URL `来查看视频所有可用画质与格式，示例如下：

```cmd
C:\Users\yangp>you-get -i https://www.bilibili.com/video/av15267247?spm_id_from=333.334.b_62696c695f746563686e6f6c6f6779.5

you-get: This is a multipart video. (use --playlist to download all parts.)
site:                Bilibili
title:               【C语言】C语言程序设计.浙江大学.翁恺 (P1. 1.1.1 计算机与编程语言：计算机与编程语言)
streams:             # Available quality and codecs
    [ DEFAULT ] _________________________________
    - format:        flv720
      container:     flv
      quality:       高清 720P
      size:          64.1 MiB (67197901 bytes)
    # download-with: you-get --format=flv720 [URL]

    - format:        flv480
      container:     flv
      quality:       清晰 480P
      size:          57.0 MiB (59803521 bytes)
    # download-with: you-get --format=flv480 [URL]

    - format:        flv360
      container:     flv
      quality:       流畅 360P
      size:          25.1 MiB (26348187 bytes)
    # download-with: you-get --format=flv360 [URL]
```

### you-get下载指令

#### 默认下载

上方示例代码中标有`DEFAULT` 为默认画质，使用`you-get URL`即可下载默认画质视频。

#### 选择性下载

下载不同画质或格式的视频根据提示即可，如下载480P的视频使用`you-get --format=flv480 [URL]`即可。

#### `-n`选项

在进行多流式视频以及合并分块视频时，不希望合并视频，添加`-n`选项即可。

#### `-o`选项

设置输出文件名或路径，注意路径中不要出现中文否则可能出现未知错误。相对路径绝对路径均可，下面命令使用的是桌面的绝对路径。
`you-get -o C:\Users\yangp\Desktop URL`

#### `-l`选项

下载网页上有多集视频，直接加上 `-l`即可。

支持的部分网址见下图，详见**you-get中文说明**，经测试**b站**完美支持。温馨提示：需要付费的视频需要在you-get中登录可观看的账户才能进行下载。所以you-get**不能用来无账户下载付费视频**。

<img src="/images/blog/you-get-guide/3-7.png" width="600" height="720" alt="you-get 支持的部分网站列表截图" loading="lazy" decoding="async" />
