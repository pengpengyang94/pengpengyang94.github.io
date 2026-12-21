---
postSlug: rstudio-auto-sign-out
order: 25
title: "解决Rstudio automatically be signed out"
description: "本文记录怎么去除 Rstudio 登录界面中的 Your will be automatically signed out after 60 minutes of inactivity. 提示 。该提示的作用即字面意思：60 mins 不操作就退出，此举虽是出于保护用户的目的，但是对我来说并不需要。"
date: 2020-08-13
category: "Linux 与开发环境"
lang: zh
draft: false
---
本文记录怎么去除 **Rstudio** 登录界面中的  `Your will be automatically signed out after 60 minutes of inactivity.` 提示 。该提示的作用即字面意思：60 mins 不操作就退出，此举虽是出于保护用户的目的，但是对我来说并不需要。

<img src="/images/blog/rstudio-auto-sign-out/25-1.png" width="1181" height="456" alt="本文记录怎么去除 Rstudio 登录界面中的 Your will be automatically signed out after 60 minutes of inactivity. 提示 。该提示的作用即字面意思：60 mins 不操作就退出，此举虽是出于保护用户的目的，但是对我来说并不需要。（图 25-1）" loading="lazy" decoding="async" />

形象的的来说，就是将上面左图变成右图，具体操作也比较简单。在 `/etc/rstudio/rserver.conf` 修改或添加如下参数，若只需达到上图效果则只用改动 `auth-timeout-minutes`，其余参数可在需要的时候再进行修改。

``` shell
www-address=0.0.0.0 # IP
rsession-which-r=/usr/bin/R # R的路径
www-port=8787 # 端口
auth-timeout-minutes=0 #自动退出的时间
auth-stay-signed-in-days=30 #自动保持登录的天数
```

----

参考资料：
[1.RStudio Server: "Stay signed in" has no effect #5449](https://github.com/rstudio/rstudio/issues/5449)
