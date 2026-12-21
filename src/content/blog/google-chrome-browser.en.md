---
postSlug: google-chrome-browser
order: 9
title: "The “Handy” Google Chrome Browser"
description: "Why does everyone say Google Chrome is so handy? For example, when IE can't open a web page, experienced people generally suggest trying another browser, such as Chrome, and that tip really does work sometimes. But when you install Chrome yourself, you find its features too bare-bones, its interface too ugly, and you can't even get onto Google. Is this really the Chrome that everyone calls so handy? This article is mainly here to clear up these beginner questions."
date: 2020-04-17
category: "Productivity & writing"
lang: en
draft: false
---
Why does everyone say Google Chrome is so handy? For example, when IE can't open a web page, experienced people generally suggest trying another browser, such as Chrome, and that tip really does work sometimes. But when you install Chrome yourself, you find its features too bare-bones, its interface too ugly, and you can't even get onto Google. Is this really the Chrome that everyone calls so handy? This article is mainly here to clear up these beginner questions.
To sum up, beginners feel Chrome is nothing special—or even less handy than 360 Browser—for two reasons:

1.Chrome starts out very minimal and doesn't come with the many useless features that 360 Browser includes, so beginners think Chrome is pretty ordinary

2.The main point is that nobody tells you how to extend Chrome's features

In a word, Chrome's strength lies in its **simplicity** and its enormous **extensibility**. Without further ado, the useful stuff is below.

## 1. Installing Google Chrome

Download the installer from the official website, double-click it, and follow the prompts to install.

## 2. Setting Up Access to the Global Internet

A browser that can't reach the global internet has no soul. You'll need to install the `Ghelper` extension.

1.Open Chrome. In the upper-right corner of the interface are three vertically arranged dots. Click them and go to `More tools` > `Extensions`; or type `chrome://extensions/` directly in the address bar and press Enter. Either way, the screen below will appear.

<img src="/images/blog/google-chrome-browser/9-1.png" width="2711" height="1252" alt="1.Open Chrome. In the upper-right corner of the interface are three vertically arranged dots. Click them and go to More tools &gt; Extensions; or type chrome://extensions/ d… (Figure 9-1)" loading="lazy" decoding="async" />

2.On the page above, click "Load unpacked" and select the ghelper_source directory in this download package; or **drag** `Ghelper_1.4.6.crx` directly into the blank area to install it (the latter method is recommended because it's simpler).

3.After installation, you'll see the **Ghelper** extension icon on the right side of the address bar. Click it to open the **Ghelper** sign-in page.

<img src="/images/blog/google-chrome-browser/9-2.png" width="705" height="178" alt="3.After installation, you&#x27;ll see the Ghelper extension icon on the right side of the address bar. Click it to open the Ghelper sign-in page. (Figure 9-2)" loading="lazy" decoding="async" />

4.On the sign-in page, click "New user registration" and sign up to start using it. New users get 3 days of VIP; after 3 days you only have the free tier. The key point is that the free tier includes services such as **Google** and **Google Scholar**, so you don't need to buy VIP.

## 3. Tampermonkey (Oil Monkey)

Tampermonkey is a free and very powerful browser extension. Almost every feature you need has a corresponding script, and later I'll recommend a few commonly used scripts so you can get a feel for how powerful it is.
Installing it is very simple: search for Tampermonkey in the Chrome Web Store and click Install. I've also kindly provided the URL here ([link](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)). I'd also like to explain why I didn't install Ghelper from the Chrome Web Store: the reason is simple—at the time I couldn't connect to the outside internet!!!
Below I'll briefly list a few common functions. Before I do, I should give you a Tampermonkey script repository. It has a huge number of scripts with different functions, so feel free to browse if you're interested.

**Tampermonkey Script Repository**: [Greasy Fork](https://greasyfork.org/zh-CN)

### 3.1 Downloading Directly from Baidu Netdisk

As the name suggests, this lets you download files from Baidu Netdisk directly without going through Baidu Netdisk's software—so there's no speed limit to speak of. Doesn't that sound impressive? Here you only need to install one script to do it easily.

1.Search for Baidu on Greasy Fork. Among the large pile of scripts that come up, find [Baidu Netdisk Direct Download Assistant (Direct Link Accelerated Version)](https://greasyfork.org/zh-CN/scripts/39504-%E7%99%BE%E5%BA%A6%E7%BD%91%E7%9B%98%E7%9B%B4%E6%8E%A5%E4%B8%8B%E8%BD%BD%E5%8A%A9%E6%89%8B-%E7%9B%B4%E9%93%BE%E5%8A%A0%E9%80%9F%E7%89%88) (⚠️ Broken link: HTTP 404, checked on 2026-12-20), then click through to the script's page and click Install.
2.I recommend using it with the IDM downloader. It doesn't limit speed and supports multiple threads—**especially useful when downloading databases from NCBI**.
3.Install IDM. Download it from the official website, double-click the installer, and follow the prompts. On first run it will prompt you to configure browser settings; just **configure it according to the prompt** that pops up.
4.Crack IDM. Put `IDM_6.2x_Crack_v16.2.rar` into the IDM installation directory and extract it there, then double-click `IDM_6.2x_Crack_v16.2.exe` and click `Crack` in the window that appears.
5.Crack files will be flagged and removed by antivirus software, so before using this one you need to **disable** all **antivirus software**. After each IDM update, if you're asked for a serial number, just run the crack again.

At this point, you can happily download files from Baidu Netdisk (note that downloading folders isn't supported). The download example is shown below:

After selecting the file you want to download, click the arrow-marked spots in order. After a few seconds, the IDM download window will pop up.

<img src="/images/blog/google-chrome-browser/9-3.png" width="1328" height="577" alt="After selecting the file you want to download, click the arrow-marked spots in order. After a few seconds, the IDM download window will pop up. (Figure 9-3)" loading="lazy" decoding="async" />

<img src="/images/blog/google-chrome-browser/9-4.png" width="1437" height="789" alt="After selecting the file you want to download, click the arrow-marked spots in order. After a few seconds, the IDM download window will pop up. (Figure 9-4)" loading="lazy" decoding="async" />

The Tampermonkey script repository also has scripts for removing browser ads; install the appropriate one from Greasy Fork yourself.

## 4. Scholarscope

Research inevitably involves dealing with NCBI, but you can only search for articles by opening NCBI. The bigger issue is that, as a beginner with no experience, I had no idea what a journal's impact factor was. The `Scholarscope` extension solves this problem.
Search for `Scholarscope` in the Chrome Web Store and install it with one click, then you're all set. Click the `Scholarscope` extension icon on the right side of the address bar and enter keywords to search for articles. There are also some small features you can explore yourself; see the screenshots below.

1.Follow the screenshot below to open the global settings.

<img src="/images/blog/google-chrome-browser/9-5.png" width="200" height="470" alt="1.Follow the screenshot below to open the global settings. (Figure 9-5)" loading="lazy" decoding="async" />

2.Check the items you want to display and enter `sci-hub.tw/` in the download address field, and you can download the paper directly (note: if the link stops working, you'll need to change the Sci-Hub address).

<img src="/images/blog/google-chrome-browser/9-6.png" width="400" height="249" alt="2.Check the items you want to display and enter sci-hub.tw/ in the download address field, and you can download the paper directly (note: if the link stops working, you&#x27;l… (Figure 9-6)" loading="lazy" decoding="async" />

3.The result looks like this. Click the icons to see what they do.

<img src="/images/blog/google-chrome-browser/9-7.png" width="600" height="176" alt="3.The result looks like this. Click the icons to see what they do. (Figure 9-7)" loading="lazy" decoding="async" />

----

Finally, Chrome has many more features waiting to be explored. This article only introduced the more commonly used extensions; there are many others, and you're welcome to explore them yourself.
