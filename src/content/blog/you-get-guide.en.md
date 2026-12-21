---
postSlug: you-get-guide
order: 3
title: "you-get: A Handy Download Tool"
description: "This article is based mainly on the you-get documentation in Chinese, condensed and supplemented with some extra notes."
date: 2019-03-14
category: "Productivity & writing"
lang: en
draft: false
---
This article is based mainly on the [you-get documentation in Chinese](https://github.com/soimort/you-get/wiki/%E4%B8%AD%E6%96%87%E8%AF%B4%E6%98%8E), condensed and supplemented with some extra notes.

## What you-get Can Do

- Download audio and video from popular websites, such as YouTube, Youku, and Niconico
- Watch online videos in your favorite media player, without a browser or ads
- Download images from the web pages you like
- Download any non-HTML content, such as binary files

## Installing you-get

### Installing the Dependencies

**Required dependencies**, which need to be installed separately: **Python 3** and **FFmpeg**

**Note:**
Windows users can directly install the `exe` (a standalone file) or `7z` (which includes all dependencies). However, I did not see a `7z` archive at the link, so I installed them separately.
[Download link](https://github.com/soimort/you-get/releases/latest)

Installing **Python 3**
See the **Anaconda** installation instructions in `Linux上的神器Anaconda.md`.

Installing **FFmpeg**
Download the Windows version of FFmpeg from the [FFmpeg website](http://ffmpeg.org/).
Extract the downloaded file and put all the extracted files in a newly created `FFmpeg` folder on the **C drive**. (Note: choose the folder location based on your situation; any location will do.)
Then add `C:\FFmpeg\bin` to the system environment variables.

Setting the **FFmpeg** environment variable (a **general method** for setting environment variables, not limited to FFmpeg)
Press `Windows + E` to open File Explorer, then right-click `This PC` and choose `Properties` to open the System window, as shown below;

<img src="/images/blog/you-get-guide/3-1.png" width="300" height="185" alt="Windows File Explorer with a red arrow pointing to This PC" loading="lazy" decoding="async" />

As shown below, click `Advanced system settings`;

<img src="/images/blog/you-get-guide/3-2.png" width="300" height="204" alt="The Windows System page with a red arrow pointing to Advanced system settings" loading="lazy" decoding="async" />

In the dialog box that appears, click `Environment Variables` as shown;

<img src="/images/blog/you-get-guide/3-3.png" width="300" height="345" alt="The Windows System Properties dialog with a red arrow pointing to the Environment Variables button" loading="lazy" decoding="async" />

In the dialog box that appears, select `PATH` under `System variables` and then click `Edit`, as shown;

<img src="/images/blog/you-get-guide/3-4.png" width="300" height="291" alt="The Windows Environment Variables dialog with a red arrow pointing to the Edit button for the Path system variable" loading="lazy" decoding="async" />

In the dialog box that appears, click `New`, enter `C:\FFmpeg\bin` where the arrow points, and then click `Save` or `OK` on each remaining dialog;

<img src="/images/blog/you-get-guide/3-5.png" width="300" height="294" alt="The Edit environment variable dialog with a red arrow pointing to New and C:\FFmpeg\bin highlighted in the list" loading="lazy" decoding="async" />

Press `Windows + R`, type `cmd` in the dialog box, and press Enter. In the cmd window, enter `ffmpeg`; if you see output like the one shown below, FFmpeg is available from the command line.

<img src="/images/blog/you-get-guide/3-6.png" width="600" height="324" alt="FFmpeg help output in a Windows Command Prompt window" loading="lazy" decoding="async" />

### Installing and Upgrading you-get

The official version of you-get is distributed via PyPI and can be installed from a PyPI mirror with the pip package manager.

To **install** you-get, enter the following command in cmd:
`pip3 install you-get`

To **upgrade** you-get, enter the following command in cmd:
`pip3 install --upgrade you-get`

## Basic you-get Usage

### Viewing All Downloadable Video Qualities and Formats

Enter `you-get -i URL ` to view all available qualities and formats for the video. For example:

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

### you-get Download Commands

#### Default Download

`DEFAULT` in the example above marks the default quality. Use `you-get URL` to download the video at the default quality.

#### Selective Download

To download a video in a different quality or format, just follow the prompt. For example, to download a 480P video, use `you-get --format=flv480 [URL]`.

#### The `-n` Option

When downloading multi-stream videos or videos split into segments, add the `-n` option if you do not want the parts merged.

#### The `-o` Option

Set the output file name or path. Do not use Chinese characters in the path, or unknown errors may occur. Both relative and absolute paths work; the command below uses the absolute path to the desktop.
`you-get -o C:\Users\yangp\Desktop URL`

#### The `-l` Option

To download multiple episodes from a web page, just add `-l`.

Some supported sites are shown below; see the **you-get documentation in Chinese** for details. In testing, **Bilibili** was fully supported. A friendly reminder: to download paid videos, you must log in to you-get with an account that can view them. Therefore, you-get **cannot be used to download paid videos without an account**.

<img src="/images/blog/you-get-guide/3-7.png" width="600" height="720" alt="A screenshot listing some websites supported by you-get" loading="lazy" decoding="async" />
