---
postSlug: hugo-blog-windows
order: 7
title: "Building a Personal Blog with Hugo (Windows)"
description: "This article mainly records my process for building a personal blog with Hugo + GitHub. I first came across Hugo by chance in a tweet, and as I learned more I found that Hugo has two big advantages—fast builds and a wealth of themes—especially in build speed."
date: 2020-04-15
category: "Productivity & writing"
lang: en
draft: false
---
This article mainly records my process for building a personal blog with Hugo + GitHub. I first came across Hugo by chance in a tweet, and as I learned more I found that Hugo has two big advantages—fast builds and a wealth of themes—especially in build speed.

## 1. Create a New GitHub Repository

Create a new **repository**: https://github.com/new
In **Repository name**, enter `name.github.io`. Note that **name** must be your GitHub account name.

<img src="/images/blog/hugo-blog-windows/7-1.png" width="600" height="522" alt="In Repository name, enter name.github.io. Note that name must be your GitHub account name. (Figure 7-1)" loading="lazy" decoding="async" />

## 2. Download and Install the Appropriate Hugo Version

Download links for the various versions: https://github.com/gohugoio/hugo/releases
My computer runs 64-bit Windows, so I downloaded the version shown below.

<img src="/images/blog/hugo-blog-windows/7-2.png" width="600" height="242" alt="My computer runs 64-bit Windows, so I downloaded the version shown below. (Figure 7-2)" loading="lazy" decoding="async" />

Note:
1.**The extracted directory is the installation directory**—choose the extraction location as needed.
2.It is a good idea to add the installation directory to the system environment variables so you can call it conveniently later.

After installation, run the following command in **cmd** to check that the installation succeeded.

```
# Go to the installation directory; if you added it to the system environment variables, you don't need to enter the installation folder
cd /install dir path/ 
# Check whether the installation was successful
hugo version
```

If you see something like the screenshot below, the installation succeeded.

<img src="/images/blog/hugo-blog-windows/7-3.png" width="600" height="46" alt="If you see something like the screenshot below, the installation succeeded. (Figure 7-3)" loading="lazy" decoding="async" />

## 3. Create a Hugo Site

```
# Go to the directory where you want to keep your site folder
cd /save dir path/ 
# Create a new Hugo site (yang-blog is the name)
hugo new site yang-blog
```

## 4. Change the Theme

Create a **themes** folder inside **yang-blog** to store themes.
Hugo Themes: https://themes.gohugo.io

Choose a suitable theme from the link above and click it to open the theme's page, which includes installation instructions. Taking **Mainroad** as an example, there are two cases:

### 4.1 If Git Is Installed

Use `git` to download the theme. On the theme's page you'll see installation instructions like this.

<img src="/images/blog/hugo-blog-windows/7-4.png" width="600" height="168" alt="Use git to download the theme. On the theme&#x27;s page you&#x27;ll see installation instructions like this. (Figure 7-4)" loading="lazy" decoding="async" />

```
# Go into the themes directory
cd .\yang-blog\themes
# Download the mainroad theme
git clone https://github.com/vimux/mainroad
```

### 4.2 If Git Is Not Installed

Click the **Download ** option in the screenshot below to open the theme's **GitHub** page.

<img src="/images/blog/hugo-blog-windows/7-5.png" width="400" height="338" alt="Click the Download option in the screenshot below to open the theme&#x27;s GitHub page. (Figure 7-5)" loading="lazy" decoding="async" />

As shown below, click **Download ZIP** under **Clone or download**, then extract the archive into the **themes** folder.

<img src="/images/blog/hugo-blog-windows/7-6.png" width="400" height="296" alt="As shown below, click Download ZIP under Clone or download, then extract the archive into the themes folder. (Figure 7-6)" loading="lazy" decoding="async" />

Finally, add the line `theme = "mainroad"` to `config.toml` in the **yang-blog** folder. The text between the quotation marks is the theme name. That's it—your theme is changed.

Note: you can add `themesDir = "./themes/"` to `config.toml` to set the folder where themes are stored.

## 5. Create a New Post

```
# Go to the directory where you want to keep your site folder
cd .\yang-blog
# Create a new post (yang-blog is the name)
hugo new post/Hugo搭建个人博客（Winsows版）.md
# Then add your content to Hugo搭建个人博客（Winsows版）.md
```

Note: for the newly created **md** file to show up in previews, change **true** after **draft** to **false** as shown below.

<img src="/images/blog/hugo-blog-windows/7-7.png" width="300" height="124" alt="Note: for the newly created md file to show up in previews, change true after draft to false as shown below. (Figure 7-7)" loading="lazy" decoding="async" />

## 6. Preview the Site Locally

```
# Start Hugo
hugo server -D
# Stop
Ctrl+C
```

Open http://localhost:1313 in a browser to preview it.

Note: you need at least one post before you can preview.

## 7. Build the Hugo Site

In the **yang-blog** directory, run the `hugo` command to build your **Hugo** site. By default, the static site is saved to the **public** directory.

## 8. Turn the Site Folder into a Git Repository

Run the following commands in the `/yang-blog/public` directory.

```
## Initialize the Git repository
git init  
## Check that an extra hidden .git folder appears
ls -a
```

## 9. Connect the Local Git Repository to the Remote Repository

Run the following commands in the `/yang-blog/public` directory.

```
# Change this according to your actual situation
git remote add origin git@github.com:pengpengyang94/pengpengyang94.github.io .git
```

Note: In the command above, "pengpengyang94/pengpengyang94.github.io .git" means "your-github-id/your-github-id.github.io.git".

## 10. Commit the Changes to the Local Repository

Run the following commands in the `/yang-blog/public` directory.

```
git status  # Check the current status of your changes
git add .  # Add all modified files
git commit -m "Add a new post"  # The quoted text describes this commit
```

## 11. Push Your Changes to the Remote Repository

Run the following commands in the `/yang-blog/public` directory.

```
git push -u origin master
```

And with that, the entire **blog** is built. From here on you can happily update your posts here!!!

## 12. Daily Editing and Upload Workflow

```
# Run the following command in the ./yang-blog directory to create a new post
hugo new post/paper.md
# Save the updated content to the public directory
hugo

# After editing, update the content on GitHub
# In the /yang-blog/public directory
git status  # Check the current status of your changes
git add .  # Add all modified files
git commit -m "Add a new post"  # The quoted text describes this commit
git push -u origin master
```

----

**References:**
[1. How to Easily Build a Personal Blog with GitHub Pages and Hugo](https://www.jianshu.com/p/ca04631f4438)
[2. Build a Static Blog with Hugo in 30 Minutes](https://linux.cn/article-10048-1.html)
[3. Building a Personal Blog with Hugo + GitHub (Step 1: Initialize a Hugo Project)](https://blog.csdn.net/u013233097/article/details/79780016)
[4. Hugo + GitHub Blog Setup Tutorial!](https://www.jianshu.com/p/68da4f350d97) (⚠️ Broken link: HTTP 404, checked on 2026-12-20)
[5. Build a Personal Blog Quickly and Easily with Hugo + GitHub](https://www.jianshu.com/p/e57bb9cf0bc7)
[6. Hands-On Guide to Building Your Own Personal Blog from Scratch | Second Approach | Hugo](https://www.bilibili.com/video/BV1q4411i7gL?t=695)
[7. HUGO](https://gohugo.io/)
[8. HUGO Chinese Site](https://www.gohugo.cn/)
