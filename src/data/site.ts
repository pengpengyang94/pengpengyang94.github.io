export const LANGS = ['zh', 'en'] as const;

export type Lang = (typeof LANGS)[number];
export type Section = 'blog' | 'research' | 'cv';

export const SITE_URL = 'https://pengpengyang94.github.io';

export const routes = {
  zh: {
    home: '/',
    blog: '/blog/',
    research: '/research/',
    cv: '/cv/',
  },
  en: {
    home: '/en/',
    blog: '/en/blog/',
    research: '/en/research/',
    cv: '/en/cv/',
  },
} as const satisfies Record<Lang, Record<Section | 'home', string>>;

export const platforms = [
  {
    name: 'GitHub',
    href: 'https://github.com/pengpengyang94',
  },
  {
    name: 'Bilibili',
    href: 'https://space.bilibili.com/87148526',
  },
  {
    name: 'Google Scholar',
    href: 'https://scholar.google.com/citations?hl=en&user=3SjJtZMAAAAJ&view_op=list_works&sortby=pubdate',
  },
] as const;

export const ui = {
  zh: {
    locale: 'zh-CN',
    ogLocale: 'zh_CN',
    skip: '跳到正文',
    brand: 'Pengpeng Yang',
    homeLabel: 'Pengpeng Yang 首页',
    navLabel: '主导航',
    nav: {
      blog: 'Blog',
      research: '学术成果',
      cv: 'CV',
    },
    languageLabel: '语言',
    otherPlatforms: '其他平台',
    dossier: '档案',
    researchName: '学术成果',
    cvName: '个人简历',
    allPosts: '全部文章',
    browseByTopic: '按主题看',
    browseByTopicLabel: '按主题查看文章',
    pagination: {
      label: '文章分页',
      previous: '上一页',
      next: '下一页',
    },
    olderPosts: '更早的文章',
    inProgress: '整理中',
    inPreparation: '制作中',
    readPost: '读下去',
    openExternal: '在新窗口打开',
    tagline: '写下来，慢慢读。',
    footerMark: 'Notes / 手记',
    home: {
      kind: '博客',
      status: '文章整理中',
      titleHtml: '第一篇文章，<br>正在整理中。',
      body: '还没有发布文章。写好后，最新一篇会出现在这里。',
    },
    blog: {
      title: '全部文章',
      kicker: '文章',
      status: '文章整理中',
      emptyTitle: '文章正在整理中。',
      emptyBody: '还没有发布文章。写好后，会先出现在首页，也会归档在这里。',
    },
    research: {
      title: '学术成果',
      kicker: '档案',
      status: '正在整理',
      body: '论文、报告和学术主页正在整理。完成后会在这里列出；现在可以先在 Google Scholar 查看我的主页。',
      action: '打开 Google Scholar',
    },
    cv: {
      title: '个人简历',
      kicker: '档案',
      status: '正在制作',
      body: '完整的简历正在制作中。完成后会在这里更新。',
    },
    backHome: '返回首页',
    notFound: {
      title: '这一页没有写。',
      body: '你要找的页面不存在，或者已经被移走了。',
      home: '回到首页',
    },
    post: {
      back: '全部文章',
      empty: '这篇文章暂时没有正文。',
    },
  },
  en: {
    locale: 'en',
    ogLocale: 'en_US',
    skip: 'Skip to content',
    brand: 'Pengpeng Yang',
    homeLabel: 'Pengpeng Yang home',
    navLabel: 'Main navigation',
    nav: {
      blog: 'Blog',
      research: 'Research',
      cv: 'CV',
    },
    languageLabel: 'Language',
    otherPlatforms: 'Elsewhere',
    dossier: 'Dossier',
    researchName: 'Research',
    cvName: 'CV',
    allPosts: 'All posts',
    browseByTopic: 'Browse by topic',
    browseByTopicLabel: 'Browse posts by topic',
    pagination: {
      label: 'Pagination',
      previous: 'Previous',
      next: 'Next',
    },
    olderPosts: 'Earlier posts',
    inProgress: 'In progress',
    inPreparation: 'In preparation',
    readPost: 'Read the note',
    openExternal: 'opens in a new tab',
    tagline: 'Written down, read slowly.',
    footerMark: 'Notes / 手记',
    home: {
      kind: 'Blog',
      status: 'Posts in progress',
      titleHtml: 'The first note is<br>being written.',
      body: 'No posts yet. The first one will appear here when it is ready.',
    },
    blog: {
      title: 'All posts',
      kicker: 'Writing',
      status: 'Writing in progress',
      emptyTitle: 'The notes are being gathered.',
      emptyBody: 'No posts yet. The first one will appear on the home page and in this archive.',
    },
    research: {
      title: 'Research',
      kicker: 'Dossier',
      status: 'In progress',
      body: 'Publications, talks and my Google Scholar profile are being gathered. You can find my work on Google Scholar in the meantime.',
      action: 'Open Google Scholar',
    },
    cv: {
      title: 'Curriculum Vitae',
      kicker: 'Dossier',
      status: 'In preparation',
      body: 'The full CV is being prepared and will appear here.',
    },
    backHome: 'Back to home',
    notFound: {
      title: 'This page has not been written.',
      body: 'The page you were looking for does not exist, or it has moved.',
      home: 'Back to home',
    },
    post: {
      back: 'All posts',
      empty: 'This post has no body yet.',
    },
  },
} as const;
