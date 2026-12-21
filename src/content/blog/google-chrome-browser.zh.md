---
postSlug: google-chrome-browser
order: 9
title: "“好用”的Google浏览器"
description: "为什么别人都说Google浏览器好用，比如用IE打不开一些网页了，有经验的人一般会建议换个浏览器试试，比如Google浏览器，这招有时候确实挺管用的。但是自己装的Google浏览器，发现功能太简陋，界面太丑，而且还不能上谷歌，这是别人口中好用的Google浏览器吗？本文主要就是解决这些新手的疑惑。"
date: 2020-04-17
category: "效率工具与写作"
lang: zh
draft: false
---
为什么别人都说Google浏览器好用，比如用IE打不开一些网页了，有经验的人一般会建议换个浏览器试试，比如Google浏览器，这招有时候确实挺管用的。但是自己装的Google浏览器，发现功能太简陋，界面太丑，而且还不能上谷歌，这是别人口中好用的Google浏览器吗？本文主要就是解决这些新手的疑惑。

总结了一下新手觉得Google浏览器就那样，甚至还没有360浏览器好用的原因有以下２点：

1.初始的Google浏览器十分精简，不会像360浏览器自带许多无用的功能，所以然新手觉得Google浏览器很一般

2.重点是没有人和你说Google浏览器怎么拓展功能

一句话来说，Google浏览器的强大在于本身的**精简**和极高的**可拓展性**，废话不多说，干货在下文。

## 1.Google浏览器的安装

从官网上下载安装包，双击根据提示进行安装即可。

## 2.设置访问外网

一个不能访问外网的浏览器是没有灵魂的，需安装`Ghelper`插件。

1.打开的Chrome浏览器，界面的右上方有三个垂直分布的点，点击后到`更多工具` > `扩展程序页面`；或者直接在网址输入：`chrome://extensions/`后回车，均会出现下图界面。

<img src="/images/blog/google-chrome-browser/9-1.png" width="2711" height="1252" alt="1.打开的Chrome浏览器，界面的右上方有三个垂直分布的点，点击后到更多工具 &gt; 扩展程序页面；或者直接在网址输入：chrome://extensions/后回车，均会出现下图界面。（图 9-1）" loading="lazy" decoding="async" />

2.在上图页面点击 "添加已解压的扩展程序"，选择本次下载包里的 ghelper_source 目录；或者**直接拖拽**`Ghelper_1.4.6.crx`至空白处即可安装（推荐用后面方法，因为简单）。

3.安装成功后在地址栏右侧可以看到**Ghelper**插件图标，点击它出现**Ghlper**登录页面。

<img src="/images/blog/google-chrome-browser/9-2.png" width="705" height="178" alt="3.安装成功后在地址栏右侧可以看到Ghelper插件图标，点击它出现Ghlper登录页面。（图 9-2）" loading="lazy" decoding="async" />

4.在登录界面点击“新用户注册”，注册登录即可使用。新用户有3天的VIP，3天后只有免费权限，重点是免费权限包含使用**Google**以及**Google学术**等服务，所以不需要开通VIP。

## 3.Tampermonkey（油猴）

Tampermonkey是一款免费的十分强大的浏览器扩展程序。你所需的功能基本都有对应的脚本，后文会推荐几个常用脚本来领略一下其强大之处。

安装十分简单，在谷歌应用商店里搜索Tampermonkey，点击安装即可，本文也温馨的提供网址（[链接](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)），在此说明一下为什么不用谷歌应用安装Ghelper，原因很简单，因为当时不能连接外网！！！

下面就简单的列举几个常用的功能。在列举之前，有必要为大家提供一个Tampermonkey脚本地址库，里面有海量不同功能的脚本，有兴趣可以自行浏览。

**Tampermonkey脚本库**：[Greasy Fork](https://greasyfork.org/zh-CN)

### 3.1 百度网盘直接下载

顾名思义，就是直接下载百度网盘里面的文件而不通过百度网盘的软件，当然就不会限速这一说，是不是很高端的样子，在这里只需要安装一个脚本就能够轻松实现。

1.在Greasy Fork中搜索百度，在出现的一大堆脚本中寻找[百度网盘直接下载助手直链加速版](https://greasyfork.org/zh-CN/scripts/39504-%E7%99%BE%E5%BA%A6%E7%BD%91%E7%9B%98%E7%9B%B4%E6%8E%A5%E4%B8%8B%E8%BD%BD%E5%8A%A9%E6%89%8B-%E7%9B%B4%E9%93%BE%E5%8A%A0%E9%80%9F%E7%89%88)（⚠️ 链接已失效：HTTP 404，检查于 2026-12-20），点击进入脚本介绍界面，继续点击安装即可。
2.推荐配合使用IDM下载器。不会限速并且提供多线程，**尤其在NCBI下载数据库的时候十分好用**。
3.安装IDM。登录官网下载，双击安装即可，首次运行会提示配置浏览器设置，**根据弹出的提示**进行设置即可。
4.破解IDM。将`IDM_6.2x_Crack_v16.2.rar`放入IDM安装目录下并解压到当前目录，双击`IDM_6.2x_Crack_v16.2.exe`,在弹出的界面中点击`破解`即可。
5.破解文件都会被杀毒软件查杀，使用之前需要**关闭**所有**杀毒软件**，每次更新IDM后，若提示提供序列号，重新破解一遍即可。

至此，就能够愉快的从百度网盘上下载文件（注意不支持文件夹下载），下载示例见下图：

选中要下载的文件后，依次根据箭头标记点击，稍等数秒后会弹出IDM下载界面。

<img src="/images/blog/google-chrome-browser/9-3.png" width="1328" height="577" alt="选中要下载的文件后，依次根据箭头标记点击，稍等数秒后会弹出IDM下载界面。（图 9-3）" loading="lazy" decoding="async" />

<img src="/images/blog/google-chrome-browser/9-4.png" width="1437" height="789" alt="选中要下载的文件后，依次根据箭头标记点击，稍等数秒后会弹出IDM下载界面。（图 9-4）" loading="lazy" decoding="async" />

Tampermonkey脚本库中还有去除浏览器广告的脚本，自行在Greasy Fork安装相应脚本即可。

## 4.Scholarscope

做科研少不了和NCBI打交道，但是只能打开NCBI才能搜索文章，重点是作为小白的我，没啥经验根本不知道期刊的影响因子是多少，`Scholarscope`插件的出现就可以解决此类问题。

在Chrome应用商店搜索`Scholarscope`并一键安装即可愉快使用。地址栏右侧点击`Scholarscope`插件图标，输入关键词即可进行搜索文章。还有一些小功能可以自行摸索，具体展示见下图。

1.按照下图，进入全局设置界面

<img src="/images/blog/google-chrome-browser/9-5.png" width="200" height="470" alt="1.按照下图，进入全局设置界面（图 9-5）" loading="lazy" decoding="async" />

2.勾选所需显示项目，在下载地址中填入`sci-hub.tw/`，就可以直接下载此文献（注意：若链接失效则需更改scihub的地址）

<img src="/images/blog/google-chrome-browser/9-6.png" width="400" height="249" alt="2.勾选所需显示项目，在下载地址中填入sci-hub.tw/，就可以直接下载此文献（注意：若链接失效则需更改scihub的地址）（图 9-6）" loading="lazy" decoding="async" />

3.效果如下，图标具体作用，点击尝试便知

<img src="/images/blog/google-chrome-browser/9-7.png" width="600" height="176" alt="3.效果如下，图标具体作用，点击尝试便知（图 9-7）" loading="lazy" decoding="async" />

----

最后，Google浏览器还有许多功能有待拓展，本文只是介绍了比较常用的插件，其余还有很多，有兴趣可以自行探究。
