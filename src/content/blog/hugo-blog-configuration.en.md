---
postSlug: hugo-blog-configuration
order: 8
title: "Fine-Tuning Your Hugo Blog"
description: "If you want a good-looking blog, the fastest route is to choose a theme first and then configure it according to the theme's documentation. Experts can ignore this. This article mainly records my process for configuring hugo-tranquilpeak-theme and a few special syntax features for md documents."
date: 2020-04-17
category: "Productivity & writing"
lang: en
draft: false
---
If you want a good-looking blog, the fastest route is to choose a theme first and then configure it according to the theme's documentation. Experts can ignore this. This article mainly records my process for configuring [hugo-tranquilpeak-theme](https://github.com/kakawait/hugo-tranquilpeak-theme/blob/master/docs/user.md) and a few special syntax features for **md** documents.

## 1. Modifying the config.toml File

If you're reading this, you've surely already changed your **Hugo** theme, so I won't repeat how to do that.
The `themes/hugo-tranquilpeak-theme/exampleSite` directory contains a config.toml file, which is the theme's configuration file. You can use it to overwrite the **config.toml** file in the same directory as `themes`, then modify the overwritten file. The theme's configuration documentation explains things in great detail, so I'll only record the parts I configured.

### 1.1 Changing Your Avatar

A blog with no personalized avatar has no soul. This theme uses the avatar associated with your email by default, and only falls back to the picture link after `picture` if the email is invalid. That isn't convenient: it slows down avatar loading, and there's a good chance the avatar ends up as your email's **logo**. Don't ask me how I know.
To solve this, I simply commented out the `gravatarEmail` line and used the image URL directly as my avatar.

```
[author]
  name = "Firstname Lastname"
  bio = "Super bio with markdown support **COOL**"
  job = "Your job title"
  location = "France"
  # Your Gravatar email. Overwrite `author.picture` everywhere in the blog
  gravatarEmail = "thibaud.lepretre@gmail.com"
  # Your profile picture
  # Overwritten by your gravatar image if `author.gravatarEmail` is filled
  picture = "https://cdn1.iconfinder.com/data/icons/ninja-things-1/1772/ninja-simple-512.png"
  # Your Twitter username without the @. E.g : thibaudlepretre
  # twitter = "thibaudlepretre"
  # Your google plus profile id. E.g : +ThibaudLepretre or 114625208755123718311
  # googlePlus = "+ThibaudLepretre"
```

### 1.2 Switching Between Sidebar Widths

`[params]` contains the following parameter, which offers six options to choose from, each with a short description. The most intuitive approach is to try all of them and then pick the one you like. Personally, I chose option 2.

```
  # Customization
  # Define the behavior of the sidebar
  # 1: Display extra large sidebar on extra large screen, large sidebar on large screen,
  #    medium sidebar on medium screen and header bar on small screen and
  # extra large sidebar is swiped on extra large screen and large sidebar on all lower screen (default)
  # 2: Display large sidebar on large screen, medium sidebar on medium screen and
  #    header bar on small screen and large sidebar is swiped
  # 3: Display medium sidebar on large and medium screen and header bar on small screen and
  #    medium sidebar is swiped
  # 4: Display header bar on all screens, extra large sidebar is swiped on extra large screen and
  #    large sidebar is swiped on all lower screens
  # 5: Display header bar on all screens and large sidebar is swiped on large screen
  # 6: Display header bar on all screens and medium sidebar is swiped
  sidebarBehavior = 1
```

### 1.3 Setting Up the Menu Bar

**menu** contains three types: `[[menu.main]]`, `[[menu.links]]`, and `[[menu.misc]]`. All three have the format shown below.

```
[[menu.main]]
  weight = 2
  identifier = "categories"
  name = "Categories"
  pre = "<i class=\"sidebar-button-icon fa fa-lg fa-bookmark\"></i>"
  url = "/categories"
```

- weight: As I understand it, this sets the order—it's used for sorting
- url: The path or link
- pre: The icon

What I mainly want to talk about here is the `pre` parameter. It may be easy for people who build web pages, but as a beginner I was at a total loss. Fortunately, almighty Google led me to a fantastic website: [Font Awesome](https://fontawesome.dashgame.com/).
The **Font Awesome** homepage is shown below. It offers not only a huge number of icons but also very simple usage—just change the name and you're ready to go. There are other interesting uses too, which you can look into if you're interested; I only need to change icons.

<img src="/images/blog/hugo-blog-configuration/8-1.png" width="600" height="268" alt="The Font Awesome homepage is shown below. It offers not only a huge number of icons but also very simple usage—just change the name and you&#x27;re ready to go. There are othe… (Figure 8-1)" loading="lazy" decoding="async" />

<img src="/images/blog/hugo-blog-configuration/8-2.png" width="600" height="243" alt="The Font Awesome homepage is shown below. It offers not only a huge number of icons but also very simple usage—just change the name and you&#x27;re ready to go. There are othe… (Figure 8-2)" loading="lazy" decoding="async" />

### 1.4 Setting the Sidebar Image

Place the image in the `themes/hugo-tranquilpeak-theme/static/images` directory, then change the image name after the `coverImage` parameter in `[params]`.

```
  # Your blog cover picture. I STRONGLY recommend you to use a CDN to speed up loading of pages.
  # There is many free CDN like Cloudinary or you can also use indirectly
  # by using services like Google Photos.
  # Current image is on AWS S3 and delivered by AWS CloudFront.
  # Otherwise put your image, for example `cover.jpg` in folder `static/images/`,
  # and use relative url : `images/cover.jpg`
  coverImage = "images/cover.jpg"
```

### 1.5 End-of-Post Links

`[params]` also has the parameter shown below, which is where you set the sharing links at the end of a post.

```
  [[params.sharingOptions]]
    name = "Twitter"
    icon = "fa-twitter"
    url = "https://twitter.com/intent/tweet?text=%s"
```

<img src="/images/blog/hugo-blog-configuration/8-3.png" width="600" height="138" alt="[params] also has the parameter shown below, which is where you set the sharing links at the end of a post. (Figure 8-3)" loading="lazy" decoding="async" />

## 2. Special Formatting for md Documents

### 2.1 Categorizing Posts

Categorizing posts is a good habit. The theme provides the following taxonomies to help you manage posts better. Add them to the **config.toml** file, and then use the corresponding format in your **md** documents to assign categories.

```
[taxonomies]
  tag = "tags"
  category = "categories"
  archive = "archives"
```

Below is an **md** document template that uses categories and sets a post cover.

```
---
title: "Example paper"
thumbnailImagePosition: left
thumbnailImage: //d1u9biwaxjngwg.cloudfront.net/cover-image-showcase/city-750.jpg
coverImage: //d1u9biwaxjngwg.cloudfront.net/cover-image-showcase/city.jpg
metaAlignment: center
coverMeta: out
date: 2015-05-13
categories:
- tranquilpeak
- features
tags:
- cover image
---
```

The most intuitive approach is to edit directly and watch what changes, so I won't explain it here—just look at the two screenshots below.

<img src="/images/blog/hugo-blog-configuration/8-4.png" width="600" height="535" alt="The most intuitive approach is to edit directly and watch what changes, so I won&#x27;t explain it here—just look at the two screenshots below. (Figure 8-4)" loading="lazy" decoding="async" />

<img src="/images/blog/hugo-blog-configuration/8-5.png" width="600" height="348" alt="The most intuitive approach is to edit directly and watch what changes, so I won&#x27;t explain it here—just look at the two screenshots below. (Figure 8-5)" loading="lazy" decoding="async" />

### 2.1 Setting Post Previews in the Title List

Observant readers will notice that in the screenshot above, each title shows only a short preview of the post, unlike the long block of post content that appears under the titles on their own blogs—making the table-of-contents page less clean.

This is very easy to do. In your **md** document, use the following statement as a divider. Everything above it becomes the preview, and the section above it is not lost when reading the full post.

```
<!--more-->
```

That's everything I've recorded about these configuration details and writing documents. I'll keep updating this if anything changes. Finally, the references include how to set up comments.

----

**References:**
[1. Configure Hugo](https://www.gohugo.cn/getting-started/configuration/) (⚠️ Broken link: HTTP 404, checked on 2026-12-20)
[2. Lesson 7: Build a Super-Fast Blog with the Hugo Engine](https://www.bilibili.com/video/BV1bE411k7bq)
[3. Hugo Blog Building Series](https://dp2px.com/series/Hugo%e5%8d%9a%e5%ae%a2%e6%90%ad%e5%bb%ba/index.html)
[4. Simple Comment Interaction with Hugo and Valine](https://www.nashome.cn/post/hugo-valine/)
[5. A Step-by-Step Guide to Adding the Valine Comment System in HUGO](https://www.bilibili.com/video/av84392015)
[6. Font Awesome](https://fontawesome.dashgame.com/)
