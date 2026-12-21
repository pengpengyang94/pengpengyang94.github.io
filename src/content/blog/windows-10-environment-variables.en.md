---
postSlug: windows-10-environment-variables
order: 20
title: "Setting Windows 10 Environment Variables: A Visual Guide"
description: "This post documents the operation named in the title. I previously discussed understanding and setting environment variables in Linux. Environment variables exist in Windows too, and the concept is exactly the same; the only difference is how they are set on each system."
date: 2020-05-25
category: "Linux & environments"
lang: en
draft: false
---
This post documents the operation named in the title. I previously discussed understanding and setting environment variables in Linux. Environment variables exist in Windows too, and the concept is exactly the same; the only difference is how they are set on each system.

## 1.1 Finding the Environment Variables Window

As shown below, right-click the **Windows key** at ① and select **System** at ②.

<img src="/images/blog/windows-10-environment-variables/20-1.png" width="623" height="1123" alt="As shown below, right-click the Windows key at ① and select System at ②. (Figure 20-1)" loading="lazy" decoding="async" />

When the screen below appears, click **System information** at ③.

<img src="/images/blog/windows-10-environment-variables/20-2.png" width="1350" height="578" alt="When the screen below appears, click System information at ③. (Figure 20-2)" loading="lazy" decoding="async" />

Next, in the window that opens, click **Advanced system settings** at ④, then click **Environment Variables** at ⑤, and you will reach the window for setting environment variables.

<img src="/images/blog/windows-10-environment-variables/20-3.png" width="1058" height="926" alt="Next, in the window that opens, click Advanced system settings at ④, then click Environment Variables at ⑤, and you will reach the window for setting environment variable… (Figure 20-3)" loading="lazy" decoding="async" />

## 1.2 A Quick Overview of the Environment Variables Window and How to Configure It

The window shown below is divided into two sections: **environment variables for the current user** in the upper half and **system variables** in the lower half (these apply to all users of this computer). That is why it is generally recommended to modify the system environment variables so you only have to do it once.

<img src="/images/blog/windows-10-environment-variables/20-4.png" width="1212" height="1185" alt="The window shown below is divided into two sections: environment variables for the current user in the upper half and system variables in the lower half (these apply to a… (Figure 20-4)" loading="lazy" decoding="async" />

Setting an environment variable basically means adding **the path you need to add** to **Path** in the **Variable** column.
Select **Path** and click **Edit** below it to open the window shown below. Depending on your situation, click **New** or **Edit** to add or modify an environment variable. Refer to the image below for the format of the variable path.

<img src="/images/blog/windows-10-environment-variables/20-5.png" width="1037" height="1017" alt="Select Path and click Edit below it to open the window shown below. Depending on your situation, click New or Edit to add or modify an environment variable. Refer to the… (Figure 20-5)" loading="lazy" decoding="async" />

After you finish, remember to click **OK** in each window to make sure the environment variable has been added.
