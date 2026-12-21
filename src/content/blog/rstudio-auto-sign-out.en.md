---
postSlug: rstudio-auto-sign-out
order: 25
title: "Fixing RStudio's Automatic Sign-Out"
description: "This post explains how to remove the Your will be automatically signed out after 60 minutes of inactivity. message from the RStudio sign-in screen. The message means just what it says: after 60 minutes of inactivity, you are signed out. Although this is intended to protect users, I don't need it."
date: 2020-08-13
category: "Linux & environments"
lang: en
draft: false
---
This post explains how to remove the `Your will be automatically signed out after 60 minutes of inactivity.` message from the **RStudio** sign-in screen. The message means just what it says: after 60 minutes of inactivity, you are signed out. Although this is intended to protect users, I don't need it.

<img src="/images/blog/rstudio-auto-sign-out/25-1.png" width="1181" height="456" alt="This post explains how to remove the Your will be automatically signed out after 60 minutes of inactivity. message from the RStudio sign-in screen. The message means just… (Figure 25-1)" loading="lazy" decoding="async" />

Simply put, we want to turn the left screenshot above into the right one, and the procedure is fairly simple. Modify or add the following settings in `/etc/rstudio/rserver.conf`. If you only need the result shown above, you only need to change `auth-timeout-minutes`; you can adjust the other parameters later if needed.

``` shell
www-address=0.0.0.0 # IP
rsession-which-r=/usr/bin/R # Path to R
www-port=8787 # Port
auth-timeout-minutes=0 # Time until automatic sign-out
auth-stay-signed-in-days=30 # Number of days to stay signed in automatically
```

----

References:
[1.RStudio Server: "Stay signed in" has no effect #5449](https://github.com/rstudio/rstudio/issues/5449)
