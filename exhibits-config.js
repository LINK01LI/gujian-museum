/**
 * 中国古建数字档案馆 — 展馆配置文件
 * ---------------------------------------------------------
 * 日后新增第 5、第 6 个项目时，只需两步：
 * 1. 将新项目的 dist 内容（含 index.html 和 assets/）放入 exhibits/新目录名/
 * 2. 在下方 EXHIBITS 数组中复制一段对象并修改标题、年代、路径即可！
 */
window.MUSEUM_CONFIG = {
  siteTitle: '中国古建数字档案馆',
  siteSubtitle: 'Interactive 3D Digital Archive of Ancient Chinese Timber Architecture',
  tagline: '跨越唐、宋、辽、北魏的纯木与悬崖营造奇迹 · 纯前端 WebGL 实时交互复原',
  footerNote: '展示性三维数字复原与结构力学原理示意 · 全站资源本地化打包，支持国内极速访问',

  // 展馆分类筛选标签
  categories: [
    { id: 'all', label: '全部展馆' },
    { id: 'shanxi', label: '山西古建系列' },
    { id: 'imperial', label: '皇家宫观复原' },
    { id: 'reserved', label: '规划预留位' }
  ],

  // 已上线展馆（按历史年代与系列编号排列）
  exhibits: [
    {
      id: 'foguang',
      code: 'ARCHIVE 01',
      title: '佛光寺东大殿',
      subtitle: '全寺格局与大唐木构之巅',
      dynasty: '唐 · 大中十一年（857 年）',
      location: '山西 · 五台',
      category: 'shanxi',
      status: 'live',
      path: './exhibits/foguang/index.html',
      accent: '#d97706',
      motif: 'tang_hall',
      tags: ['殿堂型木构', '七铺作斗拱', '全寺格局'],
      description: '现存最宏伟的唐代木构殿堂之一，梁思成、林徽因发现的“中国第一国宝”，完整呈现大唐雄浑出檐与殿堂构架之美。'
    },
    {
      id: 'yuqing',
      code: 'ARCHIVE 02',
      title: '玉清昭应宫：东京天宫',
      subtitle: '北宋皇家道教宫观数字复原',
      dynasty: '北宋 · 大中祥符年间',
      location: '河南 · 开封（东京）',
      category: 'imperial',
      status: 'live',
      path: './exhibits/yuqing/index.html',
      accent: '#c084fc',
      motif: 'song_palace',
      tags: ['北宋官式营造', '皇家宫观', '文献数字复原'],
      description: '依据北宋史料与《营造法式》传统建构的皇家道教宫观意象复原，再现东京汴梁“天宫”式宏大建筑群落。'
    },
    {
      id: 'yingxian',
      code: 'ARCHIVE 03',
      title: '应县木塔：千年榫卯抗震解剖室',
      subtitle: '明五暗四九层剖切与柔性抗震模拟',
      dynasty: '辽 · 清宁二年（1056 年）',
      location: '山西 · 应县',
      category: 'shanxi',
      status: 'live',
      path: './exhibits/yingxian/index.html',
      accent: '#f59e0b',
      motif: 'liao_pagoda',
      tags: ['明五暗四', '筒中筒柱网', '地震波模拟'],
      description: '现存世界最高纯木楼阁式佛塔（通高约 67.31 米），支持实时九层纵剖、垂直爆炸与柔性剪切梁地震波抗震演示。'
    },
    {
      id: 'xuankong',
      code: 'ARCHIVE 04',
      title: '悬空寺：恒山峭壁半插飞梁',
      subtitle: '崖壁立木承重与栈道空间解析',
      dynasty: '北魏始建 · 历代重修',
      location: '山西 · 浑源恒山',
      category: 'shanxi',
      status: 'live',
      path: './exhibits/xuankong/index.html',
      accent: '#38bdf8',
      motif: 'cliff_temple',
      tags: ['半插飞梁', '崖壁力学', '三教合一'],
      description: '凌空嵌于恒山金龙峡翠屏峰绝壁之上的奇观建筑，直观解析横梁入岩、立木支承与危崖借势的惊险结构智慧。'
    }
  ],

  // 日后扩充预留展位（新增项目后可删减或继续顺延编号）
  reservedSlots: [
    {
      code: 'ARCHIVE 05',
      title: '下一座古建数字展馆（预留位）',
      dynasty: '规划中 · 可随时接入',
      location: '敬请期待',
      category: 'reserved',
      description: '已预留标准目录接口与卡片展位。将新项目的静态构建包放入 exhibits/ 目录并在 exhibits-config.js 登记即可自动上线。'
    },
    {
      code: 'ARCHIVE 06',
      title: '扩展数字档案展位（预留位）',
      dynasty: '规划中 · 可随时接入',
      location: '敬请期待',
      category: 'reserved',
      description: '支持无限横向扩展更多山西古建、唐宋木构或文物解剖专题，所有展馆共享同一域名与返回总馆导航。'
    }
  ]
};
