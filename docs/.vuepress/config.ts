import { viteBundler } from '@vuepress/bundler-vite'
import { defineUserConfig } from 'vuepress'
import { plumeTheme } from 'vuepress-theme-plume'

export default defineUserConfig({
  base: '/',
  lang: 'zh-CN',
  title: '中文 VOCALOID 资讯地图',
  description: '中文 VOCALOID 资讯地图文档站',
  bundler: viteBundler({
  viteOptions: {
    server: {
      allowedHosts: ["docs.ltycommunity.cn"],
    },
  },
}),
  shouldPrefetch: false,
  theme: plumeTheme({
    navbar: [
      { text: '首页', link: '/' },
      { text: '文档', link: '/docs/welcome/' },
    ],
    footer: {
      message: 'Tianyi Community Team',
    },
    editLink: true,
    docsRepo: 'https://github.com/Tianyi-Communtiy-Team/CVIMap-docs',
    docsBranch: 'main',
    docsDir: 'docs',
    plugins: {
      git: true,
    },
    changelog: true,
    contributors: {
      mode: 'block',
    },
    copyright: {
      license: {
        name: 'CC-BY-4.0',
        url: 'https://creativecommons.org/licenses/by/4.0/',
      },
      author: {
        name: 'Tianyi Community Team',
        url: 'https://github.com/Tianyi-Communtiy-Team/CVIMap',
      },
    },
    collections: [
      {
        type: 'doc',
        dir: 'docs',
        title: '文档',
        sidebar: [
          { text: '前言', link: '/docs/welcome/' },
          {
            text: '安装',
            items: [
              { text: 'Android 安装', link: '/docs/android/' },
            ]
          },
          {
            text: '使用',
            items: [
              { text: 'Android 端', link: '/docs/android/how-to-use/' },
              { text: '网页端', link: '/docs/web/how-to-use/' }
            ]
          },
          {
            text: '使用协议',
            items: [
              { text: '用户协议', link: 'https://map.ltycommunity.cn/agreement.php?type=terms' },
              { text: '隐私政策', link: 'https://map.ltycommunity.cn/agreement.php?type=privacy' }
            ]
          }
        ],
      },
      {
        type: 'doc',
        dir: 'docs/pass',
        title: '共鸣 Pass',
        sidebar: [
          { text: '使用', link: '/docs/pass/how-to-use/' },
          { text: '接入', link: '/docs/pass/how-to-access/' }
        ],
      },
    ],
  }),
})