import { defineConfig } from 'vitepress'

/**
 * 中文搜索分词。
 *
 * 默认分词按标点切分，一整句中文会变成一个词，只能搜到句首的词。
 * 浏览器端拿不到配置里的函数，查询时用的始终是默认分词，
 * 所以这里在建立索引时把每段中文拆成所有 1~4 字的连续片段：
 * 这样「记分」「联系方式」这样的查询都能精确命中，代价是索引体积随文章数量增长。
 * 以后文章多了如果索引太大，可以把 MAX_LEN 调小，或者删掉这个分词器。
 */
const MAX_LEN = 4
const HAN_RUNS = /\p{Script=Han}+|[^\p{Script=Han}]+/gu

function tokenize(text: string): string[] {
  const tokens: string[] = []
  for (const chunk of text.split(/[\n\r\p{Z}\p{P}]+/u)) {
    if (!chunk) continue
    for (const run of chunk.match(HAN_RUNS) ?? []) {
      if (!/\p{Script=Han}/u.test(run)) {
        tokens.push(run)
        continue
      }
      const chars = Array.from(run)
      for (let len = 1; len <= Math.min(chars.length, MAX_LEN); len++) {
        for (let i = 0; i + len <= chars.length; i++) {
          tokens.push(chars.slice(i, i + len).join(''))
        }
      }
    }
  }
  return tokens
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'JTAR',
  description: 'JTAR 的个人站：做过的项目、踩过的坑、想到的事',
  base: '/',

  cleanUrls: true,
  lastUpdated: true,
  // 浅色为主：没有手动切换过外观时，忽略系统的深色偏好；右上角按钮仍可切到深色
  appearance: {
    // 运行时接受 useDark 的所有取值，但 VitePress 的类型只写了 'dark'，所以这里做了类型断言
    initialValue: 'light' as 'dark',
  },
  // 不加载 Google Fonts 上的 Inter，避免国内访问拖慢首屏
  useWebFonts: false,

  sitemap: {
    hostname: 'https://astroschen.github.io',
  },

  head: [['link', { rel: 'icon', href: '/assets/icon/myAvatar.png' }]],

  themeConfig: {
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            tokenize,
          },
        },
        translations: {
          button: {
            buttonText: '搜索',
            buttonAriaLabel: '搜索',
          },
          modal: {
            noResultsText: '找不到相关内容',
            resetButtonTitle: '清除查询',
            footer: {
              selectText: '选择',
              selectKeyAriaLabel: '回车',
              navigateText: '切换',
              navigateUpKeyAriaLabel: '上方向键',
              navigateDownKeyAriaLabel: '下方向键',
              closeText: '关闭',
              closeKeyAriaLabel: 'Esc',
            },
          },
        },
      },
    },

    nav: [
      { text: '首页', link: '/' },
      { text: '作品', link: '/works/' },
      { text: '文章', link: '/posts/' },
      { text: '关于', link: '/about' },
    ],

    socialLinks: [{ icon: 'github', link: 'https://github.com/astroschen' }],

    outline: {
      level: 2,
      label: '目录',
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    lastUpdated: {
      text: '最后更新于',
    },

    footer: {
      message: '内容为个人原创，转载请注明出处',
      copyright: '© 2026 JTAR',
    },
  },
})
