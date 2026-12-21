---
postSlug: markdown-syntax
order: 5
title: "码字必备的Markdown语法"
description: "本文主要对码字常用Markdown语法进行说明，如标题、目录、强调、换行、图片与链接、引用、代码、和分割线，其他语法详见文末参考资料。"
date: 2019-07-04
category: "效率工具与写作"
lang: zh
draft: false
---
**写在前面：**

- 本文主要对**码字常用**Markdown语法进行说明，如标题、目录、强调、换行、图片与链接、引用、代码、和分割线，其他语法详见文末参考资料。
- 本文为了便于快速记忆且不混淆，大部语法只对其中最便于使用的方式进行说明。

## 标题

说明：`#`后面有空格，一个`#`代表一级标题，最多6个`#`代表六级标题。

```markdown
# 一级标题
###### 六级标题
```

效果如下：

<img src="/images/blog/markdown-syntax/5-1.png" width="500" height="138" alt="效果如下：（图 5-1）" loading="lazy" decoding="async" />

## 目录

说明：在所需插入目录的地方写入`[TOC]`即可，根据个人喜好设置即可，由于**大纲**能够代替目录的作用，所以为了使文本更加简洁，本文不建议生成目录。

## 强调

说明：前后加`**`为**加粗**；前后加`*`为*倾斜*；前后加`~~`为删除。

```markdown
**加粗**
*倾斜*
~~删除~~
```

## 首行缩进

两种方式：
一是行首添加 `&#160; &#160; &#160; &#160;`
二是将输入法调成**全角**输入，然后**空格两次**即可

## 换行

说明：文本后加上两个空格表示换行

## 图片与链接

说明：

插入图片与链接的语法只相差一个`!`，且插入图片语法中`()`的内容可以为**URL**或**路径**，而插入链接中`()`的内容只能是**URL**。

<img src="/images/blog/markdown-syntax/5-2.png" width="350" height="69" alt="插入图片与链接的语法只相差一个!，且插入图片语法中()的内容可以为URL或路径，而插入链接中()的内容只能是URL。（图 5-2）" loading="lazy" decoding="async" />

注意：

上述语法语法只能插入图片，而不能对图片进行调节，所以推荐使用基于**html**格式的插入图片语法，其中就可以对图片大小及位置进行修改。

<img src="/images/blog/markdown-syntax/5-3.png" width="500" height="31" alt="上述语法语法只能插入图片，而不能对图片进行调节，所以推荐使用基于html格式的插入图片语法，其中就可以对图片大小及位置进行修改。（图 5-3）" loading="lazy" decoding="async" />

## 引用

说明：使用`>`+`空格`+`内容`

```markdown
> 引用
```

效果如下：

<img src="/images/blog/markdown-syntax/5-4.png" width="500" height="43" alt="效果如下：（图 5-4）" loading="lazy" decoding="async" />

## 代码

说明：

- 分为`行内代码`和`代码块`
- `行内代码`则在其前后加  `
- 代码块则在其上下行加  ```
- 代码块上行的 ``` + **空格** + **语言名称**可使代码根据语言类型高亮；而在Typora中只需直接输入**语言名称**即可
- 在英文输入状态下，使用**Tab上方的键**即可打出 `

代码如下：

<img src="/images/blog/markdown-syntax/5-5.png" width="350" height="150" alt="代码如下：（图 5-5）" loading="lazy" decoding="async" />

效果如下：(**显示行号**可在Typora的`文件`-`偏好设置`-`代码块`中进行设置)

```python
f1=open('dif_data_all_v2.tab','r')
lines=f1.readlines()
for i in lines[1:]:
    print(i)
```

## 分割线

说明：三个及以上的`-`代表分割线

## 脚注

说明：使用`[^标记]`来定义脚注[^1]。

<img src="/images/blog/markdown-syntax/5-6.png" width="400" height="78" alt="说明：使用[^标记]来定义脚注[^1]。（图 5-6）" loading="lazy" decoding="async" class="align-left" />

[^1]: 这是脚注1

----

参考资料：
[1.Markdown的常用语法(个人总结)](https://www.jianshu.com/p/82e730892d42)
[2.Markdown 语法整理大集合2017](https://www.jianshu.com/p/b03a8d7b1719)（⚠️ 链接已失效：HTTP 404，检查于 2026-12-20）
