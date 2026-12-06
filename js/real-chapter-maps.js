// 《史海浮沉录》真实地理经纬度路由与地标覆盖表（覆盖全三卷所有章节与历代王朝图谱定位点）
// 全部坐标采用真实地理经纬度 [lon, lat]，确保每一条行军线、迁徙路线、丝绸之路、郑和航线与地标严格贴合真实欧亚地图

(function () {
  const REAL_CHAPTER_MAPS = {
    // === 卷一：长城之外 ===
    prologue: {
      centerLonLat: [106.0, 38.0],
      zoomDist: 9.8,
      routes: [
        {
          name: "400mm农牧交错带（古长城沿线）",
          color: 0xe2bc6b,
          lonLats: [
            [98.2, 39.8], [103.5, 38.6], [109.8, 40.6], [114.8, 40.8], [119.7, 40.0], [123.8, 41.3]
          ]
        }
      ],
      markers: [
        { name: "阴山敕勒川", lonLat: [110.2, 41.0], color: 0xc23b2b },
        { name: "河西走廊", lonLat: [100.4, 39.0], color: 0xd4a44a },
        { name: "长安（西安）", lonLat: [108.95, 34.27], color: 0x3b7a9e },
        { name: "白山黑水", lonLat: [127.8, 42.6], color: 0x3fb381 },
        { name: "拉萨（青藏高原）", lonLat: [91.1, 29.65], color: 0xb5533c }
      ]
    },
    xiongnu: {
      centerLonLat: [96.5, 43.8],
      zoomDist: 10.2,
      routes: [
        {
          name: "冒顿破东胡（迫使东胡分为乌桓、鲜卑）",
          color: 0xe8bb66,
          lonLats: [
            [102.8, 47.2], [112.5, 46.8], [119.5, 45.2], [122.0, 48.0]
          ]
        },
        {
          name: "霍去病漠北追击与陈汤万里灭西匈奴（郅支城）",
          color: 0x4daac4,
          lonLats: [
            [108.95, 34.27], [100.4, 39.0], [94.66, 40.14], [82.9, 41.7], [71.4, 42.9]
          ]
        },
        {
          name: "北匈奴西迁中亚欧亚草原",
          color: 0xd95343,
          lonLats: [
            [102.8, 47.2], [90.0, 47.5], [76.5, 45.8], [62.0, 46.5], [52.0, 47.2]
          ]
        }
      ],
      markers: [
        { name: "单于庭（东匈奴/鄂尔浑河）", lonLat: [102.8, 47.2], color: 0xd95343 },
        { name: "郅支城（西匈奴·塔拉斯河）", lonLat: [71.4, 42.9], color: 0xe39842 },
        { name: "东胡故地（乌桓山/鲜卑山）", lonLat: [120.5, 46.2], color: 0x5bb8d4 },
        { name: "白登山（大同）", lonLat: [113.3, 40.1], color: 0xd4a44a },
        { name: "狼居胥山（肯特山）", lonLat: [108.5, 48.3], color: 0x4daac4 },
        { name: "长安（呼韩邪入朝）", lonLat: [108.95, 34.27], color: 0x3b7a9e }
      ]
    },
    xianbei: {
      centerLonLat: [115.5, 41.2],
      zoomDist: 9.2,
      routes: [
        {
          name: "曹操奇袭卢龙塞与白狼山破乌桓（207年）",
          color: 0xd95343,
          lonLats: [
            [117.2, 39.1], [118.2, 40.2], [118.9, 41.0], [119.7, 41.3], [120.45, 41.58]
          ]
        },
        {
          name: "拓跋鲜卑南迁之路（嘎仙洞→盛乐→平城→洛阳）",
          color: 0x4daac4,
          lonLats: [
            [123.6, 50.6], [116.0, 46.5], [111.8, 40.4], [113.3, 40.1], [112.45, 34.62]
          ]
        }
      ],
      markers: [
        { name: "白狼山 / 柳城（207曹操破乌桓）", lonLat: [119.7, 41.3], color: 0xd95343 },
        { name: "嘎仙洞（大兴安岭发源地）", lonLat: [123.6, 50.6], color: 0x3fb381 },
        { name: "平城 / 云冈石窟（大同）", lonLat: [113.3, 40.1], color: 0x4daac4 },
        { name: "洛阳（孝文帝迁都）", lonLat: [112.45, 34.62], color: 0xd4a44a }
      ]
    },
    turkic: {
      centerLonLat: [91.5, 43.2],
      zoomDist: 10.6,
      routes: [
        {
          name: "突厥控扼欧亚草原丝路通道",
          color: 0xe8a03f,
          lonLats: [
            [102.8, 47.2], [88.5, 48.0], [75.3, 42.8], [66.9, 39.6], [56.0, 40.5]
          ]
        },
        {
          name: "李靖雪夜奇袭定襄与阴山之战",
          color: 0x4daac4,
          lonLats: [
            [108.95, 34.27], [112.5, 37.8], [111.8, 40.5], [109.5, 41.2]
          ]
        }
      ],
      markers: [
        { name: "金山（阿尔泰山铁场）", lonLat: [88.5, 48.0], color: 0xe8a03f },
        { name: "于都斤山（东突厥汗庭）", lonLat: [102.5, 47.5], color: 0xd95343 },
        { name: "碎叶城（西突厥重镇）", lonLat: [75.3, 42.8], color: 0xd4a44a },
        { name: "长安（渭水便桥）", lonLat: [108.95, 34.27], color: 0x3b7a9e }
      ]
    },
    khitan_jurchen: {
      centerLonLat: [118.5, 40.5],
      zoomDist: 8.8,
      routes: [
        {
          name: "契丹南下与燕云十六州格局",
          color: 0x70a3bd,
          lonLats: [
            [119.3, 43.9], [118.0, 41.5], [116.4, 39.9], [115.0, 35.75]
          ]
        },
        {
          name: "女真阿骨打灭辽与南下汴京",
          color: 0xe36350,
          lonLats: [
            [126.95, 45.5], [123.4, 41.8], [116.4, 39.9], [114.35, 34.8]
          ]
        }
      ],
      markers: [
        { name: "辽上京（巴林左旗）", lonLat: [119.3, 43.9], color: 0x70a3bd },
        { name: "会宁府（金上京·哈尔滨）", lonLat: [126.95, 45.5], color: 0xe36350 },
        { name: "燕京 / 金中都（北京）", lonLat: [116.4, 39.9], color: 0xd4a44a },
        { name: "汴京（北宋开封）", lonLat: [114.35, 34.8], color: 0x3d8575 }
      ]
    },
    mongol: {
      centerLonLat: [100.0, 41.0],
      zoomDist: 11.4,
      routes: [
        {
          name: "蒙古西征与欧亚站赤驿道",
          color: 0xe8bb66,
          lonLats: [
            [110.5, 49.0], [102.8, 47.2], [87.6, 43.8], [69.2, 41.3], [55.0, 43.5]
          ]
        },
        {
          name: "忽必烈建大都与统一江南",
          color: 0xd95343,
          lonLats: [
            [110.5, 49.0], [116.2, 42.3], [116.4, 39.9], [114.3, 30.6], [120.15, 30.28], [118.6, 24.9]
          ]
        }
      ],
      markers: [
        { name: "斡难河源（成吉思汗即位）", lonLat: [110.5, 49.0], color: 0xd95343 },
        { name: "哈拉和林", lonLat: [102.8, 47.2], color: 0xe8bb66 },
        { name: "元大都（北京）", lonLat: [116.4, 39.9], color: 0x4daac4 },
        { name: "泉州刺桐港（海上丝路）", lonLat: [118.6, 24.9], color: 0x3fb381 }
      ]
    },
    tibet_xixia: {
      centerLonLat: [100.0, 34.5],
      zoomDist: 9.2,
      routes: [
        {
          name: "唐蕃古道（长安→西宁→玉树→拉萨）",
          color: 0xd46a50,
          lonLats: [
            [108.95, 34.27], [101.78, 36.62], [97.0, 33.0], [91.1, 29.65]
          ]
        },
        {
          name: "西夏控扼河西丝绸之路",
          color: 0xe8bb66,
          lonLats: [
            [106.2, 38.48], [102.6, 37.9], [98.5, 39.8], [94.66, 40.14]
          ]
        }
      ],
      markers: [
        { name: "逻些（拉萨 / 布达拉宫）", lonLat: [91.1, 29.65], color: 0xd46a50 },
        { name: "兴庆府（西夏银川）", lonLat: [106.2, 38.48], color: 0xe8bb66 },
        { name: "敦煌（丝路咽喉）", lonLat: [94.66, 40.14], color: 0xc27a24 },
        { name: "长安（和亲起点）", lonLat: [108.95, 34.27], color: 0x3b7a9e }
      ]
    },
    manchu: {
      centerLonLat: [108.0, 40.0],
      zoomDist: 10.6,
      routes: [
        {
          name: "萨尔浒至山海关入关定鼎北京",
          color: 0xe8bb66,
          lonLats: [
            [124.8, 41.7], [123.4, 41.8], [119.75, 40.0], [116.4, 39.9]
          ]
        },
        {
          name: "清军平定准噶尔与设伊犁将军",
          color: 0x3fb381,
          lonLats: [
            [116.4, 39.9], [111.7, 40.8], [98.5, 40.2], [87.6, 43.8], [81.3, 43.9]
          ]
        }
      ],
      markers: [
        { name: "盛京（沈阳）", lonLat: [123.4, 41.8], color: 0x3fb381 },
        { name: "山海关", lonLat: [119.75, 40.0], color: 0xd95343 },
        { name: "北京 / 承德避暑山庄", lonLat: [116.4, 39.9], color: 0xe8bb66 },
        { name: "伊犁将军府（新疆）", lonLat: [81.3, 43.9], color: 0x4daac4 }
      ]
    },
    epilogue: {
      centerLonLat: [105.0, 36.5],
      zoomDist: 11.2,
      routes: [
        {
          name: "陆上丝绸之路",
          color: 0xe8bb66,
          lonLats: [
            [108.95, 34.27], [100.4, 39.0], [94.66, 40.14], [75.98, 39.47], [66.9, 39.6]
          ]
        },
        {
          name: "万里茶道与南北大走廊",
          color: 0x4daac4,
          lonLats: [
            [118.0, 27.7], [114.3, 30.6], [116.4, 39.9], [111.7, 40.8], [106.9, 47.9]
          ]
        }
      ],
      markers: [
        { name: "长安（丝路起点）", lonLat: [108.95, 34.27], color: 0x4daac4 },
        { name: "喀什（西域门户）", lonLat: [75.98, 39.47], color: 0xe8bb66 },
        { name: "拉萨（雪域高原）", lonLat: [91.1, 29.65], color: 0xd46a50 },
        { name: "北京（多元一体之都）", lonLat: [116.4, 39.9], color: 0xd95343 }
      ]
    },

    // === 卷二：大唐盛世 ===
    tang_zhenguan: {
      centerLonLat: [102.0, 37.5],
      zoomDist: 10.2,
      routes: [
        {
          name: "李渊晋阳起兵入长安",
          color: 0xd95343,
          lonLats: [[112.55, 37.87], [110.9, 35.6], [108.95, 34.27]]
        },
        {
          name: "盛唐丝绸之路（长安→敦煌→安西四镇→碎叶）",
          color: 0xe8bb66,
          lonLats: [
            [108.95, 34.27], [100.4, 39.0], [94.66, 40.14], [89.2, 42.9], [82.9, 41.7], [75.3, 42.8]
          ]
        }
      ],
      markers: [
        { name: "长安（大明宫/东西市）", lonLat: [108.95, 34.27], color: 0xd95343 },
        { name: "晋阳（太原）", lonLat: [112.55, 37.87], color: 0xe8bb66 },
        { name: "龟兹（安西都护府）", lonLat: [82.9, 41.7], color: 0x4daac4 }
      ]
    },
    tang_wuzhou: {
      centerLonLat: [107.0, 36.5],
      zoomDist: 9.2,
      routes: [
        {
          name: "两京大道（长安 ↔ 神都洛阳）",
          color: 0xb8385a,
          lonLats: [[108.95, 34.27], [110.3, 34.6], [112.45, 34.62]]
        },
        {
          name: "武周收复安西四镇通道",
          color: 0xe8bb66,
          lonLats: [[112.45, 34.62], [103.8, 36.06], [94.66, 40.14], [82.9, 41.7]]
        }
      ],
      markers: [
        { name: "神都洛阳（明堂/天堂）", lonLat: [112.45, 34.62], color: 0xb8385a },
        { name: "乾陵（咸阳乾县）", lonLat: [108.22, 34.57], color: 0xe8bb66 },
        { name: "长安", lonLat: [108.95, 34.27], color: 0x4daac4 }
      ]
    },
    tang_kaiyuan: {
      centerLonLat: [111.5, 33.5],
      zoomDist: 8.6,
      routes: [
        {
          name: "李白漫游路线（蜀中→三峡→扬州→长安→洛阳）",
          color: 0xe8bb66,
          lonLats: [
            [104.7, 31.7], [111.3, 30.7], [119.4, 32.4], [112.45, 34.62], [108.95, 34.27]
          ]
        },
        {
          name: "隋唐大运河（扬州→汴州→洛阳→长安）",
          color: 0x4daac4,
          lonLats: [[119.4, 32.4], [117.2, 34.2], [114.35, 34.8], [112.45, 34.62], [108.95, 34.27]]
        }
      ],
      markers: [
        { name: "长安（大雁塔/曲江）", lonLat: [108.95, 34.27], color: 0xc27a24 },
        { name: "洛阳（李白杜甫相遇）", lonLat: [112.45, 34.62], color: 0xd95343 },
        { name: "扬州（扬一益二商都）", lonLat: [119.4, 32.4], color: 0x4daac4 }
      ]
    },
    tang_anshi: {
      centerLonLat: [111.0, 35.0],
      zoomDist: 8.8,
      routes: [
        {
          name: "安禄山范阳南下攻洛阳破长安",
          color: 0xd95343,
          lonLats: [[116.4, 39.9], [114.5, 36.1], [112.45, 34.62], [110.3, 34.6], [108.95, 34.27]]
        },
        {
          name: "唐玄宗经马嵬坡仓皇入蜀",
          color: 0xe8bb66,
          lonLats: [[108.95, 34.27], [108.35, 34.28], [107.0, 33.1], [104.06, 30.67]]
        }
      ],
      markers: [
        { name: "范阳（北京·安史起兵）", lonLat: [116.4, 39.9], color: 0xd95343 },
        { name: "潼关 / 马嵬坡", lonLat: [110.3, 34.6], color: 0xe8bb66 },
        { name: "成都（玄宗幸蜀）", lonLat: [104.06, 30.67], color: 0x4daac4 }
      ]
    },

    // === 卷三：大明风华 ===
    ming_hongwu: {
      centerLonLat: [116.0, 34.0],
      zoomDist: 8.8,
      routes: [
        {
          name: "徐达、常遇春北伐直捣元大都",
          color: 0xd95343,
          lonLats: [[118.8, 32.06], [117.2, 34.26], [117.0, 36.65], [117.2, 39.1], [116.4, 39.9]]
        },
        {
          name: "鄱阳湖水战决胜陈友谅",
          color: 0xe8bb66,
          lonLats: [[118.8, 32.06], [116.6, 29.4], [116.0, 29.0]]
        }
      ],
      markers: [
        { name: "应天府（南京·明初都城）", lonLat: [118.8, 32.06], color: 0xd95343 },
        { name: "鄱阳湖（水战决胜）", lonLat: [116.3, 29.2], color: 0xe8bb66 },
        { name: "北平（收复燕云）", lonLat: [116.4, 39.9], color: 0x4daac4 }
      ]
    },
    ming_yongle: {
      centerLonLat: [113.5, 29.5],
      zoomDist: 10.6,
      routes: [
        {
          name: "朱棣迁都北京与五征漠北",
          color: 0xd95343,
          lonLats: [[118.8, 32.06], [116.4, 39.9], [114.5, 44.5], [110.2, 47.6]]
        },
        {
          name: "郑和七下西洋（南京→刘家港→泉州→南海→马六甲→印度洋）",
          color: 0x4daac4,
          lonLats: [
            [118.8, 32.06], [121.3, 31.5], [118.6, 24.9], [113.0, 18.0],
            [109.5, 12.2], [103.8, 1.3], [98.0, 6.0], [80.0, 6.5]
          ]
        }
      ],
      markers: [
        { name: "北京（1421年紫禁城迁都）", lonLat: [116.4, 39.9], color: 0xd95343 },
        { name: "龙江宝船厂（南京）", lonLat: [118.8, 32.06], color: 0x4daac4 },
        { name: "泉州 / 占城南海航路", lonLat: [118.6, 24.9], color: 0xe8bb66 }
      ]
    },
    ming_middle: {
      centerLonLat: [117.5, 34.5],
      zoomDist: 8.8,
      routes: [
        {
          name: "土木堡之变与于谦北京保卫战",
          color: 0xd95343,
          lonLats: [[113.3, 40.1], [115.6, 40.38], [116.4, 39.9]]
        },
        {
          name: "戚继光浙闽粤沿海抗倭（鸳鸯阵）",
          color: 0x4daac4,
          lonLats: [[121.4, 28.65], [120.7, 27.99], [119.3, 26.07], [118.1, 24.48], [116.7, 23.36]]
        }
      ],
      markers: [
        { name: "土木堡 / 北京德胜门", lonLat: [115.8, 40.25], color: 0xd95343 },
        { name: "台州 / 福建沿海（戚家军）", lonLat: [120.8, 28.0], color: 0x4daac4 },
        { name: "龙场（贵州·王阳明悟道）", lonLat: [106.58, 26.83], color: 0xe8bb66 }
      ]
    },
    ming_late: {
      centerLonLat: [116.5, 33.5],
      zoomDist: 9.6,
      routes: [
        {
          name: "马尼拉大帆船白银贸易（吕宋→漳州月港→江南）",
          color: 0xe8bb66,
          lonLats: [[121.0, 14.6], [119.5, 20.5], [117.8, 24.44], [120.6, 31.3]]
        },
        {
          name: "李自成入京与山海关清军入关（1644）",
          color: 0xd95343,
          lonLats: [[108.95, 34.27], [112.55, 37.87], [116.4, 39.9], [119.75, 40.0], [123.4, 41.8]]
        }
      ],
      markers: [
        { name: "漳州月港（隆庆开关）", lonLat: [117.8, 24.44], color: 0xe8bb66 },
        { name: "山海关 / 宁远城（明清决战）", lonLat: [119.75, 40.0], color: 0xd95343 },
        { name: "北京景山（1644甲申之变）", lonLat: [116.39, 39.92], color: 0x4daac4 }
      ]
    }
  };

  // 将真实经纬度配置注入全三卷所有章节
  if (window.BOOK_VOLUMES) {
    window.BOOK_VOLUMES.forEach((vol) => {
      (vol.chapters || []).forEach((ch) => {
        if (REAL_CHAPTER_MAPS[ch.id]) {
          ch.mapConfig = REAL_CHAPTER_MAPS[ch.id];
        }
      });
    });
  }

  // 同时更新中国历代朝代图谱中的点击沙盘定位点为真实经纬度 [lon, lat]
  const DYNASTY_LONLATS = {
    xia: [112.7, 34.7],
    shang: [114.35, 36.1],
    zhou: [108.95, 34.27],
    qin: [108.7, 34.33],
    han: [108.95, 34.27],
    sanguo: [112.45, 34.62],
    jin: [118.8, 32.06],
    nanchao: [118.8, 32.06],
    beichao: [112.45, 34.62],
    nanbeichao: [112.45, 34.62],
    sui: [108.95, 34.27],
    tang: [108.95, 34.27],
    wudai: [114.35, 34.8],
    song: [114.35, 34.8],
    liaojinxia: [116.4, 39.9],
    yuan: [116.4, 39.9],
    ming: [116.4, 39.9],
    qing: [116.4, 39.9]
  };
  if (window.DYNASTY_ATLAS_DATA && window.DYNASTY_ATLAS_DATA.dynasties) {
    window.DYNASTY_ATLAS_DATA.dynasties.forEach((d) => {
      if (DYNASTY_LONLATS[d.id]) {
        d.atlasLonLat = DYNASTY_LONLATS[d.id];
      }
    });
  }
})();
