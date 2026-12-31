window.EDITIONS = [
  {
    "date": "2026-12-31",
    "summary": "一堆火柴盒，居然能学会下棋 下午新增双足与四足机器人的仿真对照。",
    "items": [
      {
        "id": "menace-1231",
        "category": "AI",
        "topic": "人工智能",
        "foundDate": "2026-12-31",
        "eventDate": "2017-11-14 原片，2026-12-30 Hackaday 回顾",
        "stage": "经典实验回看",
        "title": "一堆火柴盒，居然能学会下棋",
        "fact": "MENACE用一盒盒彩珠记录井字棋局面。摸出哪种颜色就走对应的一格，赛后按输赢改变珠子数量，下次摸到某步的概率就变了。",
        "angle": "把一盒珠子倒在桌上，让观众挑一个颜色。输棋后少放回一颗，再问下一局摸到它的机会是不是变小了。",
        "limit": "有限棋盘上的策略学习。原片是复现实验，不能据此推断聊天模型会在每次对话中更新权重。",
        "evidence": "Stand-up Maths 原片与 Hackaday 回顾",
        "heat": "用实物看懂机器怎样从输赢中学习",
        "links": [
          {
            "label": "原作者实验",
            "url": "https://www.youtube.com/watch?v=R9c-_neaxeU"
          },
          {
            "label": "次日策略变化",
            "url": "https://youtu.be/KcmjOtkULi4"
          },
          {
            "label": "12月30日回顾",
            "url": "https://hackaday.com/2026/12/30/even-a-pile-of-matchboxes-can-learn/"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://www.youtube.com/watch?v=R9c-_neaxeU",
            "poster": "https://i.ytimg.com/vi/R9c-_neaxeU/hqdefault.jpg",
            "embed": "https://www.youtube-nocookie.com/embed/R9c-_neaxeU",
            "source": "https://www.youtube.com/watch?v=R9c-_neaxeU",
            "label": "火柴盒下井字棋",
            "alt": "火柴盒学习实验"
          },
          {
            "kind": "video",
            "url": "https://www.youtube.com/watch?v=KcmjOtkULi4",
            "poster": "https://i.ytimg.com/vi/KcmjOtkULi4/hqdefault.jpg",
            "embed": "https://www.youtube-nocookie.com/embed/KcmjOtkULi4",
            "source": "https://www.youtube.com/watch?v=R9c-_neaxeU",
            "label": "次日实验",
            "alt": "火柴盒学习实验"
          }
        ],
        "brief": {
          "creator": "Stand-up Maths 与 Matt Scroggs",
          "use": "用纸盒和彩珠给孩子解释反馈怎样改变选择。",
          "emotion": "没有屏幕，输过一局却能改变下一步。",
          "feature": "棋盘局面对应盒子，颜色对应落子位置。",
          "highlight": "改变珠子的比例就能改变走法。",
          "reason": "让观众先押一格，再用珠子展示输棋的代价。",
          "questions": [
            "一直输会摸空吗？",
            "换一个对手还管用吗？"
          ],
          "access": "原片公开，用一个盒子就能演示概率变化。",
          "comparison": [
            [
              "一局前",
              "按颜色抽取"
            ],
            [
              "一局后",
              "按输赢调整"
            ]
          ]
        }
      },
      {
        "id": "robot-walk-1231",
        "category": "硬科技",
        "topic": "机器人",
        "robotDemo": true,
        "foundDate": "2026-12-31",
        "eventDate": "2026-12-31 收录，原始动图首发时间未核实",
        "stage": "仿真演示",
        "title": "两条腿四条腿，竟能共用一套走法",
        "fact": "作者展示12个机器人模型共用同一份行走程序。只在前6个上调过参数，后6个直接沿用。模拟器会告诉程序各自的重量和腿部结构。",
        "angle": "开场把双足和四足画面并排，先问换成四条腿要不要重写程序，再揭晓它们读的是同一份代码。",
        "limit": "全是MuJoCo仿真，无实机供电或遥控结论。动图倍速未核。977字节仅指控制代码，不含模拟器。另两张图出自独立项目，分任务用不同程序。",
        "evidence": "Optimax14 项目说明及原始动图，另附 tantansir 的独立实验",
        "heat": "作者报告1040次仿真测试通过919次",
        "links": [
          {
            "label": "行走实验及测试结果",
            "url": "https://github.com/Optimax14/robotics-in-977-bytes"
          },
          {
            "label": "另一个实验：每个动作单独写程序",
            "url": "https://github.com/tantansir/policy-golf"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://raw.githubusercontent.com/Optimax14/robotics-in-977-bytes/main/demo.gif",
            "source": "https://github.com/Optimax14/robotics-in-977-bytes",
            "label": "12个模型共用行走程序",
            "alt": "模拟机器人步态对照"
          },
          {
            "kind": "image",
            "url": "https://raw.githubusercontent.com/tantansir/policy-golf/main/assets/wall.gif",
            "source": "https://github.com/tantansir/policy-golf",
            "label": "独立对照 · 26种任务",
            "alt": "多个仿真任务同屏"
          },
          {
            "kind": "image",
            "url": "https://raw.githubusercontent.com/tantansir/policy-golf/main/assets/pusht.gif",
            "source": "https://github.com/tantansir/policy-golf",
            "label": "独立对照 · 推动方块",
            "alt": "两种输入推动方块"
          }
        ],
        "brief": {
          "creator": "Optimax14，另附 tantansir 的对照材料",
          "use": "看懂机器人换了身体，哪些东西还能沿用。",
          "emotion": "双足和四足看上去走法不同，背后竟然用同一份程序。",
          "feature": "模拟器提供身体数据，程序计算关节和脚怎么用力。",
          "highlight": "后六个模型没有单独调整参数。",
          "reason": "先猜哪几台没参加调试，再对照实验结果。",
          "questions": [
            "被推一下还能走稳吗？",
            "拿到真机能不能复现？"
          ],
          "access": "可直接看动图，复现实验需安装模拟器和模型。",
          "comparison": [
            [
              "行走项目",
              "多种身体共用一套程序"
            ],
            [
              "独立对照",
              "不同任务分别写程序"
            ]
          ]
        }
      }
    ]
  },
  {
    "date": "2026-12-30",
    "summary": "小米公开了五段衣物收纳相关演示。从机器鸭跌倒后怎么起身，看双足机器人的平衡。",
    "items": [
      {
        "id": "xiaomi-laundry-1230",
        "category": "硬科技",
        "topic": "机器人",
        "robotDemo": true,
        "foundDate": "2026-12-30",
        "eventDate": "2026-12-30 小米官方发布",
        "stage": "实验室分段演示",
        "title": "小米机器人都能帮你收衣服了",
        "fact": "小米公开了从衣架上取下衣服放到桌上、把衣物铺到衣架上、从洗衣机取衣等独立任务的视频。",
        "angle": "第一镜直接从衣架取衣的原片开始。让观众盯住衣服脱离衣架的那一刻，再对照把衣服铺回衣架的另一条片子。",
        "limit": "各段是不同任务，不能拼成连续洗晒流程。官方20小时数据来自工厂折料箱。未逐帧核对倍速、遥控介入或供电方式。",
        "evidence": "小米机器人研究团队 Xiaomi-Robotics-2 官方演示墙",
        "heat": "五段家务原片可分开查看",
        "links": [
          {
            "label": "小米官方任务演示",
            "url": "https://robotics.xiaomi.com/xiaomi-robotics-2.html"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://robotics.xiaomi.com/robot-static-resource/media/xr2/wall/hd/Take-the-clothes-off-the-hanger-and-place-them-on-the-table-c85b5b48e1.mp4",
            "poster": "https://robotics.xiaomi.com/robot-static-resource/media/xr2/wall/Take-the-clothes-off-the-hanger-and-place-them-on-the-table-c85b5b48e1.webp",
            "source": "https://robotics.xiaomi.com/xiaomi-robotics-2.html",
            "label": "从衣架取衣放到桌上",
            "alt": "小米机器人从衣架取衣放到桌上"
          },
          {
            "kind": "video",
            "url": "https://robotics.xiaomi.com/robot-static-resource/media/xr2/wall/hd/Flatten-the-clothes-and-place-it-neatly-on-the-hanger-a78865a7da.mp4",
            "poster": "https://robotics.xiaomi.com/robot-static-resource/media/xr2/wall/Flatten-the-clothes-and-place-it-neatly-on-the-hanger-a78865a7da.webp",
            "source": "https://robotics.xiaomi.com/xiaomi-robotics-2.html",
            "label": "铺平衣物放上衣架",
            "alt": "小米机器人铺平衣物放上衣架"
          },
          {
            "kind": "video",
            "url": "https://robotics.xiaomi.com/robot-static-resource/media/xr2/wall/hd/Take-the-clothes-out-of-the-washing-machine-and-place-them-on-the-countertop-50d7f370e4.mp4",
            "poster": "https://robotics.xiaomi.com/robot-static-resource/media/xr2/wall/Take-the-clothes-out-of-the-washing-machine-and-place-them-on-the-countertop-50d7f370e4.webp",
            "source": "https://robotics.xiaomi.com/xiaomi-robotics-2.html",
            "label": "从洗衣机取衣放上台面",
            "alt": "小米机器人从洗衣机取衣放上台面"
          },
          {
            "kind": "video",
            "url": "https://robotics.xiaomi.com/robot-static-resource/media/xr2/wall/hd/Take-the-clothes-out-of-the-laundry-basket-and-put-them-into-the-washing-machi-91a05e5d69.mp4",
            "poster": "https://robotics.xiaomi.com/robot-static-resource/media/xr2/wall/Take-the-clothes-out-of-the-laundry-basket-and-put-them-into-the-washing-machi-91a05e5d69.webp",
            "source": "https://robotics.xiaomi.com/xiaomi-robotics-2.html",
            "label": "从衣篮装进洗衣机",
            "alt": "小米机器人从衣篮装进洗衣机"
          },
          {
            "kind": "video",
            "url": "https://robotics.xiaomi.com/robot-static-resource/media/xr2/wall/hd/Lift-both-ends-of-the-hanger-and-fold-it-for-storage-fb5f413ab9.mp4",
            "poster": "https://robotics.xiaomi.com/robot-static-resource/media/xr2/wall/Lift-both-ends-of-the-hanger-and-fold-it-for-storage-fb5f413ab9.webp",
            "source": "https://robotics.xiaomi.com/xiaomi-robotics-2.html",
            "label": "折起衣架收纳",
            "alt": "小米机器人折起衣架收纳"
          }
        ],
        "brief": {
          "creator": "小米机器人研究团队",
          "use": "把洗衣机和晾衣架之间的几件家务拆开看，判断哪一步已经能交给机器。",
          "emotion": "机器能拿硬盒子不稀奇，软衣服一拉就变形，怎么从衣架上取下来？",
          "feature": "双臂操作柔软衣物，任务涉及洗衣篮、滚筒和衣架。",
          "highlight": "取衣和挂衣是两个相反动作，可以对照看抓取位置。",
          "reason": "先让观众选最讨厌的家务，再放对应片段。",
          "questions": [
            "袖子缠住怎么办？",
            "换成湿床单还能拿稳吗？",
            "连续做十次能成几次？"
          ],
          "access": "官网可直接看分段演示，未确认家庭整机售价和交付时间。",
          "comparison": [
            [
              "家庭场景",
              "分段展示"
            ],
            [
              "工厂折箱",
              "官方报告连续20小时"
            ]
          ]
        }
      },
      {
        "id": "wonderduck-1230",
        "category": "硬科技",
        "topic": "机器人",
        "robotDemo": true,
        "foundDate": "2026-12-30",
        "eventDate": "2026-11-24 厂商视频，12月29日媒体报道",
        "stage": "厂商演示回看",
        "title": "这只机器鸭摔倒了，还能自己站起来",
        "fact": "Hiwonder做了一只双脚走路的机器鸭。公开动作图里有跌倒恢复、踢球和夹取物品，另有训练模拟画面。",
        "angle": "先放跌倒恢复的那一格，问观众它靠哪里撑起来，再切到踢球。两段动作分开标注。",
        "limit": "电池供电，支持手柄控制。未逐帧核实遥控、倍速和触发方式，不能推断连续自主完成，也没有不同地面的成功率。",
        "evidence": "Hiwonder 发布片及 CNX Software 图文",
        "heat": "旧片回看，新增动作对照和价格资料",
        "links": [
          {
            "label": "厂商原片",
            "url": "https://www.youtube.com/watch?v=tiY8MkiwefY"
          },
          {
            "label": "产品页",
            "url": "https://www.hiwonder.com/products/wonderduck"
          },
          {
            "label": "动作与套装报道",
            "url": "https://www.cnx-software.com/2026/12/29/hiwonder-wonderduck-a-rockchip-rk3566-powered-duck-like-bipedal-robot-designed-for-reinforcement-learning/"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://www.youtube.com/watch?v=tiY8MkiwefY",
            "poster": "https://i.ytimg.com/vi/tiY8MkiwefY/hqdefault.jpg",
            "embed": "https://www.youtube-nocookie.com/embed/tiY8MkiwefY",
            "source": "https://www.youtube.com/watch?v=tiY8MkiwefY",
            "label": "厂商发布片",
            "alt": "Hiwonder双足机器鸭"
          },
          {
            "kind": "image",
            "url": "https://www.cnx-software.com/wp-content/uploads/2026/12/WonderDuck-demonstrating-walking-sitting-and-standing-self-balancing-fall-recovery-ball-kicking-and-object-grasping.webp",
            "source": "https://www.cnx-software.com/2026/12/29/hiwonder-wonderduck-a-rockchip-rk3566-powered-duck-like-bipedal-robot-designed-for-reinforcement-learning/",
            "label": "起身与踢球",
            "alt": "机器鸭动作对照"
          },
          {
            "kind": "image",
            "url": "https://www.cnx-software.com/wp-content/uploads/2026/12/Hiwonder-WonderDuck-bipedal-robot-in-white-yellow-black-and-blue-720x480.jpg",
            "source": "https://www.cnx-software.com/2026/12/29/hiwonder-wonderduck-a-rockchip-rk3566-powered-duck-like-bipedal-robot-designed-for-reinforcement-learning/",
            "label": "四种外观",
            "alt": "四色机身"
          },
          {
            "kind": "image",
            "url": "https://www.cnx-software.com/wp-content/uploads/2026/12/Hiwonder-WonderDuck-RK3566-controller-AT32-co-processor-coreless-servos-aluminum-alloy-frame-and-articulated-head-assembl-720x392.jpg",
            "source": "https://www.cnx-software.com/2026/12/29/hiwonder-wonderduck-a-rockchip-rk3566-powered-duck-like-bipedal-robot-designed-for-reinforcement-learning/",
            "label": "关节结构",
            "alt": "机身内部组件"
          },
          {
            "kind": "image",
            "url": "https://www.cnx-software.com/wp-content/uploads/2026/12/WonderDuck-simulation-in-the-WonderRL-desktop-application-720x450.webp",
            "source": "https://www.cnx-software.com/2026/12/29/hiwonder-wonderduck-a-rockchip-rk3566-powered-duck-like-bipedal-robot-designed-for-reinforcement-learning/",
            "label": "训练仿真",
            "alt": "模拟训练界面"
          }
        ],
        "brief": {
          "creator": "Hiwonder",
          "use": "给想入门双足机器人的人看清套件能练哪些动作。",
          "emotion": "看起来像个摆件，摔了还能重新站稳。",
          "feature": "双脚支撑，头部也能活动。",
          "highlight": "起身时要重新找回平衡，踢球又要把重心移到单脚。",
          "reason": "让观众先猜它怎样站起来，再揭晓动作。",
          "questions": [
            "趴倒和仰倒都能起来吗？",
            "换成地毯会怎样？"
          ],
          "access": "CNX 12月29日报道标价599.99美元，未核国内到手价。",
          "comparison": [
            [
              "实机",
              "演示动作"
            ],
            [
              "模拟器",
              "训练环境"
            ]
          ]
        }
      }
    ]
  },
  {
    "date": "2026-12-29",
    "summary": "灵巧手转笔和半空变形的航模，分别看看数字和画面能证明什么。 下午补充扫地机户型模拟。",
    "items": [
      {
        "id": "dex5s-spin-1229",
        "category": "硬科技",
        "topic": "机器人",
        "robotDemo": true,
        "foundDate": "2026-12-29",
        "eventDate": "2026-12-28 官方首发视频",
        "stage": "实机演示",
        "title": "机器人都能转笔了，成功率有多高？",
        "fact": "宇树公开了灵巧手转笔的实物侧拍和仿真对照。官方报告的93.4%是常规仿真成功率，加入扰动后为86.3%。",
        "angle": "先看实物侧拍，盯住笔尖绕过手指的瞬间，再并排放仿真画面，猜哪边做过成功率统计。",
        "limit": "没有实机成功率。实机使用深度相机跟踪，另一个视觉遥操作项目不能当成转笔控制方式。两段素材均未核实倍速和供电。",
        "evidence": "宇树科技 原片及官方代码库",
        "heat": "实物与仿真可直接对照",
        "links": [
          {
            "label": "宇树科技 原片",
            "url": "https://www.youtube.com/watch?v=JhUED_pOjqc"
          },
          {
            "label": "宇树转笔项目",
            "url": "https://github.com/unitreerobotics/unitree_dex5s_pen_spin"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://www.youtube.com/watch?v=JhUED_pOjqc",
            "poster": "https://i.ytimg.com/vi/JhUED_pOjqc/hqdefault.jpg",
            "embed": "https://www.youtube-nocookie.com/embed/JhUED_pOjqc",
            "source": "https://www.youtube.com/watch?v=JhUED_pOjqc",
            "label": "作者视频",
            "alt": "宇树科技 演示"
          },
          {
            "kind": "image",
            "url": "https://raw.githubusercontent.com/unitreerobotics/unitree_dex5s_pen_spin/main/docs/side.webp",
            "source": "https://github.com/unitreerobotics/unitree_dex5s_pen_spin",
            "label": "实机侧拍",
            "alt": "灵巧手转笔"
          },
          {
            "kind": "image",
            "url": "https://raw.githubusercontent.com/unitreerobotics/unitree_dex5s_pen_spin/main/docs/sim.webp",
            "source": "https://github.com/unitreerobotics/unitree_dex5s_pen_spin",
            "label": "仿真",
            "alt": "灵巧手转笔"
          }
        ],
        "brief": {
          "creator": "宇树科技",
          "use": "看到机器人成功率，先学会找测试环境。",
          "emotion": "人上课走神的小动作，机械手也学会了。",
          "feature": "五指配合，让笔在指间转动。",
          "highlight": "画面是真机，数字却来自模拟环境。",
          "reason": "先看实物侧拍，盯住笔尖绕过手指的瞬间，再并排放仿真画面，猜哪边做过成功率统计。",
          "questions": [
            "换一支笔还能转吗？",
            "真机连续十次能成几次？"
          ],
          "access": "代码开放，复现实物需要灵巧手与相机。",
          "comparison": [
            [
              "仿真",
              "常规93.4%"
            ],
            [
              "实物",
              "无成功率统计"
            ]
          ]
        }
      },
      {
        "id": "morph-vtol-1229",
        "category": "硬科技",
        "topic": "机器人",
        "robotDemo": true,
        "foundDate": "2026-12-29",
        "eventDate": "2026-12-22 原片，12月28日报道",
        "stage": "实机演示",
        "title": "飞到半空，四个桨排成一条线",
        "fact": "航模作者让四旋翼垂直起飞后转动机翼，从悬停切到向前飞。",
        "angle": "先定格四个桨排成一直线，再倒回悬停时，看两片翼怎么转动。",
        "limit": "Hackaday只记录一次成功的悬停转前飞。未证实能稳定切回悬停，原片含赞助。",
        "evidence": "ieatgrass R/C 原片及Hackaday 报道",
        "heat": "一周内旧片回看",
        "links": [
          {
            "label": "ieatgrass R/C 原片",
            "url": "https://www.youtube.com/watch?v=2xvBWgccIR8"
          },
          {
            "label": "试飞报道",
            "url": "https://hackaday.com/2026/12/28/building-a-shape-shifting-vtol-quadcopter/"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://www.youtube.com/watch?v=2xvBWgccIR8",
            "poster": "https://i.ytimg.com/vi/2xvBWgccIR8/hqdefault.jpg",
            "embed": "https://www.youtube-nocookie.com/embed/2xvBWgccIR8",
            "source": "https://www.youtube.com/watch?v=2xvBWgccIR8",
            "label": "作者视频",
            "alt": "ieatgrass R/C 演示"
          },
          {
            "kind": "image",
            "url": "https://hackaday.com/wp-content/uploads/2026/12/shape-changing_quadcopter_ieatgrass_rc_youtube.jpg?w=800",
            "source": "https://hackaday.com/2026/12/28/building-a-shape-shifting-vtol-quadcopter/",
            "label": "机翼结构",
            "alt": "变形航模"
          },
          {
            "kind": "image",
            "url": "https://hackaday.com/wp-content/uploads/2026/12/shape-changing_quadcopter_flight_ieatgrass_rc_youtube.jpg?w=400",
            "source": "https://hackaday.com/2026/12/28/building-a-shape-shifting-vtol-quadcopter/",
            "label": "试飞",
            "alt": "变形航模"
          }
        ],
        "brief": {
          "creator": "ieatgrass R/C",
          "use": "想在狭小场地起飞，又想像固定翼那样巡航。",
          "emotion": "起飞时是四旋翼，飞起来却换了外形。",
          "feature": "左右翼分别绕中心轴旋转。",
          "highlight": "改变布局的同时还要维持平衡。",
          "reason": "先定格四个桨排成一直线，再倒回悬停时，看两片翼怎么转动。",
          "questions": [
            "能飞回来吗？",
            "失败时卡在哪一步？"
          ],
          "access": "个人样机，成本未披露。",
          "comparison": [
            [
              "起飞",
              "悬停"
            ],
            [
              "变形后",
              "向前飞"
            ]
          ]
        }
      },
      {
        "id": "will-it-vacuum-1229",
        "category": "硬科技",
        "topic": "机器人",
        "robotDemo": true,
        "foundDate": "2026-12-29",
        "eventDate": "2026-12-29 收录，首发日未核实",
        "stage": "网页仿真，无实机测试",
        "title": "书架挪12厘米，模拟多扫3.2平米",
        "fact": "作者的示例户型里，书架旁只剩28厘米，模拟扫地机需要38厘米。把书架挪开12厘米后，多了3.2平方米可达区域。",
        "angle": "开场用卷尺量书架旁的缝，切到作者的前后对照图。问观众，挪动一件家具，能不能让扫地机进到整片死角？",
        "limit": "这是示例户型的几何模拟。作者明确说这套控制程序没有上过真机，动图加速播放。具体机型、门槛、地毯都会影响结果。",
        "evidence": "Ilniczak 项目说明、示例图和网页版",
        "heat": "可用自家尺寸复现的模拟案例",
        "links": [
          {
            "label": "直接画户型",
            "url": "https://ilniczak.github.io/will-it-vacuum/draw.html"
          },
          {
            "label": "看模拟",
            "url": "https://ilniczak.github.io/will-it-vacuum/"
          },
          {
            "label": "项目说明",
            "url": "https://github.com/Ilniczak/will-it-vacuum"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://raw.githubusercontent.com/Ilniczak/will-it-vacuum/main/docs/media/advice.png",
            "source": "https://github.com/Ilniczak/will-it-vacuum",
            "label": "书架挪动前后",
            "alt": "书架旁的通道变宽"
          },
          {
            "kind": "image",
            "url": "https://raw.githubusercontent.com/Ilniczak/will-it-vacuum/main/docs/media/film.webp",
            "source": "https://github.com/Ilniczak/will-it-vacuum",
            "label": "加速模拟",
            "alt": "小车模拟建图和回充"
          },
          {
            "kind": "image",
            "url": "https://raw.githubusercontent.com/Ilniczak/will-it-vacuum/main/docs/media/editor.png",
            "source": "https://github.com/Ilniczak/will-it-vacuum",
            "label": "户型编辑",
            "alt": "家具间距提示"
          },
          {
            "kind": "image",
            "url": "https://raw.githubusercontent.com/Ilniczak/will-it-vacuum/main/docs/media/why.png",
            "source": "https://github.com/Ilniczak/will-it-vacuum",
            "label": "漏扫原因",
            "alt": "按颜色区分未覆盖区域"
          }
        ],
        "brief": {
          "creator": "Ilniczak",
          "use": "买扫地机前先量家里最窄的通道。",
          "emotion": "看着整片房间扫不到，问题可能只在门口几厘米。",
          "feature": "在浏览器里画房间、门和家具，模拟小车建图。",
          "highlight": "工具还会建议移动哪件家具、挪多远。",
          "reason": "用一张对照图就能看出小改动怎样影响一大片地面。",
          "questions": [
            "椅子拉开后还能通过吗？",
            "实机和模拟差多少？"
          ],
          "access": "作者提供免安装网页。分享链接会包含户型，建议用虚构布局演示。",
          "comparison": [
            [
              "原通道",
              "28厘米"
            ],
            [
              "移动书架后",
              "40厘米"
            ]
          ]
        }
      }
    ]
  },
  {
    "date": "2026-12-28",
    "summary": "一台父亲为孩子造的探洞车，回程遇到意外。",
    "items": [
      {
        "id": "jenot-tunnel-1228",
        "category": "硬科技",
        "topic": "机器人",
        "robotDemo": true,
        "foundDate": "2026-12-28",
        "eventDate": "2026-12-17 作者发布（美西时间），12月27日媒体报道",
        "stage": "个人实机回看",
        "title": "探完百年隧道，小车栽在一根树枝上",
        "fact": "父亲答应儿子看看旧隧道里有什么。他做了台履带车，拖着40米网线开到尽头，拍到顶上有钢梁的房间。回程离出口只剩3米，树枝卡住了车。",
        "angle": "从4:01卡住开场，倒回2:11看小车入洞，再切4:56俯视重建。让观众猜，最后怎么把车拿回来？",
        "limit": "依据作者说明与章节，未逐帧观看。手柄遥控、电池供电，网线用于通信，线长不等于行程。倍速未核实。洞体局部坍塌，请勿进入。",
        "evidence": "Yaszczur’s Den 原片章节与 Hackaday 报道",
        "heat": "旧作回看，12月27日获硬件媒体报道",
        "links": [
          {
            "label": "父子约定与小车原片",
            "url": "https://www.youtube.com/watch?v=5FAF1ir7-8M"
          },
          {
            "label": "卡住的瞬间 · 4:01",
            "url": "https://www.youtube.com/watch?v=5FAF1ir7-8M&t=241s"
          },
          {
            "label": "俯视重建 · 4:56",
            "url": "https://www.youtube.com/watch?v=5FAF1ir7-8M&t=296s"
          },
          {
            "label": "Hackaday 报道",
            "url": "https://hackaday.com/2026/12/27/building-a-rover-to-explore-a-collapsed-tunnel/"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://www.youtube.com/watch?v=5FAF1ir7-8M",
            "poster": "https://i.ytimg.com/vi/5FAF1ir7-8M/hqdefault.jpg",
            "embed": "https://www.youtube-nocookie.com/embed/5FAF1ir7-8M",
            "source": "https://www.youtube.com/watch?v=5FAF1ir7-8M",
            "label": "Jenot 探洞原片",
            "alt": "履带小车进入部分坍塌的隧道"
          }
        ],
        "brief": {
          "creator": "Yaszczur’s Den",
          "use": "人留在洞外，通过车载镜头看清深处。",
          "emotion": "父亲兑现几年前的承诺，返程却差最后三米。",
          "feature": "改装打印履带底盘，手柄操控，画面延迟约半秒。",
          "highlight": "车能穿过碎石，履带却卷进了树枝。",
          "reason": "先让孩子的问题牵着观众进洞，再用回收难题留住人。",
          "questions": [
            "树枝卡在哪里？",
            "改无线后怎么把车拖回来？",
            "重建画面漏掉了哪些盲区？"
          ],
          "access": "个人原型，作者未公布整机总价。",
          "comparison": [
            [
              "实拍",
              "有线遥控"
            ],
            [
              "下版计划",
              "无线通信、改履带"
            ]
          ]
        }
      }
    ]
  },
  {
    "date": "2026-12-27",
    "summary": "今天最值得看的两条，一条是机器人连续做完一整套厨房家务，一条是把语音模型压进二维码。另有一个不联网也能把笔记变成闪卡的开源工具。",
    "items": [
      {
        "id": "figure-helix02-dishwasher-1227",
        "category": "硬科技",
        "topic": "机器人",
        "robotDemo": true,
        "foundDate": "2026-12-27",
        "eventDate": "2026-01-27 发布，2026-12-27 回查",
        "stage": "厂商实机演示",
        "title": "机器人把整台洗碗机做完了",
        "fact": "Figure 官方视频展示一台人形机器人连续约 4 分钟完成一整套厨房流程。它走到洗碗机前卸下餐具，穿过房间把餐具放进柜子，再返回装回餐具并启动洗碗机。官方称视频全程自主、没有遥控。",
        "angle": "第一镜放机器人打开洗碗机门。前 10 秒让观众看清它拿着餐具走过房间，再切到它用髋部关抽屉、用脚抬洗碗机门的动作。最后把四分钟连续片段的时间线压在画面下方，别剪成多个“看起来像完成”的短镜头。",
        "limit": "这是 Figure 的官方演示页面，页面日期为 2026 年 1 月 27 日。没有家庭售价、交付时间或第三方连续测试，也不能据此判断它能处理易碎餐具、油污和不同厨房布局。",
        "evidence": "Figure Helix 02 官方演示页及公开原片",
        "heat": "一段连续 4 分钟的厨房自主演示",
        "links": [
          {
            "label": "Figure · Helix 02 官方说明",
            "url": "https://www.figure.ai/news/helix-02"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://videos.ctfassets.net/qx5k8y1u9drj/1cKhxhvotDvkyJx2rfq2IN/94f100629ab7a0bdb37d5b248f8f5760/Kitchen_Tidy_MP4_Compressed.mp4",
            "source": "https://www.figure.ai/news/helix-02",
            "label": "厨房连续任务 · 约4分钟",
            "alt": "人形机器人在完整厨房里走动、取放餐具并操作洗碗机"
          },
          {
            "kind": "video",
            "url": "https://videos.ctfassets.net/qx5k8y1u9drj/7qSj4fZrRA81NXTPthJWMl/64cfead818c3f106ef28f115693ec839/Dexterity_4UP_Jan_26.mp4",
            "source": "https://www.figure.ai/news/helix-02",
            "label": "四格手部动作对照",
            "alt": "四个画面并列展示机器人手部和身体协调动作"
          },
          {
            "kind": "video",
            "url": "https://videos.ctfassets.net/qx5k8y1u9drj/2b36iK1TCgsGHXcvfpWae2/d7ce9140db0aa32c83f671dc1c37dd90/SBS_Door_Kick_v2.mp4",
            "source": "https://www.figure.ai/news/helix-02",
            "label": "用脚抬门的动作细节",
            "alt": "机器人用脚抬起洗碗机门，同时保持身体平衡"
          },
          {
            "kind": "video",
            "url": "https://videos.ctfassets.net/qx5k8y1u9drj/21mBdGqjGKhKNDFaj8Km9o/511c689af0765c49efea64a6f1c3b64d/W-WOUT_HAND_SENSING_Bottle_2.mp4",
            "source": "https://www.figure.ai/news/helix-02",
            "label": "不看手也能处理物体",
            "alt": "机器人在缺少手部视觉反馈的演示中抓取瓶子"
          }
        ],
        "brief": {
          "creator": "Figure AI",
          "use": "先判断机器人是否能把走路、拿东西和家务连成一段完整流程",
          "emotion": "它不是站在桌前夹一个物件，而是端着碗穿过整间厨房",
          "feature": "一套全身控制系统同时处理视觉、行走、双手和身体平衡。",
          "highlight": "机器人手里拿着东西时还要走路，遇到抽屉和洗碗机门时会用髋部和脚辅助操作。",
          "reason": "观众不用懂模型，只要看它能不能把一件家务从头做到尾。最容易引发争论的是，四分钟连续演示到底离真实家庭还有多远。",
          "questions": [
            "易碎碗和油腻餐具会不会处理失败？",
            "厨房布局变了，是否还要重新训练？",
            "官方说自主，是否所有尝试都成功？"
          ],
          "access": "官方公开视频，未公布家用产品售价和交付计划。",
          "comparison": [
            [
              "官方演示",
              "连续约4分钟，官方标注为全程自主、没有遥控。"
            ],
            [
              "普通家庭",
              "餐具大小、油污、地面和柜体高度每天都不同，尚无第三方家庭测试。"
            ]
          ]
        }
      },
      {
        "id": "sanotts-qr-1227",
        "category": "创意演示",
        "topic": "AI语音",
        "robotDemo": false,
        "foundDate": "2026-12-27",
        "eventDate": "2026-12-20 项目说明更新",
        "stage": "公开演示",
        "title": "一个二维码，装下整套语音",
        "fact": "Ampixa 的 sanoTTS 项目把一个 8,979 参数的英文语音模型和 80 个合成阶段值压进单个二维码，文件大小为 2,795 字节。完整英文演示另外把发音规则放进第二个二维码，总大小 5.46KB，可在网页或小型芯片上运行。项目还列有中文语音版本，但当前单码演示不能直接证明中文也能用这一套。",
        "angle": "第一镜先把二维码放满屏，扫码后输入一句话，让浏览器直接开口。随后把 2,795 字节和常见语音模型的体积并排放，最后明确“单个二维码是英文模型，完整英文演示是两个码”。",
        "limit": "这是作者项目说明和公开演示，不是手机系统功能。语音质量、中文版本和实际硬件兼容性要按具体模型分别测试，项目把这项工作称为实验，不代表所有语言都能用同样大小运行。",
        "evidence": "sanoTTS 项目 README、二维码海报和作者演示页",
        "heat": "二维码可直接展开，画面反差清楚",
        "links": [
          {
            "label": "sanoTTS · 项目说明",
            "url": "https://github.com/Ampixa/sanoTTS"
          },
          {
            "label": "作者演示 · 扫码运行",
            "url": "https://ampixa.com/Q"
          },
          {
            "label": "二维码海报原图",
            "url": "https://raw.githubusercontent.com/Ampixa/sanoTTS/master/qr/sanotts_9k_qr_poster.png"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://raw.githubusercontent.com/Ampixa/sanoTTS/master/qr/sanotts_9k_qr_poster.png",
            "source": "https://github.com/Ampixa/sanoTTS",
            "label": "sanoTTS · 二维码海报",
            "alt": "展示小型语音模型二维码和参数说明的项目海报"
          }
        ],
        "brief": {
          "creator": "Ampixa Labs · sanoTTS",
          "use": "在没有云端服务的场景里做一个可离线运行的语音小实验",
          "emotion": "一整套语音模型小到能变成一张二维码",
          "feature": "模型参数可以在浏览器、Python 和约 3 美元的 ESP32-S3 上运行。",
          "highlight": "单个二维码装下 2,795 字节的英文语音权重，完整英文演示还要再加一个发音规则二维码。",
          "reason": "扫码、输入、开口，十秒内观众就能看到结果，不必先解释神经网络。",
          "questions": [
            "扫码页面是否依赖网络加载运行器？",
            "中文语音模型的体积和效果是多少？",
            "放进芯片后声音是否仍然清楚？"
          ],
          "access": "公开网页可试。项目说明列出不同语言和开源许可，具体语音模型需看对应文件。",
          "comparison": [
            [
              "单个二维码",
              "2,795 字节，装 8,979 个语音权重和 80 个合成阶段值。"
            ],
            [
              "完整英文演示",
              "两个二维码合计 5.46KB，另一个码存发音规则。"
            ]
          ]
        }
      },
      {
        "id": "ai-study-companion-offline-1227",
        "category": "工作实测",
        "topic": "学习工具",
        "robotDemo": false,
        "foundDate": "2026-12-27",
        "eventDate": "2026-12-26 雷达收录，仓库首发日未核实",
        "stage": "开源项目",
        "title": "没网，也能把笔记变成错题本",
        "fact": "AI Study Companion 是一个 Python 3.11+ 项目。它不用账号、网络、API key 或第三方依赖，就能把笔记变成摘要、关键词、闪卡、选择题和学习计划；连接 OpenAI 兼容服务属于用户主动配置的可选项。",
        "angle": "把一段自己的课程笔记保存成文本，先断网，再运行 demo。画面依次出现摘要、关键词、闪卡和选择题，最后把“可选 AI 接口”单独框出来，防止观众误以为项目必须联网。",
        "limit": "这是开源项目的 README 和代码入口，未在本轮环境中替用户完整运行。抽取式摘要和固定题目生成不等于理解了知识，题目质量需要用自己的笔记逐题检查。",
        "evidence": "项目 README 和公开命令行入口",
        "heat": "不注册、不联网的学习工具",
        "links": [
          {
            "label": "GitHub · AI Study Companion",
            "url": "https://github.com/ebrahim-ch1334/ai-study-companion"
          }
        ],
        "brief": {
          "creator": "ebrahim-ch1334 · 开源项目",
          "use": "把自己的课堂笔记先变成一轮可检查的复习材料",
          "emotion": "没有账号和网，电脑也能先给你出一套题",
          "feature": "标准 Python 库处理笔记，生成摘要、关键词、定义卡、完形卡、选择题和按主题安排的学习计划。",
          "highlight": "联网 AI 只是可选适配器，默认路径不需要账号、网络或 API key。",
          "reason": "它解决的是“资料在手里，但不知道怎么开始复习”这一步，适合把演示放在断网环境里。",
          "questions": [
            "中文长笔记的分句和关键词是否准确？",
            "生成的答案有没有把原文改错？",
            "可选接口打开后，密钥会不会写进项目文件？"
          ],
          "access": "需要 Python 3.11+，项目提供命令行和 HTTP API，未提供面向普通用户的一键安装包。",
          "comparison": [
            [
              "默认模式",
              "本地标准库处理，不要账号、网络和 API key。"
            ],
            [
              "可选模式",
              "用户自己配置 OpenAI 兼容服务来润色摘要。"
            ]
          ]
        }
      }
    ]
  },
  {
    "date": "2026-12-26",
    "summary": "只让它摘一颗挂饰，整棵树都倒了。另有一克重的机器人翻身原片，和一份能练习查月费的虚构账单。",
    "items": [
      {
        "id": "franka-tree-1226",
        "category": "硬科技",
        "topic": "机器人操作",
        "robotDemo": true,
        "foundDate": "2026-12-26",
        "eventDate": "团队计分表最后一轮为 2026-12-22，Robohub 12 月 23 日刊出花絮，IEEE Spectrum 12 月 25 日收录",
        "stage": "实验室实机 · 模型操控与人工遥控对照",
        "title": "让机器人摘颗挂饰，它把树拽倒了",
        "fact": "任务是把树上的一颗挂饰放进盒子。夹爪捏住了挂钩，往后一拉，桌上的小树也跟着倒了。换一轮，夹爪把挂饰送进盒里，树还站着。",
        "angle": "“你只让它摘一颗，没让它连树一起收啊。”第一段从第 5 秒放起，下半屏盯夹爪，上半屏看树。接着切到第二段末尾，定格盒里的挂饰和站着的树。",
        "limit": "失败集锦是剪辑，片尾的 17 次里倒了 13 次只按作者花絮口径引用。公开计分表另列 9 次模型操作与 1 次人工遥控，没有逐次标注倒树。两组不能合算。场地、摆位和道具有变化，未说明各片倍速或供电。",
        "evidence": "Positronic Robotics 的 PhAIL 逐次录像、计分表及 Robohub 收录的团队花絮",
        "heat": "同一项摘挂饰任务有成功、失败和人工遥控录像",
        "links": [
          {
            "label": "实验室成绩表 · 点选任务和录像",
            "url": "https://phail.ai/holidays"
          },
          {
            "label": "Robohub 花絮及统计说明",
            "url": "https://robohub.org/happy-holidays-robot-videos/"
          },
          {
            "label": "35 秒倒树合集",
            "url": "https://robohub.org/wp-content/uploads/2026/12/robot_holiday_bloopers.mp4"
          },
          {
            "label": "IEEE Spectrum 假日机器人专题",
            "url": "https://spectrum.ieee.org/video-friday-christmas-robot-2026"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://phail.ai/api/episode/20372/video?v=c9280cf145f82984",
            "source": "https://phail.ai/episode/f97a21c03e",
            "label": "先看这轮 · 第 5 秒起，树跟着夹爪倒了",
            "alt": "Runway Praxis-1 控制的机械臂拉住挂饰，分屏里能看到小树倒下"
          },
          {
            "kind": "video",
            "url": "https://phail.ai/api/episode/20369/video?v=8b8ea067afed936e",
            "source": "https://phail.ai/episode/f14d6c4679",
            "label": "成功对照 · 28 秒，树留在原地",
            "alt": "NVIDIA Cosmos3 Nano 这一轮把挂饰成功放进盒中"
          },
          {
            "kind": "video",
            "url": "https://phail.ai/api/episode/20306/video?v=8010e28e9d449276",
            "source": "https://phail.ai/episode/3aa13b992c",
            "label": "人来操作同一项任务 · 遥控",
            "alt": "人工遥控夹爪摘下挂饰，转向红边盒子"
          },
          {
            "kind": "video",
            "url": "https://phail.ai/api/episode/20305/video?v=4e0e10a6a53a608b",
            "source": "https://phail.ai/episode/1d04bd3f31",
            "label": "换一组摆位 · 43 秒成功放进盒子",
            "alt": "另一轮模型操控，挂饰最终落进红边盒子"
          },
          {
            "kind": "video",
            "url": "https://robohub.org/wp-content/uploads/2026/12/robot_holiday_bloopers.mp4",
            "source": "https://robohub.org/happy-holidays-robot-videos/",
            "label": "团队失败集锦 · 剪辑，片尾有统计",
            "alt": "Positronic Robotics 汇编的倒树片段和片尾计数"
          }
        ],
        "brief": {
          "creator": "Positronic Robotics · PhAIL 假日挑战",
          "use": "学会对照整轮录像看机器人演示",
          "emotion": "小挂饰没摘掉，树先倒了",
          "feature": "同一台 Franka 机械臂做九项节日家务。视频同时给出桌面全景和夹爪视角，能看清它抓了哪里。",
          "highlight": "单看近景，钩子已经抓住。抬眼看全景，树底座也动了。公开表中这项任务有 2 次模型操作记为成功，另有 1 次人工遥控成功。",
          "reason": "收圣诞树最怕一拽带倒一串。把两次结局并排放，观众自己就能找出哪一步出了问题。",
          "questions": [
            "两次抓到的是挂钩、系带，还是树枝？",
            "把树底座固定住，同样的动作能成功吗？",
            "模型有没有在树刚倾斜时松开夹爪？"
          ],
          "access": "活动页可逐轮回放，团队写明将在 2027 年 1 月 7 日后关闭。若失效，可从 Robohub 打开花絮。",
          "comparison": [
            [
              "活动计分表",
              "摘挂饰共 10 条。模型成功 2 次、失败 7 次，另有人工遥控成功 1 次。"
            ],
            [
              "花絮片尾",
              "团队另报 17 次尝试中倒树 13 次，取样与计分表未逐条对应。"
            ]
          ]
        }
      },
      {
        "id": "directhop-roll-1226",
        "category": "硬科技",
        "topic": "仿生机器人",
        "robotDemo": true,
        "foundDate": "2026-12-26",
        "eventDate": "华盛顿大学 2026-09-23 公布，12 月 25 日中文索引再提及，旧片回看",
        "stage": "实验室有线样机 · 跨台阶原速，翻身为慢放",
        "title": "一克重的机器人，摔倒了还能翻身",
        "fact": "不到手掌大的 DirectHop 能从桌面跳上一阶台阶。落地时要是摔歪了，里面的小电机往回一缩，外面的细丝笼子就帮它滚回脚底朝下的位置。",
        "angle": "“小成这样，摔了谁扶它？”先放第一段原速跃上台阶，马上切到第二段侧翻慢镜头，标明画面只有原速的 5%。分别拍摄的两段分开标。",
        "limit": "华盛顿大学的实验室样机用电线供电，研究人员控制测试。还不能自行定向或导航。翻身片和小跳片均为原速的 5%，跨台阶片标注原速。单次越障不能说明可以连续上楼。",
        "evidence": "华盛顿大学团队原始视频、图片和研究说明",
        "heat": "旧片回看 · 一段原速，两段慢放",
        "links": [
          {
            "label": "学校原文、论文入口及实验条件",
            "url": "https://www.washington.edu/news/2026/09/23/directhop-hopping-robot/"
          },
          {
            "label": "原速跳台阶",
            "url": "https://cdn.uw.edu/wp-content/uploads/sites/6/2026/09/18104103/stair.mp4"
          },
          {
            "label": "侧翻后重新站稳 · 慢放",
            "url": "https://cdn.uw.edu/wp-content/uploads/sites/6/2026/09/18104033/upright.mp4"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://cdn.uw.edu/wp-content/uploads/sites/6/2026/09/18104103/stair.mp4",
            "source": "https://www.washington.edu/news/2026/09/23/directhop-hopping-robot/",
            "label": "原速 · 一下跳上台阶",
            "alt": "小机器人从台阶右下方跃起落在高处",
            "poster": "https://cdn.uw.edu/wp-content/uploads/sites/6/2026/09/16151422/DirectHop1-scaled.jpg"
          },
          {
            "kind": "video",
            "url": "https://cdn.uw.edu/wp-content/uploads/sites/6/2026/09/18104033/upright.mp4",
            "source": "https://www.washington.edu/news/2026/09/23/directhop-hopping-robot/",
            "label": "翻身 · 原速的 5%",
            "alt": "侧倒的机身在外笼支撑下翻正"
          },
          {
            "kind": "video",
            "url": "https://cdn.uw.edu/wp-content/uploads/sites/6/2026/09/18105254/slowhop2.mp4",
            "source": "https://www.washington.edu/news/2026/09/23/directhop-hopping-robot/",
            "label": "小跳 · 原速的 5%",
            "alt": "近看三条折叠腿伸开时电机的位置"
          },
          {
            "kind": "image",
            "url": "https://cdn.uw.edu/wp-content/uploads/sites/6/2026/09/16151422/DirectHop1-scaled.jpg",
            "source": "https://www.washington.edu/news/2026/09/23/directhop-hopping-robot/",
            "label": "结构近照 · 看外面的弧线",
            "alt": "黑色背景上的金色机身和外侧细丝支架"
          },
          {
            "kind": "image",
            "url": "https://cdn.uw.edu/wp-content/uploads/sites/6/2026/09/16152234/DirectHop2-scaled.jpg",
            "source": "https://www.washington.edu/news/2026/09/23/directhop-hopping-robot/",
            "label": "实验全景 · 对照人手看大小",
            "alt": "研究者在桌旁控制机器人测试"
          }
        ],
        "brief": {
          "creator": "华盛顿大学 Hanquan Wang、Sawyer Fuller 团队，视频 Andre Quiles，照片 Mark Stone",
          "use": "看清摔倒后重新起跳的条件",
          "emotion": "才一克重，翻个身又能站稳",
          "feature": "小电机卷起细线，沿中间的支架向上蹿，带动折叠腿伸开。改变电机的动作就能改变跳跃高度。",
          "highlight": "外面的笼子像龟壳。电机回落时，重心跟着改变，侧躺的机器就翻了回来。团队报告约九成翻身成功，统计的是翻身。",
          "reason": "小虫跳得高不稀奇。看它落地摔翻了，才明白身上那圈细丝有什么用。",
          "questions": [
            "背上电池后还能跳这么高吗？",
            "落在地毯、砂石缝里，还能滚回来吗？",
            "要怎么让它决定下一跳朝哪里？"
          ],
          "access": "研究样机，校方公开三段视频和论文入口。暂未查到消费版售价或发售安排。",
          "comparison": [
            [
              "跳上去",
              "原片标 100% 速度，约一秒已越过台阶。"
            ],
            [
              "翻回来",
              "画面标 5% 速度，适合看电机收回时外笼如何滚动。"
            ]
          ]
        }
      },
      {
        "id": "leaksweep-monthly-1226",
        "category": "工作实测",
        "foundDate": "2026-12-26",
        "eventDate": "北京时间 2026-12-26 06:11 提交到 Show HN，产品首发日未核实",
        "title": "每月扣4美元，怎么变成了17美元？",
        "fact": "LeakSweep 的虚构账单里，同一个商户在 1 月 22 日扣 4 美元，从 2 月到 6 月，每月 22 日都扣 17 美元。只搜相同金额，恰好会漏掉涨价前那一笔。",
        "angle": "先放大示例账单的两行，遮住金额。“同一家，每月都是22号扣钱，你猜涨了多少？”揭开 4 和 17，再把另外两笔完全相同的扣款摆出来，请观众找订单号核对。",
        "limit": "只逐行核对了网站提供的虚构 CSV。金额改变的原因要查订单或合同，不能推断真实平台调价。网站自称在浏览器内处理，隐私未独立审计，演示只用样例。",
        "evidence": "LeakSweep 官网、公开样本文件和 Apple 官方购买记录说明",
        "heat": "一份公开样本，可直接跟做",
        "links": [
          {
            "label": "LeakSweep · 选 Try a sample statement",
            "url": "https://leaksweep.stunlist.com/"
          },
          {
            "label": "下载虚构示例账单 CSV",
            "url": "https://leaksweep.stunlist.com/sample-statement.csv"
          },
          {
            "label": "Apple · 查购买记录",
            "url": "https://support.apple.com/zh-cn/118212"
          },
          {
            "label": "Apple · 取消订阅",
            "url": "https://support.apple.com/zh-cn/118428"
          }
        ],
        "brief": {
          "creator": "LeakSweep · 作者公开样本",
          "use": "年终对账，找出涨价后仍在自动扣的钱",
          "emotion": "金额变了，反倒漏查了",
          "feature": "把同一商户的扣款按日期排好，先看每月哪天扣，再比较金额。用普通表格也能试。",
          "highlight": "样本里有两种容易看反的情况。金额变了可能仍是同一份订阅，同日同价却可能是两笔订单。",
          "reason": "多付的 13 美元一眼就能看懂。再给两笔同价外卖，让观众说说要看到什么才敢判断扣重了。",
          "questions": [
            "涨价前是不是有优惠到期？",
            "两笔外卖能找到两个不同的订单号吗？",
            "服务从哪儿订的，去哪里找取消入口？"
          ],
          "access": "示例和基础扫描可免费使用，年终报告包标价 9 美元。工具只提示可疑记录，退订要回到实际扣费平台。",
          "comparison": [
            [
              "每月同一天，金额变了",
              "示例 1 月 22 日扣 4 美元，2 月 22 日扣 17 美元。先查套餐和折扣。"
            ],
            [
              "同一天，金额也相同",
              "示例 1 月 14 日出现两笔 23.40 美元。拿订单号和入账状态再核一次。"
            ]
          ]
        }
      }
    ]
  },
  {
    "date": "2026-12-25",
    "summary": "一部旧手机有了两只手，一只机械臂忙着追被人挪走的积木。另看会摇头的机器鹅和散落两国的柏林墙。",
    "items": [
      {
        "id": "spark-phone-arms-1225",
        "category": "硬科技",
        "topic": "桌面机器人",
        "stage": "作者实机 · 手机加双轮套件",
        "robotDemo": true,
        "foundDate": "2026-12-25",
        "eventDate": "2026-12-25 北京时间 14:01 发布演示，14:12 发布应用和固件",
        "title": "旧手机装上轮子，笑着举起双手",
        "fact": "开发者 AYproject 把一部华为 nova 7 竖在两轮小车上。屏幕上两只眼睛弯成月牙，车两侧的红胳膊一起举高。几秒后眼睛一眯，变成两道红杠。",
        "angle": "“抽屉里那部旧手机，现在一笑，连胳膊都举起来了。”从原片第 45 秒开场，等两只手举到屏幕两侧，再切到第 66 秒侧面，露出手机背后的支架和轮子。",
        "limit": "84 秒作者实拍，有镜头切换，未说明是否变速。项目提供遥控和预设动作，未交代这一段由谁触发。手机呈现的是表情动画，不能据此判断它理解了人的情绪。",
        "evidence": "AYproject 原片和发布记录、Seeed Studio 套件说明",
        "heat": "12 月 25 日发布 · 有中文界面与实机侧拍",
        "links": [
          {
            "label": "作者发布页 · 原片及截图",
            "url": "https://github.com/AYproject/XIAO-Robot-Lab/releases/tag/v1.0.0-demo"
          },
          {
            "label": "安装说明与支持机型",
            "url": "https://github.com/AYproject/XIAO-Robot-Lab"
          },
          {
            "label": "套件价格及包含的零件",
            "url": "https://www.seeedstudio.com/XIAO-Robot-Kit-p-7054.html"
          },
          {
            "label": "控制板和供电说明",
            "url": "https://wiki.seeedstudio.com/xiao_robot_kit_getting_started/"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://github.com/AYproject/XIAO-Robot-Lab/releases/download/v1.0.0-demo/spark-demo.mp4",
            "poster": "https://github.com/AYproject/XIAO-Robot-Lab/releases/download/v1.0.0-demo/spark-demo.gif",
            "source": "https://github.com/AYproject/XIAO-Robot-Lab/releases/tag/v1.0.0-demo",
            "label": "实拍 · 第 45 秒看举手，第 66 秒看侧面",
            "alt": "双轮车上竖着一部手机，屏幕露出笑眼，车两侧的手臂抬了起来"
          },
          {
            "kind": "image",
            "url": "https://github.com/AYproject/XIAO-Robot-Lab/releases/download/v1.0.0-demo/tap-to-pet.png",
            "source": "https://github.com/AYproject/XIAO-Robot-Lab#screenshots",
            "label": "摸摸它 · 手机上的笑脸",
            "alt": "点按屏幕后出现的弯眼睛和笑脸"
          },
          {
            "kind": "image",
            "url": "https://github.com/AYproject/XIAO-Robot-Lab/releases/download/v1.0.0-demo/remote-dpad.png",
            "source": "https://github.com/AYproject/XIAO-Robot-Lab#screenshots",
            "label": "遥控界面 · 可以手动举手",
            "alt": "中文控制页有移动方向键和动作按钮"
          },
          {
            "kind": "image",
            "url": "https://github.com/AYproject/XIAO-Robot-Lab/releases/download/v1.0.0-demo/xiao-robot-kit.jpg",
            "source": "https://github.com/AYproject/XIAO-Robot-Lab",
            "label": "拆开看 · 车轮和手臂从哪来",
            "alt": "厂商套件包含电路板、轮子、电机等零件"
          },
          {
            "kind": "image",
            "url": "https://github.com/AYproject/XIAO-Robot-Lab/releases/download/v1.0.0-demo/intro-zh.png",
            "source": "https://github.com/AYproject/XIAO-Robot-Lab#screenshots",
            "label": "中文首页 · 手机负责什么",
            "alt": "手机上的蓝色眼睛和语音对话入口"
          }
        ],
        "brief": {
          "creator": "AYproject · Spark，底盘套件来自 Seeed Studio",
          "use": "给闲置安卓机找个新用途",
          "emotion": "屏幕一笑，真胳膊举起来了",
          "feature": "手机充当脸、相机和麦克风，通过蓝牙把动作交给控制板。底盘电机带动车轮，舵机带动手臂。",
          "highlight": "45 秒左右，笑眼和举手一起出现。再看侧面就明白，竖在车上的整张脸是一部能拆下来的手机。",
          "reason": "家里也有一部舍不得扔的旧手机？先看它笑着扭两下，再看还得买哪些零件。",
          "questions": [
            "换成更重的旧手机，急转弯会不会栽倒？",
            "断开网络后，表情、跟随、语音还剩哪些？",
            "一次充电能陪玩多久，手机和底盘要分别充吗？"
          ],
          "access": "项目写明支持安卓 8.0 及以上，演示用华为 nova 7。套件官网中国仓标价 59.90 美元，整机还需手机，支架、外壳和电池须另核清单。部分语音功能依赖云服务。GitHub 原片可能以下载方式打开。",
          "comparison": [
            [
              "旧手机提供",
              "屏幕、摄像头、麦克风和应用。"
            ],
            [
              "另配硬件",
              "控制板、电机、轮子、舵机、安装支架及供电配件。"
            ]
          ]
        }
      },
      {
        "id": "intact-moving-block-1225",
        "category": "硬科技",
        "topic": "机器人操作",
        "stage": "实验室实机 · 团队标注原速自主运行",
        "robotDemo": true,
        "foundDate": "2026-12-25",
        "eventDate": "2026-12-23 项目公开，12 月 25 日回查演示和长录像",
        "title": "人刚把积木挪走，机械臂又追上了",
        "fact": "蓝色 J 刚挨到绿色 E，旁边一只手就把它推远了。夹爪跟着挪到新位置，重新夹起 J，放回那排字母前面。人又把它挪开，机械臂接着追。",
        "angle": "“你盯住这个蓝色的 J，看这只手有多欠。”从干扰短片第 6 秒切入，等人推走字母，保留机械臂停顿、转向和再次夹起的过程。再切 41 秒正面片，看两只手怎么排好四个字母。",
        "limit": "项目方称画面是 1 倍速自主操作、只在模拟环境训练。实验用固定桌面和特定道具，未单独披露供电配置。公开视频可核对动作，无法独立排除外部控制或验证训练数据和总体成功率。",
        "evidence": "INTACT-Zero 项目页、32 秒干扰测试和 19 分 37 秒字母任务录像",
        "heat": "12 月 23 日公开 · 侧面和正面两个角度",
        "links": [
          {
            "label": "干扰演示 · 第 6 秒开始",
            "url": "https://roboparty.github.io/INTACT-Zero/media/previews/jepa_tracking.mp4#t=6"
          },
          {
            "label": "长录像 · 16 分 30 秒起看另一轮干扰",
            "url": "https://roboparty.github.io/INTACT-Zero/media/rollouts/jepa_eval.mp4#t=990"
          },
          {
            "label": "项目方原站及各项长录像",
            "url": "https://roboparty.github.io/INTACT-Zero/#rollouts"
          },
          {
            "label": "公开仓库和更新时间",
            "url": "https://github.com/RoboParty/INTACT-Zero"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://roboparty.github.io/INTACT-Zero/media/previews/jepa_tracking.mp4",
            "poster": "https://roboparty.github.io/INTACT-Zero/media/posters/jepa_tracking_poster.jpg",
            "source": "https://roboparty.github.io/INTACT-Zero/#one-more-thing",
            "label": "侧面 · 蓝色 J 被人推走",
            "alt": "人手反复挪动蓝色 J，夹爪跟随并重新夹起"
          },
          {
            "kind": "video",
            "url": "https://roboparty.github.io/INTACT-Zero/media/previews/jepa_preview.mp4",
            "poster": "https://roboparty.github.io/INTACT-Zero/media/posters/jepa_preview_poster.jpg",
            "source": "https://roboparty.github.io/INTACT-Zero/#tasks",
            "label": "正面 · 两只手把字母排成行",
            "alt": "桌面上的四个彩色字母被两条机械臂重新排列"
          },
          {
            "kind": "video",
            "url": "https://roboparty.github.io/INTACT-Zero/media/previews/pen_preview.mp4",
            "poster": "https://roboparty.github.io/INTACT-Zero/media/posters/pen_preview_poster.jpg",
            "source": "https://roboparty.github.io/INTACT-Zero/#tasks",
            "label": "同款机械臂 · 把两支笔插进杯子",
            "alt": "机械臂把横躺的白板笔竖起来放进杯子"
          },
          {
            "kind": "video",
            "url": "https://roboparty.github.io/INTACT-Zero/media/previews/cube_oneshot.mp4",
            "poster": "https://roboparty.github.io/INTACT-Zero/media/posters/cube_oneshot_poster.jpg",
            "source": "https://roboparty.github.io/INTACT-Zero/#tasks",
            "label": "换成魔方 · 两只夹爪拧一面",
            "alt": "两只夹爪配合转动魔方的一面"
          },
          {
            "kind": "video",
            "url": "https://roboparty.github.io/INTACT-Zero/media/previews/airpods_preview.mp4?v=1",
            "poster": "https://roboparty.github.io/INTACT-Zero/media/posters/airpods_preview_poster.jpg?v=1",
            "source": "https://roboparty.github.io/INTACT-Zero/#tasks",
            "label": "另一款机械臂 · 耳机放回盒里",
            "alt": "蓝色台面上，白色机械臂操作耳机和充电盒"
          }
        ],
        "brief": {
          "creator": "孙俊涵等 · RoboParty 公开的 INTACT-Zero 项目",
          "use": "看机器人碰上临时变化怎么反应",
          "emotion": "刚摆好就有人来捣乱",
          "feature": "两条机械臂把字母排成一行。有人移走蓝色 J 后，夹爪沿着桌面改变了方向。",
          "highlight": "第 6 秒附近人手介入，约第 12 秒夹爪追到新位置。长片第 16 分 30 秒起，还能看到人把好几个字母分开摆。",
          "reason": "把积木排成一行不稀奇。你刚放好，旁边就有人拿走一块，看它怎么收场才有意思。",
          "questions": [
            "把字母翻过来或者遮住一半，它还能找回来吗？",
            "连续打乱十次，会漏掉几次，要人接手几次？",
            "换成家里的小玩具，还能放回原处吗？"
          ],
          "access": "项目网页可直接看短片和长录像。前四段使用 Piper 双臂，耳机一段用 Luna V3。公开仓库能查看网页和视频，本轮未找到完整训练代码及对应权重。",
          "comparison": [
            [
              "正常摆放",
              "正面片能看清两只夹爪分头摆字母。"
            ],
            [
              "中途挪走",
              "侧面片保留手伸入、目标移位和夹爪改向。"
            ]
          ]
        }
      },
      {
        "id": "goose-toy-permission-1225",
        "category": "硬科技",
        "topic": "机器人操作",
        "robotDemo": true,
        "foundDate": "2026-12-25",
        "eventDate": "2026 年 10 月 28 至 29 日旧金山展会，11 月 25 日团队公布统计。家庭短片未单独标日期。",
        "stage": "展会实机 · 家庭情景演示",
        "title": "孩子倒了一地玩具，机器鹅摇头不干了",
        "fact": "孩子把玩具倒出来，指了指地板，Goose 摇头。换到旧金山的展会围栏里，同一款机器鹅却低头夹起玩具，送进收纳箱。团队记录了两天共 360 次放入成功。",
        "angle": "从家庭片第 4 秒切入，“你花钱请它收玩具，它怎么还敢摇头？”先打上“权限演示”，立刻切蓝黄积木近景，再接标明加速的展会全景。",
        "limit": "摇头是厂商用来介绍权限的情景演示，不能推断它会管教孩子。团队称展会收纳由机身自主运行、无人遥控，录像有加速。计数来自团队，未见完整失败录像或独立家庭长测。",
        "evidence": "The Robot Works 原片、权限说明及展会逐项计数",
        "heat": "旧片回看 · 两天的抓取与投放分开计数",
        "links": [
          {
            "label": "团队的展会记录及失手次数",
            "url": "https://www.therobotworks.ai/blog/two-days-at-one-way-summit"
          },
          {
            "label": "权限设置与实机动作",
            "url": "https://www.therobotworks.ai/technology"
          },
          {
            "label": "家庭演示合集",
            "url": "https://www.therobotworks.ai/"
          },
          {
            "label": "美国预订条件",
            "url": "https://www.therobotworks.ai/reserve"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://www.therobotworks.ai/goose/tech-permission.mp4",
            "poster": "https://www.therobotworks.ai/goose/tech-permission.jpg",
            "source": "https://www.therobotworks.ai/",
            "label": "孩子一指，鹅摇头 · 第 4 秒起",
            "alt": "孩子把一箱玩具倒在地上，机器鹅左右摆头"
          },
          {
            "kind": "video",
            "url": "https://www.therobotworks.ai/goose/putsback-1.mp4",
            "poster": "https://www.therobotworks.ai/goose/putsback-1-whole.jpg",
            "source": "https://www.therobotworks.ai/technology",
            "label": "近看鹅嘴怎么夹积木",
            "alt": "鹅嘴夹起蓝黄积木，随后换角度拍入箱"
          },
          {
            "kind": "video",
            "url": "https://www.therobotworks.ai/goose/build-timelapse.mp4",
            "poster": "https://www.therobotworks.ai/goose/build-timelapse.jpg",
            "source": "https://www.therobotworks.ai/blog/two-days-at-one-way-summit",
            "label": "展会全景 · 已加速",
            "alt": "展会围栏内，机器鹅在散落的玩具和收纳箱之间来回移动"
          },
          {
            "kind": "video",
            "url": "https://www.therobotworks.ai/goose/learn/giraffe-pick.mp4",
            "poster": "https://www.therobotworks.ai/goose/learn/giraffe-pick.jpg",
            "source": "https://www.therobotworks.ai/technology",
            "label": "长颈鹿玩偶 · 约 10 秒夹起",
            "alt": "工作间里，鹅嘴夹起长颈鹿玩偶，转向蓝箱"
          },
          {
            "kind": "video",
            "url": "https://www.therobotworks.ai/goose/home-cleaning.mp4",
            "poster": "https://www.therobotworks.ai/goose/home-cleaning.jpg",
            "source": "https://www.therobotworks.ai/",
            "label": "家庭宣传片 · 拖鞋和积木",
            "alt": "家中不同场景的收鞋和收玩具动作剪辑"
          }
        ],
        "brief": {
          "creator": "The Robot Works · Goose",
          "use": "看清哪些收纳能交给它",
          "emotion": "孩子使唤不动它",
          "feature": "它靠轮子移动，长脖子把夹子送到地面，夹起积木和毛绒玩偶，再抬头松开。",
          "highlight": "抓取试了 402 次，33 次没成功。投放另计 377 次，17 次没成功。两组分母不同，不能当成 360 件不同玩具的一次通过率。",
          "reason": "孩子往地上一倒就想走，家长最想知道的可能是，这只鹅到底听谁的？",
          "questions": [
            "其他家人能分到哪些权限，能单独关闭孩子的指令吗？",
            "玩具压在毯子下、卡在沙发旁，失手几次会放弃？",
            "家里收一整箱要多久，中途要人帮几次？"
          ],
          "access": "美国 2026 年预订方案为 100 美元可退订金，确认订单后月费 99 美元，目标 2027 年 12 月交付。未见中国销售安排。",
          "comparison": [
            [
              "家庭短片",
              "看到拒绝的动作，没拍设置过程。"
            ],
            [
              "展会实机",
              "固定围栏里自主收纳，不能从加速片算速度。"
            ]
          ]
        }
      },
      {
        "id": "berlin-wall-906-1225",
        "category": "创意演示",
        "foundDate": "2026-12-25",
        "eventDate": "2026-12-20 作者发文，档案照片摄于 1984 年 6 月",
        "title": "906张老照片，拼回5.3公里柏林墙",
        "fact": "1984 年，两位摄影师沿西柏林一侧每隔几米拍一张。四十多年后，Mack Grenfell 用 AI 找出 906 张老照片的重叠部分，沿着涂鸦和水泥接缝核对，拼出 131 段全景。",
        "angle": "“纽约院子里的这张脸，原来在柏林哪一段？”先并排放德国学校和纽约庭院的彩色墙块，点作者文中的拼回按钮，再切回 1984 年的黑白街景。",
        "limit": "5.3 公里只覆盖西侧部分墙段。彩绘人脸画于 1985 年，定位还借助后来的街拍。网页重建含推断，图像版权随原摄影作品，转载另核。",
        "heat": "作者开放网页漫游和档案编号",
        "evidence": "Mack Grenfell 制作手记、互动地图与德国联邦档案馆照片索引",
        "links": [
          {
            "label": "看散落的墙块如何归位",
            "url": "https://mackgrenfell.com/writing/berlin-wall"
          },
          {
            "label": "沿 5.3 公里墙面漫游",
            "url": "https://mackgrenfell.com/berlin-wall"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://mackgrenfell.com/berlin-wall/viewer/share.jpg",
            "source": "https://mackgrenfell.com/berlin-wall",
            "label": "1984 年的墙 · 点原站漫游",
            "alt": "黑白街景中，涂鸦墙沿路延伸到远处"
          },
          {
            "kind": "image",
            "url": "https://mackgrenfell.com/pieces/berlin-wall/rodalben.webp",
            "source": "https://mackgrenfell.com/writing/berlin-wall",
            "label": "德国学校外 · 四块墙",
            "alt": "德国罗达尔本一所学校外立着四块有彩绘的墙板"
          },
          {
            "kind": "image",
            "url": "https://mackgrenfell.com/pieces/berlin-wall/manhattan.jpg",
            "source": "https://mackgrenfell.com/writing/berlin-wall",
            "label": "纽约庭院里 · 五块墙",
            "alt": "纽约麦迪逊大道 520 号院中的五块彩绘墙板"
          }
        ],
        "brief": {
          "creator": "Mack Grenfell，档案摄影 Philipp J. Bösel、Burkhard Maus",
          "use": "亲手把两张老照片对上",
          "emotion": "隔着大西洋找到失散的邻居",
          "feature": "在网页里顺着墙走，停下来选照片编号，就能回查这段街景的底片资料。",
          "highlight": "德国学校外两块墙板本来隔着九块。作者找到了其中七块，五块远在纽约，另两块留在柏林。",
          "reason": "像翻出一张旧合影，才发现站在一起的两个人中间，本来还站了九个人。",
          "questions": [
            "同一幅涂鸦在两张照片里怎么对齐？",
            "晚一年才画上去的人脸，凭什么能找到原来的位置？",
            "还缺的两块墙板现在在哪？"
          ],
          "access": "网页可以直接浏览。打开制作手记，先看墙块复位，再进入全景。",
          "comparison": [
            [
              "找重叠",
              "模型标出两张照片可能共有的区域。"
            ],
            [
              "核位置",
              "作者核对颜料线条、墙板缝隙和后来的街拍。"
            ]
          ]
        }
      }
    ]
  },
  {
    "date": "2026-12-24",
    "summary": "戴着手套抽出黑桃 K，另一只机械手用手指爬过 14 种地面。AI 前沿看动画变游戏和桌面助手的操作权限。",
    "items": [
      {
        "id": "dexwam-king-of-spades-1224",
        "category": "硬科技",
        "topic": "机器人操作",
        "robotDemo": true,
        "foundDate": "2026-12-24",
        "eventDate": "论文 2026-12-06 提交，作者总片北京时间 12 月 7 日发布，12 月 23 日见中文报道",
        "stage": "实验室真机 · 发牌和翻书均为 2 倍速",
        "title": "机器人戴着手套，翻出一张黑桃K",
        "fact": "一只机械手托住整叠扑克牌，另一只手把最上面的牌搓开，翻过来放到桌上，露出一张黑桃 K。团队还单独拍了翻书、套杯和翻纸箱。",
        "angle": "从发牌短片第 4 秒切入，标注 2 倍速。开场问“戴上手套，你能保证一次只搓起一张牌吗？”第 5 秒盯住分开的两个牌角，约第 7 秒露出黑桃 K。接着切到翻书片第 4 秒，看纸张怎么拱起来。",
        "limit": "团队把发牌和翻书列为真机演示，两条短片均为 2 倍速。训练采集用到遥操作，短片未逐段说明人工介入情况。没有指定牌面的指令，也没有连续发整副牌的测试。公开的五项成功率不含发牌和翻书。",
        "evidence": "清华大学与生数科技 DexWAM 项目页、作者影片与论文",
        "heat": "12 月 24 日从中文报道追到作者分镜，单段首发时间未标注",
        "links": [
          {
            "label": "团队原片与五项测试表",
            "url": "https://zhaorw02.github.io/DexWAM/"
          },
          {
            "label": "发牌近景 · 2 倍速",
            "url": "https://zhaorw02.github.io/DexWAM/static/videos/demo-king-card-2x.mp4?v=960x420-2x-trimmed"
          },
          {
            "label": "翻书近景 · 2 倍速",
            "url": "https://zhaorw02.github.io/DexWAM/static/videos/demo-flip-pages-2x-trimmed.mp4"
          },
          {
            "label": "第一作者发布的总片",
            "url": "https://www.youtube.com/watch?v=9evKxn71T7c"
          },
          {
            "label": "论文与首发日期",
            "url": "https://arxiv.org/abs/2612.09718"
          },
          {
            "label": "12 月 23 日中文报道",
            "url": "https://theroboradar.com/news/tsinghua-shengshu-dexwam-dexterous-hand-7ce2cf"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://zhaorw02.github.io/DexWAM/static/videos/demo-king-card-2x.mp4?v=960x420-2x-trimmed",
            "poster": "https://zhaorw02.github.io/DexWAM/static/videos/demo-king-card.png?v=960x420",
            "source": "https://zhaorw02.github.io/DexWAM/",
            "label": "清华 × 生数 · 抽牌亮出黑桃 K，2 倍速",
            "alt": "戴黑手套的机械手从另一只手托着的牌堆里抽出黑桃 K，亮出牌面放上桌"
          },
          {
            "kind": "video",
            "url": "https://zhaorw02.github.io/DexWAM/static/videos/demo-flip-pages-2x-trimmed.mp4",
            "poster": "https://zhaorw02.github.io/DexWAM/static/videos/demo-flip-pages.png",
            "source": "https://zhaorw02.github.io/DexWAM/",
            "label": "清华 × 生数 · 指尖翻书，2 倍速",
            "alt": "机器人用指尖带起书页，纸张弯成拱形，再越过书脊落下"
          },
          {
            "kind": "video",
            "url": "https://zhaorw02.github.io/DexWAM/static/videos/demo-stack-standard-focused.mp4",
            "poster": "https://zhaorw02.github.io/DexWAM/static/videos/demo-stack-standard-focused.png",
            "source": "https://zhaorw02.github.io/DexWAM/",
            "label": "清华 × 生数 · 三只杯子套在一起",
            "alt": "机器人先把紫杯放进蓝杯，再把第三只杯子叠进去"
          },
          {
            "kind": "video",
            "url": "https://zhaorw02.github.io/DexWAM/static/videos/demo-flip-standard-focused.mp4?v=trim-tail-20261202",
            "poster": "https://zhaorw02.github.io/DexWAM/static/videos/demo-flip-standard-focused.png",
            "source": "https://zhaorw02.github.io/DexWAM/",
            "label": "清华 × 生数 · 两只手把纸箱立起来",
            "alt": "机器人双手扶住纸箱两侧，将纸箱翻到窄面着地"
          }
        ],
        "brief": {
          "creator": "清华大学 × 生数科技 · DexWAM 团队",
          "use": "拍一组戴手套发牌的真人对照",
          "emotion": "牌角分开的瞬间，底下那叠还整整齐齐",
          "feature": "两只机械手分工，一只托住牌堆，另一只让顶牌错开、捏起再翻面。摄像头分别装在头部和手腕。",
          "highlight": "发牌时得把一张硬牌从整叠里分开。换成更软的书页，指尖先把纸带弯，纸拱过书脊才落下。两段近景可以来回切着看。",
          "reason": "冬天戴手套连掏张卡都费劲。看这只手发牌，先别看花色，盯住底下第二张牌有没有跟着出来。",
          "questions": [
            "换成两张容易粘在一起的新牌，还能一次只抽一张吗？",
            "连发一圈会不会漏人或多发？",
            "翻书时，能按指定页码停下吗？"
          ],
          "access": "项目页可直接播放四段实拍。研究团队开放了模型和训练代码，复现实验还需双臂、机械手和相机。",
          "comparison": [
            [
              "有重复测试",
              "叠杯、喷花、翻箱、抓试管和分类，每项各测 20 次。"
            ],
            [
              "只展示了片段",
              "抽牌和翻书没有列入这五项，无法据此推算成功率。"
            ]
          ]
        }
      },
      {
        "id": "ethz-walking-hand-1224",
        "category": "硬科技",
        "topic": "机器人操作",
        "robotDemo": true,
        "foundDate": "2026-12-24",
        "eventDate": "2026-10-08 研究发布 · 12月24日回看原片",
        "stage": "研究样机 · 真机与模拟对照",
        "title": "五根手指，爬过14种地面",
        "fact": "苏黎世联邦理工 Soft Robotics Lab 把一只商用机械手改成了自带电池和电脑的独立机器人。它不用轮子，靠五根手指支撑和迈步，在14种室内外表面上爬行，还能摔倒后自己翻回来。",
        "angle": "第一镜放手指撑地往前爬，接着切到草地、金属格栅和石面。最后看它摔倒后重新站回指尖，再看它把方块推到目标。",
        "limit": "研究团队提供的是实验室样机和公开演示。官方页面写明代码尚未公开，键盘操作需要人工对准，15次推方块演示使用了顶置相机，不能说它已经能在家里自主找路。",
        "evidence": "ETH Zurich Soft Robotics Lab 原始项目页、2分38秒研究影片和实验数据",
        "heat": "原始研究页持续可看 · 回看14种地面与21/25次自恢复",
        "links": [
          {
            "label": "ETH Zurich 原始项目页",
            "url": "https://srl-ethz.github.io/website-fingers-as-legs/"
          },
          {
            "label": "2分38秒研究影片",
            "url": "https://srl-ethz.github.io/website-fingers-as-legs/assets/research-film.mp4"
          },
          {
            "label": "arXiv 论文",
            "url": "https://arxiv.org/abs/2609.17172"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://srl-ethz.github.io/website-fingers-as-legs/assets/research-film.mp4",
            "source": "https://srl-ethz.github.io/website-fingers-as-legs/",
            "label": "研究影片 · 从第一步爬到推方块",
            "alt": "一只脱离机械臂的机械手用手指在地面上移动",
            "poster": "https://srl-ethz.github.io/website-fingers-as-legs/assets/research-film-poster.jpg"
          },
          {
            "kind": "video",
            "url": "https://srl-ethz.github.io/website-fingers-as-legs/assets/recovery.mp4",
            "source": "https://srl-ethz.github.io/website-fingers-as-legs/",
            "label": "摔倒后恢复 · 21/25次成功",
            "alt": "机械手倒下后重新翻回指尖站立",
            "poster": "https://srl-ethz.github.io/website-fingers-as-legs/assets/recovery-poster.jpg"
          },
          {
            "kind": "video",
            "url": "https://srl-ethz.github.io/website-fingers-as-legs/assets/pushing.mp4",
            "source": "https://srl-ethz.github.io/website-fingers-as-legs/",
            "label": "推方块 · 15次目标投递",
            "alt": "机械手在顶置相机画面下把方块推向目标",
            "poster": "https://srl-ethz.github.io/website-fingers-as-legs/assets/pushing-poster.jpg"
          },
          {
            "kind": "image",
            "url": "https://srl-ethz.github.io/website-fingers-as-legs/assets/hand-studio.jpg",
            "source": "https://srl-ethz.github.io/website-fingers-as-legs/",
            "label": "实物图 · 电池和电脑都在手背上",
            "alt": "五指撑地的机械手，手背上装着电池与小型电脑"
          }
        ],
        "brief": {
          "creator": "ETH Zurich Soft Robotics Lab",
          "use": "看机械手脱离手臂后，能不能自己进狭窄空间",
          "emotion": "一只手没有胳膊，五根手指却轮流当腿往前爬",
          "feature": "商用机械手加上电池、惯性传感器和树莓派 Zero，手指同时承担支撑、迈步和推物体三种工作。",
          "highlight": "官方项目页给出14种演示表面，另有21/25次硬件自恢复和15次连续方块投递记录。",
          "reason": "管道、缝隙和狭窄设备间里，完整机器人身体可能进不去。先看一只手能不能自己走到需要操作的地方。",
          "questions": [
            "换成楼梯或碎石，它还能保持方向吗？",
            "顶置相机拿掉后，它怎么知道方块在哪里？",
            "手指连续撑地会不会比抓东西更快磨损？"
          ],
          "access": "公开研究演示，代码未发布，暂无消费级产品、售价或购买入口。",
          "comparison": [
            [
              "普通机械手",
              "必须挂在机械臂末端，由整台机器人带到目标处。"
            ],
            [
              "这只实验手",
              "带着自己的电池和电脑，先爬过去，再用同一组手指操作。"
            ]
          ]
        }
      },
      {
        "id": "openai-gptada-editable-worlds-1224",
        "category": "AI前沿",
        "topic": "AI创作",
        "robotDemo": false,
        "foundDate": "2026-12-24",
        "eventDate": "2026-12-23 OpenAI 发布 Animating worlds",
        "stage": "研究预览 · Voyager 合作者",
        "title": "动画片还没上映，游戏先做出来了",
        "fact": "OpenAI 展示 GPT-Ada 参与制作可编辑的 3D 世界。团队把未上映动画 CRITTERZ 的概念图和素材做成可探索的游戏原型，还从零做了 Bite Size Town。官方称两个游戏大约用两周完成，CRITTERZ 研究预览可下载到 Mac 和 Windows。",
        "angle": "先放开场的动画片段，再切到同一世界可以走动、互动的游戏画面。最后打开官方页面里的下载链接，说明这是研究预览，不是普通聊天里人人都能调用的功能。",
        "limit": "GPT-Ada 目前通过 OpenAI Voyager 向受邀公司和研究机构提供。项目由小团队、Unreal Engine 和 GPT-Ada 共同完成，不能说是一句提示词独立做完游戏，也不能外推为普通用户已经能用。",
        "evidence": "OpenAI Animating worlds 与 Next generation of game development 官方页面",
        "heat": "12月23日更新 · 先看开场影片，再看可编辑片段",
        "links": [
          {
            "label": "Animating worlds 官方页面",
            "url": "https://openai.com/index/animating-worlds/"
          },
          {
            "label": "下一代游戏开发说明",
            "url": "https://openai.com/index/next-generation-game-development/"
          },
          {
            "label": "CRITTERZ 下载与项目说明",
            "url": "https://openai.com/index/next-generation-game-development/#how-an-animated-film-comes-to-life"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://cdn.openai.com/ctf-cdn/a0e44e76-cbcd-4b89-8000-840b3b427d88/a0e44e76-cbcd-4b89-8000-840b3b427d88.mp4",
            "source": "https://openai.com/index/animating-worlds/",
            "label": "开场影片 · 先看完整世界",
            "alt": "两分钟动画蒙太奇，开头出现两台机器人打羽毛球",
            "poster": "https://cdn.openai.com/ctf-cdn/c1b47b69-e43f-4295-9a17-7978682536d5/964d5bee-310c-4760-b542-23ac0481d87f.webp"
          },
          {
            "kind": "video",
            "url": "https://cdn.openai.com/ctf-cdn/c1b47b69-e43f-4295-9a17-7978682536d5/a9a6b207-58c1-4ccb-8ed5-4f7398ee16d8.mp4",
            "source": "https://openai.com/index/animating-worlds/",
            "label": "A Summer in One Turn · 看同场景变化",
            "alt": "同一动画场景的可编辑渲染片段",
            "poster": "https://cdn.openai.com/ctf-cdn/c1b47b69-e43f-4295-9a17-7978682536d5/3a1e2178-5f82-4a1b-98ce-776c5028645c.webp"
          },
          {
            "kind": "video",
            "url": "https://cdn.openai.com/ctf-cdn/c1b47b69-e43f-4295-9a17-7978682536d5/0056207a-10f0-4167-83ef-6b15d141eb5f.mp4",
            "source": "https://openai.com/index/animating-worlds/",
            "label": "Again · 看画面如何继续改",
            "alt": "另一段官方研究片段，适合对照修改前后",
            "poster": "https://cdn.openai.com/ctf-cdn/c1b47b69-e43f-4295-9a17-7978682536d5/f21155bf-0493-4d6f-be78-969571ff582c.webp"
          },
          {
            "kind": "image",
            "url": "https://images.ctfassets.net/kftzwdyauwt9/4fkgI8MlzFFryqVQCCAc1A/af99f0ac925586101e0e5c5b899cbf85/animating-worlds-social.jpg?w=1600&h=900&fit=fill",
            "source": "https://openai.com/index/animating-worlds/",
            "label": "官方封面 · 可编辑动画世界",
            "alt": "OpenAI Animating worlds 官方页面封面"
          }
        ],
        "brief": {
          "creator": "OpenAI Voyager · GPT-Ada",
          "use": "看小团队怎样把动画素材快速试成游戏原型",
          "emotion": "一部动画还没上映，观众已经可以走进它的世界里探索",
          "feature": "模型写代码并调用 3D 工具生成角色、环境、镜头和物理效果，创作者仍可逐项修改。",
          "highlight": "官方称 CRITTERZ 世界和原创游戏在约两周内完成，并提供研究预览下载。",
          "reason": "对做动画、游戏和短片的人来说，最现实的问题不是“AI会不会画”，而是能不能让同一套素材多试几种玩法。",
          "questions": [
            "下载的研究预览和宣传片画面差多少？",
            "改一个角色表情会不会把场景和动作一起弄坏？",
            "两周里人工花了多少时间做筛选、修复和美术决定？"
          ],
          "access": "Voyager 只向受邀公司和研究机构开放。CRITTERZ 研究预览提供 Mac/Windows 下载，页面标明约1.8GB且设备性能可能不同。",
          "comparison": [
            [
              "普通视频生成",
              "生成一段画面，后续很难逐项改动。"
            ],
            [
              "GPT-Ada 预览",
              "角色、环境、动画和镜头可以继续编辑，但仍需专业工具与人工把关。"
            ]
          ]
        }
      },
      {
        "id": "openai-skydive-first-release-dec14",
        "category": "产品更新",
        "topic": "AI助手",
        "foundDate": "2026-12-24",
        "eventDate": "2026-12-18 Windows 版开放 · 12月24日补充权限说明",
        "stage": "桌面端功能 · 分批开放",
        "title": "AI接管电脑前，先看它会点什么",
        "fact": "Skydive 现在可在 ChatGPT 桌面端的 Mac 和 Windows 使用，能看屏幕、移动鼠标、输入文字并执行操作。官方帮助页提醒用户在发送消息或分享敏感信息前盯住它的动作，并可随时点 Stop 结束任务。",
        "angle": "第一镜只让它打开计算器或切换深色模式，拍清屏幕权限、鼠标移动和停止按钮。不要从网银、公司后台或私人邮件开始测试。",
        "limit": "可用地区、套餐和推广时长有限，屏幕录制、辅助功能和数据访问权限按系统设置决定。官方说明的是产品能力和安全提醒，不代表它能可靠处理所有桌面任务。",
        "evidence": "OpenAI Meet Skydive 官方页与 Help Center 使用说明",
        "heat": "12月18日加入 Windows · 12月24日回看权限边界",
        "links": [
          {
            "label": "OpenAI Skydive 官方页",
            "url": "https://openai.com/index/meet-skydive/"
          },
          {
            "label": "Mac/Windows 使用说明",
            "url": "https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://images.ctfassets.net/kftzwdyauwt9/2LaaQFnFdEFT1Zd8U65sKK/8fed9d66c4e8fb2bf42c392b73e89992/skydive-chatgpt-entry-point.png?w=1080&q=90&fm=webp",
            "source": "https://openai.com/index/meet-skydive/",
            "label": "官方入口截图 · 先查是否有权限",
            "alt": "ChatGPT 桌面端里的 Skydive 启动入口"
          }
        ],
        "brief": {
          "creator": "OpenAI · Skydive",
          "use": "先用无害动作确认桌面代理的权限和停止方式",
          "emotion": "你还在说下一步，它已经开始移动鼠标，快也意味着更容易错过确认",
          "feature": "它能持续看桌面并用自己的光标点击、输入和切换应用，也能用语音或文字接收指令。",
          "highlight": "官方帮助页把“盯住发送前动作”和“随时 Stop”写进使用说明，说明真正的门槛是权限与复核。",
          "reason": "桌面上往往同时开着聊天、文件和账号。先用一个不会造成损失的小任务测试，能少一次误发和误删。",
          "questions": [
            "屏幕共享权限什么时候会被再次调用？",
            "它开始发送邮件前能否稳定停在确认步骤？",
            "不同账号和地区的推广时长是否一样？"
          ],
          "access": "需符合地区和套餐条件，并在系统中授予屏幕或辅助功能权限。假期推广和普通配额有时间限制。",
          "comparison": [
            [
              "先测试",
              "打开计算器、切换主题等可撤销动作。"
            ],
            [
              "再交任务",
              "涉及消息、文件、支付或账号时，先人工复核每一步。"
            ]
          ]
        }
      }
    ]
  },
  {
    "date": "2026-12-23",
    "summary": "400 台机器人一起练收碗，机器狗直立着给 Atlas 送礼。想看真人对战，点进气垫球原片的 14 分 20 秒。",
    "items": [
      {
        "id": "figure-loop-dishes-1223",
        "category": "硬科技",
        "topic": "机器人操作",
        "robotDemo": true,
        "foundDate": "2026-12-23",
        "stage": "实验室实拍 · 厂商发布",
        "eventDate": "2026-12-22 Figure 发布 The Loop",
        "title": "为了学洗碗，400台机器人一起练",
        "fact": "Figure 把家里的水槽和洗碗机搬进训练场，一排排摆开。按团队的说法，400 台机器人在这里练习收拾餐具，每五分钟把成功和失败的经历汇集一次。",
        "angle": "先放 0–6 秒的俯拍，问一句「为学会收拾一顿饭的碗，得摆多少个水槽？」8 秒切到侧面，再跳到约 30 秒，看一台机器人拉开洗碗机。",
        "limit": "400 台是 Figure 披露的训练场规模。视频经过剪辑，不能据此判断每台机器能否独立收完一桌、洗得多干净，或中途要人帮几次。",
        "evidence": "Figure 原文 Video 1、训练场长片与开场短片",
        "heat": "12 月 22 日发布 · 首看前 16 秒",
        "links": [
          {
            "label": "Figure 训练场原文",
            "url": "https://www.figure.ai/news/introducing-the-loop-real-world-reinforcement-learning-at-fleet-scale"
          },
          {
            "label": "完整原片 · 水槽与洗碗机",
            "url": "https://videos.ctfassets.net/qx5k8y1u9drj/2EADnrr6Cp7p0MnThbJmd5/807973deb2100bdd5387fc986e4558e6/The_Loop_-Website_Embed-.mp4"
          },
          {
            "label": "开场短片 · 从单机拉到整排",
            "url": "https://videos.ctfassets.net/qx5k8y1u9drj/4MeUBUfChkBN2a28E1HZ58/9e6508e3e4c454ef044fb3830df2be27/Video_Cover_-_Desktop_-_1920x955.mp4"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://videos.ctfassets.net/qx5k8y1u9drj/2EADnrr6Cp7p0MnThbJmd5/807973deb2100bdd5387fc986e4558e6/The_Loop_-Website_Embed-.mp4",
            "source": "https://www.figure.ai/news/introducing-the-loop-real-world-reinforcement-learning-at-fleet-scale",
            "label": "原片 0–16 秒 · 水槽排到哪里了",
            "alt": "俯拍成排的水槽，镜头转到人形机器人身侧",
            "poster": "https://images.ctfassets.net/qx5k8y1u9drj/6wIP07DhNASJtHhhJP7IIY/f34112716eecc690b3e6c79ed63880a7/Open_Graph_Image_-_1200x630.png"
          },
          {
            "kind": "video",
            "url": "https://videos.ctfassets.net/qx5k8y1u9drj/4MeUBUfChkBN2a28E1HZ58/9e6508e3e4c454ef044fb3830df2be27/Video_Cover_-_Desktop_-_1920x955.mp4",
            "source": "https://www.figure.ai/news/introducing-the-loop-real-world-reinforcement-learning-at-fleet-scale",
            "label": "短片 · 先看手，再看整排机器",
            "alt": "机器人操作洗碗机，随后镜头拉远展示整排工位"
          },
          {
            "kind": "image",
            "url": "https://images.ctfassets.net/qx5k8y1u9drj/6wIP07DhNASJtHhhJP7IIY/f34112716eecc690b3e6c79ed63880a7/Open_Graph_Image_-_1200x630.png",
            "source": "https://www.figure.ai/news/introducing-the-loop-real-world-reinforcement-learning-at-fleet-scale",
            "label": "Figure 现场图 · 看工位间距",
            "alt": "一列人形机器人站在相邻的水槽旁"
          }
        ],
        "brief": {
          "creator": "Figure · The Loop",
          "use": "看它能接手饭后收拾的哪一步",
          "emotion": "镜头一拉远，一间厨房变成几百个工位",
          "feature": "每个工位都搭了家用水槽和洗碗机。机器人反复练怎样取放餐具、开机器门。",
          "highlight": "一台没拿稳的经历也能进训练数据。按 Figure 的说法，整批机器每五分钟交一次记录，失败也算。",
          "reason": "家里最烦的往往是碗还在水池里。看看为了把它们放进洗碗机，实验室摆了多大的阵仗。",
          "questions": [
            "换成沾油、摞在一起的盘子，十次能放好几次？",
            "一台总在同一步失手，别的机器人多久才学会避开？",
            "连续收拾一桌碗，中途要人帮几回？"
          ],
          "access": "可看研究原片。家用交付时间、整套售价和每轮耗电量尚未披露。",
          "comparison": [
            [
              "镜头里能确认",
              "同一场地有成排的仿家用工位。"
            ],
            [
              "还得进家里试",
              "换了柜门、碗架和餐具，能否照样收好？"
            ]
          ]
        }
      },
      {
        "id": "spot-atlas-gift-1223",
        "category": "硬科技",
        "topic": "机器人操作",
        "robotDemo": true,
        "foundDate": "2026-12-23",
        "stage": "节日短片 · 编排演示",
        "eventDate": "2026-12-21 波士顿动力发布",
        "title": "机器狗用两条腿走路，前腿忙着送礼",
        "fact": "波士顿动力的 29 秒贺岁片里，机器狗 Spot 用后腿直立走路，两条前腿托着礼盒。站在对面的 Atlas 伸手接过盒子。",
        "angle": "先看约 7 秒处的脚，再把视线挪到礼盒。约 14 秒看 Atlas 接手，等盒子离开 Spot 的前腿再切。",
        "limit": "这是编排、剪辑过的官方节日片。控制方式、是否遥控、排练次数和有无调速均未说明。不能据此说它已能独自上门送货。",
        "evidence": "Boston Dynamics 官方原片，TechEBlog 刊出同场剧照",
        "heat": "12 月 21 日发布 · 全片 29 秒",
        "links": [
          {
            "label": "波士顿动力原片 · 29 秒",
            "url": "https://www.youtube.com/watch?v=jEkPH-bhyNg"
          },
          {
            "label": "从直立送礼看起",
            "url": "https://www.youtube.com/watch?v=jEkPH-bhyNg&t=7s"
          },
          {
            "label": "TechEBlog 图文及剧照",
            "url": "https://www.techeblog.com/boston-dynamics-holidays-2026-video-spot-stretch-atlas/"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://i.ytimg.com/vi/jEkPH-bhyNg/hqdefault.jpg",
            "source": "https://www.youtube.com/watch?v=jEkPH-bhyNg",
            "label": "波士顿动力 · 点开看完整交接",
            "alt": "节日短片里 Spot 把礼物送到 Atlas 面前",
            "embed": "https://www.youtube-nocookie.com/embed/jEkPH-bhyNg"
          },
          {
            "kind": "image",
            "url": "https://images.techeblog.com/wp-content/uploads/2026/12/21133904/boston-dynamics-holidays-2026-video-spot-stretch-atlas-2.jpg",
            "source": "https://www.techeblog.com/boston-dynamics-holidays-2026-video-spot-stretch-atlas/",
            "label": "TechEBlog 剧照 · 先看脚",
            "alt": "戴红帽的 Spot 用两条后腿保持直立"
          },
          {
            "kind": "image",
            "url": "https://images.techeblog.com/wp-content/uploads/2026/12/21133237/boston-dynamics-holidays-2026-video-spot-stretch-atlas.jpg",
            "source": "https://www.techeblog.com/boston-dynamics-holidays-2026-video-spot-stretch-atlas/",
            "label": "TechEBlog 剧照 · 盒子换手",
            "alt": "Atlas 在黄色机器狗面前接过蓝色礼盒"
          },
          {
            "kind": "image",
            "url": "https://images.techeblog.com/wp-content/uploads/2026/12/21133916/boston-dynamics-holidays-2026-video-spot-stretch-atlas-3.jpg",
            "source": "https://www.techeblog.com/boston-dynamics-holidays-2026-video-spot-stretch-atlas/",
            "label": "TechEBlog 剧照 · 三台机器同框",
            "alt": "Atlas、Stretch 和带礼物的 Spot 同场出现"
          }
        ],
        "brief": {
          "creator": "Boston Dynamics · Spot、Atlas、Stretch",
          "use": "一镜看懂四足机器怎样腾出前腿",
          "emotion": "四条腿只剩两条赶路，另外两条还得护着礼物",
          "feature": "原本着地的两条前腿抬起来托礼盒，身体直立，靠后腿往前挪。",
          "highlight": "把画面停在交接那一瞬。盒子的重量从前腿转到对方手里，Spot 还得站稳。",
          "reason": "手捧礼物走路，最怕对面还没接稳自己先松手。这次把盒子递出来的是只机器狗。",
          "questions": [
            "谁发出松开礼盒的指令？",
            "对面晚接一秒，Spot 能等多久？",
            "有没有从第一步到交接结束的连续侧拍？"
          ],
          "access": "官方节日表演可公开观看，片中动作是否向已有设备用户开放尚无说明。",
          "comparison": [
            [
              "送礼前",
              "后腿承重，前腿托着盒子。"
            ],
            [
              "递到手上",
              "看 Atlas 接盒时 Spot 怎样收回前腿。"
            ]
          ]
        }
      },
      {
        "id": "air-hockey-xander-1223",
        "category": "硬科技",
        "topic": "机器人操作",
        "robotDemo": true,
        "foundDate": "2026-12-23",
        "stage": "个人自制 · 真人对打",
        "eventDate": "2026-12-23 北京时间 · Xander Naumenko 发布长片",
        "title": "他花八个月，做了个气垫球对手",
        "fact": "Xander Naumenko 在气垫球桌上装了相机和会自己移动的击球器。花了八个月，他把这台机器摆到真人高手对面，拍下了交手过程。",
        "angle": "把 14 分 20 秒后的实战剪到开头。先跟着球看一回合，再倒回 36 秒，看看早期的击球器是什么样。",
        "limit": "作者称打赢过高手。片中选段没有独立赛果和完整胜率，不能按正式比赛报道。装置依赖改装球桌、外接相机和驱动机构。",
        "evidence": "作者长片、早期样机短片与公开项目记录",
        "heat": "北京时间 12 月 23 日发布 · 对战从 14 分 20 秒看",
        "links": [
          {
            "label": "直达真人对战 · 14:20",
            "url": "https://www.youtube.com/watch?v=AIaGzigoxgw&t=860s"
          },
          {
            "label": "作者完整原片",
            "url": "https://www.youtube.com/watch?v=AIaGzigoxgw"
          },
          {
            "label": "8 月样机短片",
            "url": "https://www.youtube.com/watch?v=ukQHRDf8z24"
          },
          {
            "label": "作者项目仓库",
            "url": "https://github.com/misprit7/airhockey"
          },
          {
            "label": "从模拟到球桌的失误记录",
            "url": "https://github.com/misprit7/airhockey/blob/main/SIM2REAL.md"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://i.ytimg.com/vi/AIaGzigoxgw/hqdefault.jpg",
            "source": "https://www.youtube.com/watch?v=AIaGzigoxgw",
            "label": "作者长片 · 14:20 起看真人对战",
            "alt": "人和装着活动眼睛的自动击球器隔桌对打",
            "embed": "https://www.youtube-nocookie.com/embed/AIaGzigoxgw"
          },
          {
            "kind": "image",
            "url": "https://i.ytimg.com/vi/ukQHRDf8z24/hqdefault.jpg",
            "source": "https://www.youtube.com/watch?v=ukQHRDf8z24",
            "label": "8 月原型 · 拿在手里的控制器",
            "alt": "早期球桌上方装着支架，作者在桌边操作手柄",
            "embed": "https://www.youtube-nocookie.com/embed/ukQHRDf8z24"
          },
          {
            "kind": "image",
            "url": "https://raw.githubusercontent.com/misprit7/airhockey/main/vision/calib/anchors_debug.png",
            "source": "https://github.com/misprit7/airhockey/blob/main/vision/calib/anchors_debug.png",
            "label": "相机视角 · 它怎样看清球桌",
            "alt": "俯拍的球桌上标出四个校准点，中央有一块强光反射"
          }
        ],
        "brief": {
          "creator": "Xander Naumenko · 自制气垫球机器人",
          "use": "对照样机和对战，看一个人怎么给自己做陪练",
          "emotion": "对面没人，刚打出去的球却被打回来了",
          "feature": "头顶相机追踪球和击球器，桌上的机构带着击球器横移、挡球和反击。",
          "highlight": "作者在调试记录里写到，相机会把球和击球器认反。球还没飞过来，机器先得认出自己在哪儿。",
          "reason": "小时候在游戏厅，没人陪就打不成气垫球。他干脆造了个能和高手过招的对手。",
          "questions": [
            "高手连着打同一个死角，机器会改打法吗？",
            "计入漏球、卡顿和重开，完整十局能赢几局？",
            "普通气垫球桌要改哪些地方，材料一共多少钱？"
          ],
          "access": "公开了项目资料和调试记录，需自行改桌、安装相机和驱动机构。未见成套售价。",
          "comparison": [
            [
              "8 月样机",
              "人站在桌边，还能看到手里的控制器。"
            ],
            [
              "12 月长片",
              "14 分 20 秒进入真人对阵环节。"
            ]
          ]
        }
      },
      {
        "id": "rai-g1-box-recovery-1223",
        "category": "硬科技",
        "topic": "机器人操作",
        "stage": "研究样机 · 真机与模拟对照",
        "robotDemo": true,
        "eventDate": "2026-12-22 RAI Institute 发布研究说明",
        "foundDate": "2026-12-23",
        "title": "箱子被打落，机器人自己捡回来",
        "fact": "RAI Institute 把同一套 HLO-AMP 控制器部署到 Unitree G1。原片里人把箱子推离机械手，机器人会重新走过去捡起再继续向目标走。研究还记录了 5 公斤和 7 公斤负载，8 公斤箱子目前无法稳定处理。",
        "angle": "第一镜先看箱子被推开，别急着说“机器人摔了”。等它自己走回去重新抓箱子，再切到 7 公斤测试。「被打乱以后，它还能不能把原来的任务接着做？」",
        "limit": "实验使用外部动作捕捉和已知箱体尺寸。7 公斤试验出现反复抬升和关节扭矩超限，8 公斤不能稳定完成，不能外推为工地已能替人搬运。",
        "evidence": "RAI Institute 研究说明与三段真机演示",
        "heat": "12 月 22 日发布 · Unitree G1 真机演示",
        "links": [
          {
            "label": "研究原文",
            "url": "https://rai-inst.com/resources/blog/teaching-humanoids-to-move-with-the-objects-they-carry/"
          },
          {
            "label": "被推开后重新抓取",
            "url": "https://rai-inst.com/wp-content/uploads/2026/12/vid-05-disturbance-recovery.mp4"
          },
          {
            "label": "大箱子测试",
            "url": "https://rai-inst.com/wp-content/uploads/2026/12/vid-06-large-box-1.mp4"
          },
          {
            "label": "连续搬运多个箱子",
            "url": "https://rai-inst.com/wp-content/uploads/2026/12/vid-07-sequence-of-objects.mp4"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://rai-inst.com/wp-content/uploads/2026/12/vid-05-disturbance-recovery.mp4",
            "source": "https://rai-inst.com/resources/blog/teaching-humanoids-to-move-with-the-objects-they-carry/",
            "label": "先看箱子被推开 · 它自己捡回来",
            "alt": "Unitree G1 抱着箱子，箱子被推开后机器人重新靠近并抓取"
          },
          {
            "kind": "video",
            "url": "https://rai-inst.com/wp-content/uploads/2026/12/vid-06-large-box-1.mp4",
            "source": "https://rai-inst.com/resources/blog/teaching-humanoids-to-move-with-the-objects-they-carry/",
            "label": "大箱子测试 · 看它怎么调姿态",
            "alt": "人形机器人抱着较大的箱子在室内移动"
          },
          {
            "kind": "video",
            "url": "https://rai-inst.com/wp-content/uploads/2026/12/vid-07-sequence-of-objects.mp4",
            "source": "https://rai-inst.com/resources/blog/teaching-humanoids-to-move-with-the-objects-they-carry/",
            "label": "连续搬运 · 不同箱子送到同一处",
            "alt": "同一台机器人先后把不同箱子送到同一个目标位置"
          },
          {
            "kind": "image",
            "url": "https://rai-inst.com/wp-content/uploads/2026/12/Screenshot-2026-12-21-at-11.12.33-AM_optim.jpg",
            "source": "https://rai-inst.com/resources/blog/teaching-humanoids-to-move-with-the-objects-they-carry/",
            "label": "研究现场图",
            "alt": "Unitree G1 在室内抱箱子行走"
          }
        ],
        "brief": {
          "creator": "RAI Institute",
          "use": "看机器人能不能把被打乱的搬运任务接着做，先对照它捡回箱子的动作。",
          "emotion": "箱子被推走后，它没有等人下新指令，自己走回去重抓。",
          "feature": "HLO-AMP 把走路、抓取和箱体接触放进同一个控制流程，再部署到 Unitree G1。",
          "highlight": "同一控制器处理 5 公斤和 7 公斤箱子，但 8 公斤已经不稳定。",
          "reason": "搬家时手里的纸箱滑了，得退回来再抱一次。这次能看清机器人怎样重新下手。",
          "questions": [
            "箱子掉地后，谁负责重新确认目标？",
            "外部动作捕捉拿掉后还能不能完成？",
            "7 公斤时反复抬升是偶发失败还是稳定上限？"
          ],
          "access": "研究演示，可看公开原片。没有家用版本、售价或实际工地交付信息。",
          "comparison": [
            [
              "真机",
              "5–7 公斤完成过测试，7 公斤需反复抬升"
            ],
            [
              "限制",
              "8 公斤箱子无法稳定处理，外部动作捕捉参与实验"
            ]
          ]
        }
      },
      {
        "id": "openai-piano-feedback-1223",
        "category": "硬科技",
        "topic": "机器人操作",
        "stage": "官方演示 · 受邀预览",
        "robotDemo": true,
        "eventDate": "2026-12-21 OpenAI Voyager 发布",
        "foundDate": "2026-12-23",
        "title": "机器人练琴，59个音从错12个到全对",
        "fact": "OpenAI 在 Voyager 页面展示机器人练习《糖梅仙子舞曲》。研究人员每轮给反馈，模型会先在模拟中测试不同手部动作，再回到钢琴尝试。官方称其中一段从 59 个音符错 12 个，不到 20 分钟后演示为 59 个全对。",
        "angle": "先听它弹错的那段，再看研究员给反馈。回到琴键时点出它刚才在模拟里练的是哪几个动作。",
        "limit": "这是 OpenAI 官方演示，反馈由研究人员给出，统计只针对一段 59 音符片段。GPT-Ada 是受邀企业预览，普通用户不能据此获得同样能力。",
        "evidence": "OpenAI Voyager 官方页面的机器人演示",
        "heat": "12 月 21 日发布 · 官方 69 秒钢琴原片",
        "links": [
          {
            "label": "OpenAI Voyager 原文",
            "url": "https://openai.com/index/voyager/"
          },
          {
            "label": "练琴原片 · 进入机器人一节播放",
            "url": "https://openai.com/index/voyager/#robotics"
          },
          {
            "label": "机器人取出花瓶视频",
            "url": "https://cdn.openai.com/mdx-assets/9d62293a-2c41-4545-882c-e572feccec50/3014934c-cb06-4faf-aeec-eea423690de4.f24258a2.mp4"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://cdn.openai.com/mdx-assets/9d62293a-2c41-4545-882c-e572feccec50/eebc0f3d-c3b8-4b03-b240-0cacbb8e18cc.9b8cd819.webp",
            "source": "https://openai.com/index/voyager/#robotics",
            "label": "练琴演示 · 点素材出处看 69 秒原片",
            "alt": "机器人在钢琴前练习舞曲"
          },
          {
            "kind": "video",
            "url": "https://cdn.openai.com/mdx-assets/9d62293a-2c41-4545-882c-e572feccec50/3014934c-cb06-4faf-aeec-eea423690de4.f24258a2.mp4",
            "source": "https://openai.com/index/voyager/",
            "label": "同页另一段 · 机器人把花瓶扶正",
            "alt": "双臂机器人从 3D 打印机取出倾斜花瓶，用另一只手调整后放下",
            "poster": "https://cdn.openai.com/mdx-assets/9d62293a-2c41-4545-882c-e572feccec50/5569c196-11f0-4bcf-b30b-838acc408a76.2af4ce51.webp"
          }
        ],
        "brief": {
          "creator": "OpenAI Voyager · GPT-Ada 官方演示",
          "use": "看 AI 机器人怎么把一次失败变成下一次动作，重点盯反馈前后同一小节。",
          "emotion": "它先错了 12 个音，研究员说完一句话，下一段就开始重新试。",
          "feature": "模型把反馈转成新的手部动作，先在模拟中试，再回到真实钢琴。",
          "highlight": "官方给出 59 音符片段从错 12 个到全对，时间不到 20 分钟。",
          "reason": "学琴的人都知道，最难熬的是同一小节反复弹。机器人得怎么练才能把这十二处改对？",
          "questions": [
            "研究员到底给了什么信息？",
            "换一首曲子还需要重新示范吗？",
            "花瓶动作能否在没有人为提醒时自己发现倾斜？"
          ],
          "access": "OpenAI Voyager 只向受邀企业预览开放，原片是官方研究演示。",
          "comparison": [
            [
              "钢琴片段",
              "59 个音符，错 12 个到官方称全对"
            ],
            [
              "过程",
              "研究员反馈 → 模拟试动作 → 回到真实钢琴"
            ]
          ]
        }
      },
      {
        "id": "worldlabs-martel-1223",
        "category": "创意演示",
        "topic": "3D 世界",
        "stage": "研究演示 · 浏览器样例",
        "robotDemo": false,
        "eventDate": "2026-12-21 World Labs 发布 Martel",
        "foundDate": "2026-12-23",
        "title": "一张图生成3D场景，走回去它还在",
        "fact": "World Labs 的 Martel 从一张图片或俯视图生成持久的 3D 世界，可输出高斯泼溅或带 PBR 材质的网格。官方展示约 10 米场景块，浏览器里转身返回时物体仍在原位，也支持局部编辑。",
        "angle": "第一镜从一张村庄俯视图切进街道，走过一栋房子再转身。「如果这是生成的，刚才那栋房子还会在原地吗？」随后把一条路局部改掉，看旁边街区有没有一起重做。",
        "limit": "这是 World Labs 研究演示，不等于普通用户已经能上传任意图片生成整座城市。官方没有给出整片场景的生成时间和普遍可用日期。",
        "evidence": "World Labs 官方 Martel 页面与浏览器演示素材",
        "heat": "12 月 21 日发布 · 官方视频与论文",
        "links": [
          {
            "label": "World Labs Martel 原文",
            "url": "https://worldlabs.ai/blog/martel"
          },
          {
            "label": "官方演示视频",
            "url": "https://wlt-ai-cdn.art/martel/assets/hero/261218/martel-hero.mp4"
          },
          {
            "label": "演示封面",
            "url": "https://wlt-ai-cdn.art/martel/assets/hero/261218/martel-hero-poster.jpg"
          },
          {
            "label": "技术报告",
            "url": "https://wlt-ai-cdn.art/martel/assets/tech-report/261221/martel.pdf"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://wlt-ai-cdn.art/martel/assets/hero/261218/martel-hero.mp4",
            "source": "https://worldlabs.ai/blog/martel",
            "label": "官方演示 · 走过街区再回头",
            "alt": "从一张俯视图生成可行走的 3D 村庄，镜头在街道中移动",
            "poster": "https://wlt-ai-cdn.art/martel/assets/hero/261218/martel-hero-poster.jpg"
          },
          {
            "kind": "image",
            "url": "https://worldlabs.ai/images/martel-og.jpg",
            "source": "https://worldlabs.ai/blog/martel",
            "label": "官方场景图",
            "alt": "World Labs Martel 生成的 3D 场景与街道"
          },
          {
            "kind": "image",
            "url": "https://wlt-ai-cdn.art/martel/assets/hero/261218/martel-hero-poster.jpg",
            "source": "https://worldlabs.ai/blog/martel",
            "label": "演示封面",
            "alt": "Martel 3D 世界浏览器演示"
          }
        ],
        "brief": {
          "creator": "World Labs · Martel 团队",
          "use": "先看它能不能把一张图变成可回到原处的空间，再谈 3D 资产生成。",
          "emotion": "最容易让人惊讶的是转身以后，刚才那栋房子还在原来的位置。",
          "feature": "Martel 从单张图或俯视图生成可探索的 3D 几何与外观，并允许局部编辑。",
          "highlight": "官方以约 10 米场景块演示，改一段路时其他区域可以保持原样。",
          "reason": "游戏、展览和空间设计都能看懂这个差别：一张好看的图，和一个走得回去的世界不是一回事。",
          "questions": [
            "局部重建会不会破坏相邻街区？",
            "换成自己的照片是否开放？",
            "高斯泼溅和网格输出哪一种更适合继续编辑？"
          ],
          "access": "官方研究页面可看浏览器样例与原片，普通用户上传和整座城市生成的开放范围未说明。",
          "comparison": [
            [
              "普通图片",
              "只能从一个固定视角看"
            ],
            [
              "Martel",
              "可在同一 3D 场景中走动并回到原位"
            ]
          ]
        }
      }
    ]
  },
  {
    "date": "2026-12-22",
    "summary": "机械臂拿真鼠标打游戏，再看机器狗用脚拧魔方、背上的手举杠铃和会扇翅膀的玩具马。",
    "items": [
      {
        "id": "eth-rubik-feet-1222",
        "category": "硬科技",
        "topic": "机器人操作",
        "stage": "真机实验 · 原片回看",
        "robotDemo": true,
        "eventDate": "2026-10-19 苏黎世联邦理工学院机器人系统实验室发布原片",
        "foundDate": "2026-12-22",
        "title": "这只机器狗用脚还原了魔方",
        "fact": "一只脚按住魔方，另一只脚把一层推过去。接着它把整个魔方翻个面，接着拧。苏黎世联邦理工学院团队用的是边长 40 厘米、重 4.6 公斤的三阶魔方。",
        "angle": "先放第一段第 1 至 3 秒，让观众盯住黄蓝交界处。「它有四条腿，可这一下，得腾出两只脚拧魔方。」再切第五段，看魔方被棍子推远后它怎么跟上。",
        "limit": "团队报告 3 次实机还原均未由人接管，每次约 8 至 9 分钟。59 秒全程剪辑混用原速和加速，单项短片未另标速度。论文未详述演示供电，不能外推到普通小魔方。",
        "evidence": "ETH Zürich 机器人系统实验室 · 项目实拍、论文和作者长片",
        "heat": "旧片回看 · 先找按住不动的那只脚。",
        "links": [
          {
            "label": "4 秒近景 · 两只脚怎么配合",
            "url": "https://leggedrobotics.github.io/rubik-skills/_astro/rotate-ccw-hero-web.BSHQu0Si.mp4"
          },
          {
            "label": "团队完整视频",
            "url": "https://www.youtube.com/watch?v=HFdRsFiE68c"
          },
          {
            "label": "实验室分动作原片",
            "url": "https://leggedrobotics.github.io/rubik-skills/"
          },
          {
            "label": "论文 · 尺寸和 3 次实机结果",
            "url": "https://arxiv.org/html/2610.24610v1"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://leggedrobotics.github.io/rubik-skills/_astro/rotate-ccw-hero-web.BSHQu0Si.mp4",
            "source": "https://leggedrobotics.github.io/rubik-skills/",
            "label": "先看 4 秒 · 两脚拧一层",
            "alt": "红色四足机器人靠住魔方，一只脚固定，另一只脚转动一层",
            "poster": "https://leggedrobotics.github.io/rubik-skills/_astro/rotate-ccw-hero-poster.-9c9H76M.jpg"
          },
          {
            "kind": "video",
            "url": "https://leggedrobotics.github.io/rubik-skills/_astro/full-solve-outdoor-web.CITWXAiA.mp4",
            "source": "https://leggedrobotics.github.io/rubik-skills/",
            "label": "还原过程 · 左下角标倍速",
            "alt": "户外混色魔方逐步复原，画面标出动作和播放速度",
            "poster": "https://leggedrobotics.github.io/rubik-skills/_astro/full-solve-outdoor-poster.DSuYdfq-.jpg"
          },
          {
            "kind": "video",
            "url": "https://leggedrobotics.github.io/rubik-skills/_astro/perception-scanning-web.D68Rs7sV.mp4",
            "source": "https://leggedrobotics.github.io/rubik-skills/",
            "label": "它怎么看见背面的颜色",
            "alt": "机身视角、颜色展开图和机器狗绕行画面同屏",
            "poster": "https://leggedrobotics.github.io/rubik-skills/_astro/perception-scanning-poster.Ck_sBlgl.jpg"
          },
          {
            "kind": "video",
            "url": "https://leggedrobotics.github.io/rubik-skills/_astro/flip-forward-hero-web.sfxTZiY6.mp4",
            "source": "https://leggedrobotics.github.io/rubik-skills/",
            "label": "整块翻面",
            "alt": "机器狗把魔方往前翻倒，换一面朝上",
            "poster": "https://leggedrobotics.github.io/rubik-skills/_astro/flip-forward-hero-poster.7_NRgec2.jpg"
          },
          {
            "kind": "video",
            "url": "https://leggedrobotics.github.io/rubik-skills/_astro/flip-forward-push-away.BPM7yBQt.mp4",
            "source": "https://leggedrobotics.github.io/rubik-skills/",
            "label": "有人把魔方推远了",
            "alt": "室内测试中一根杆子推开魔方，机器狗重新调整脚的位置",
            "poster": "https://leggedrobotics.github.io/rubik-skills/_astro/flip-forward-push-away-poster.BXCzCY-w.jpg"
          }
        ],
        "brief": {
          "creator": "ETH Zürich · Robotic Systems Lab，Lukas Amiet 等",
          "use": "一眼分清「翻动整块」和「只拧一层」。",
          "emotion": "手都没有，脚却比我拧得明白。",
          "feature": "机器狗先绕着魔方看颜色，翻出被挡住的面，拼出六面状态后再规划动作。",
          "highlight": "最难看清的是那只没动的脚。它得把其余部分按稳，另一只脚才推得动单独一层。",
          "reason": "手里有个魔方就能跟着试。先把它放桌上，手掌不许抓，只用两根手指一压一推，看能不能只转一层。",
          "questions": [
            "换成家里的小魔方，脚还有地方落吗？",
            "哪一步容易把已经对好的那层带歪？",
            "视频里有人推走魔方，和全程还原是同一次测试吗？"
          ],
          "access": "项目页可分段播放。实验使用 ANYmal-D 和大号魔方，另有干扰测试，各段拍摄条件不同。"
        }
      },
      {
        "id": "claude-gears-1222",
        "category": "创意演示",
        "eventDate": "2026-12-21 官方发布 Claude 3D Builds 测试版",
        "foundDate": "2026-12-22",
        "title": "跟AI聊出的玩具马，推一下就扇翅膀",
        "fact": "Anthropic 展示了一匹带翅膀的玩具马。把轮子往前一推，齿轮就带着四条腿和翅膀一起动。视频最后能看到做出来的实物。",
        "angle": "先放片尾约第 25 秒的桌面实物，再倒回开头看拆开的齿轮。「这匹马没装马达。你猜，它靠什么扇翅膀？」",
        "limit": "官方把这匹独角兽标为 Fable 5.2 的案例。视频混合屏幕模拟、零件排布和实物镜头。未独立打印，不能保证任意模型一次装配成功。",
        "evidence": "Anthropic 的 3D Builds 发布演示与使用说明",
        "heat": "已开放付费测试 · 打印机、材料和装配另算。",
        "links": [
          {
            "label": "官方玩具演示 · 约 28 秒",
            "url": "https://assets.claude.com/1c470a6abee452f8d39790ae297e46a03d5d1f11.mp4"
          },
          {
            "label": "案例与原提示词",
            "url": "https://claude.com/resources/articles/claude-3d-builds"
          },
          {
            "label": "入口、版本和文件要求",
            "url": "https://support.claude.com/en/articles/19151300"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://assets.claude.com/1c470a6abee452f8d39790ae297e46a03d5d1f11.mp4",
            "source": "https://claude.com/resources/articles/claude-3d-builds",
            "label": "从拆件到实物 · 片尾看桌面",
            "alt": "白色独角兽的齿轮和翅膀先在屏幕中运动，片尾出现实物"
          },
          {
            "kind": "image",
            "url": "https://assets.claude.com/5f8e43799282d455ccef48b076d757967e30734d.png",
            "source": "https://claude.com/resources/articles/claude-3d-builds",
            "label": "另一件作品 · 挂墙显示屏",
            "alt": "官方展示显示屏外壳、背部零件和应力模拟"
          }
        ],
        "brief": {
          "creator": "Anthropic · Claude 3D Builds",
          "use": "先在屏幕里推一推玩具，再决定值不值得打印。",
          "emotion": "看见翅膀扑起来，才明白轮子还管这件事。",
          "feature": "描述要做的东西、尺寸和手头工具，Claude 生成能旋转查看、修改、导出的三维设计。",
          "highlight": "同一件玩具可以先看齿轮咬合，再看零件怎样排在打印板上，最后对照实物。",
          "reason": "孩子想要一匹会跑的马。比一张好看的效果图更吸引人的是，手指推一下，翅膀和腿真的能一起动吗？",
          "questions": [
            "只有剪刀和纸板，可以改成哪种结构？",
            "如果轮子卡住，要重打整个玩具还是只换一个零件？"
          ],
          "access": "Pro、Max、Ultra 用户可在聊天里要求使用 3D Builds。需启用文件创建相关功能。官方建议优先用网页或桌面版。"
        }
      },
      {
        "id": "so101-mouse-aim-1222",
        "category": "硬科技",
        "topic": "机器人操作",
        "stage": "课堂实机 · 原片演示",
        "robotDemo": true,
        "eventDate": "2026-12-17 Yu Xiang 发布原片",
        "foundDate": "2026-12-22",
        "title": "机械臂拿真鼠标打游戏",
        "fact": "得州大学达拉斯分校机器人课的学生把一台约 200 美元的 SO-101 机械臂夹在桌边，装上 3D 打印鼠标夹具和按键指，用真鼠标玩瞄准训练。原片演示命中率 100%，每个目标约 629 毫秒，项目没有使用 AI。",
        "angle": "第一镜给出屏幕上的一个目标，接着让机械臂把真鼠标推过去并点击。「这不是软件自动点，桌边真的夹着一只机械臂。」随后切到它在目标边缘慢慢微调的画面。",
        "limit": "100% 命中依赖近像素级视觉和“不对齐就不点击”的规则，不能等同于人类游戏水平。课堂项目没有证明通用电脑操作，也不是已经上市的产品。",
        "evidence": "Yu Xiang 原始 X 视频 · Tom’s Hardware 12 月 21 日报道",
        "heat": "新补查原片 · 34 秒实机",
        "links": [
          {
            "label": "作者原始 X 帖与视频",
            "url": "https://x.com/YuXiang_IRVL/status/2133701448357859748"
          },
          {
            "label": "34 秒直接视频",
            "url": "https://video.twimg.com/amplify_video/2133701293306757120/vid/avc1/1280x720/v7hzKxZ2GMkeNq2w.mp4"
          },
          {
            "label": "Tom’s Hardware 报道",
            "url": "https://www.tomshardware.com/tech-industry/robotics/students-make-a-robotic-arm-control-a-mouse-to-play-an-aim-trainer-open-source-so-101-hits-100-percent-accuracy-and-beats-its-creators-without-ai"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://video.twimg.com/amplify_video/2133701293306757120/vid/avc1/1280x720/v7hzKxZ2GMkeNq2w.mp4",
            "source": "https://x.com/YuXiang_IRVL/status/2133701448357859748",
            "label": "34 秒原片 · 机械臂真的在点鼠标",
            "alt": "桌边夹着机械臂，末端夹具推动鼠标并点击屏幕目标",
            "poster": "https://pbs.twimg.com/amplify_video_thumb/2133701293306757120/img/gNigBJsScmPaevQk.jpg"
          },
          {
            "kind": "image",
            "url": "https://pbs.twimg.com/amplify_video_thumb/2133701293306757120/img/gNigBJsScmPaevQk.jpg",
            "source": "https://x.com/YuXiang_IRVL/status/2133701448357859748",
            "label": "原片封面 · 目标和鼠标夹具",
            "alt": "机械臂末端装有按键指，屏幕上显示瞄准目标"
          },
          {
            "kind": "image",
            "url": "https://cdn.mos.cms.futurecdn.net/QzY8rLYpvoKamDXiUqK5T5-2034-80.jpg",
            "source": "https://www.tomshardware.com/tech-industry/robotics/students-make-a-robotic-arm-control-a-mouse-to-play-an-aim-trainer-open-source-so-101-hits-100-percent-accuracy-and-beats-its-creators-without-ai",
            "label": "报道配图 · SO-101 桌面演示",
            "alt": "桌面上的小型机械臂和鼠标夹具演示"
          }
        ],
        "brief": {
          "creator": "得州大学达拉斯分校机器人课学生 · Yu Xiang",
          "use": "把“AI 会操作电脑”变成看得见的物理动作，先看机器人能不能真的推动鼠标。",
          "emotion": "最意外的不是它能命中，而是每次点击前都要慢慢把鼠标对准。",
          "feature": "SO-101 机械臂夹住鼠标，摄像头找目标，末端手指按下左键。",
          "highlight": "100% 命中不等于打得快。每个目标约 629 毫秒，准确率来自不对齐就不点击的规则。",
          "reason": "观众能一眼看懂软件操作和物理机器人之间的差别，也能拿自己的鼠标做一次对照。",
          "questions": [
            "把“不对齐不点击”关掉，命中率会掉多少？",
            "换成办公软件里的拖拽和多窗口，它还能稳定完成吗？",
            "机械臂的速度瓶颈在视觉、移动还是按键？"
          ],
          "access": "约 200 美元的课堂开源项目，完整代码和材料清单以作者页面为准。课堂演示没有产品交付承诺。",
          "comparison": [
            [
              "机器人",
              "100% 命中 · 平均约 629 毫秒"
            ],
            [
              "人类队员",
              "报道只给相对排名，熟练玩家的速度更快"
            ]
          ]
        }
      },
      {
        "id": "kyon-lift-1222",
        "category": "硬科技",
        "topic": "机器人操作",
        "stage": "研究样机 · 实验室与山地测试",
        "robotDemo": true,
        "eventDate": "2026-12-14 意大利技术研究院发布，12 月 21 日中文报道跟进",
        "foundDate": "2026-12-22",
        "title": "机器狗背上长了两只手，能举杠铃了",
        "fact": "四条腿都踩在地上，Kyon 从背上伸出两只机械臂，夹住杠铃再往上抬。意大利技术研究院称，实验室里这根杠铃重 15 公斤，被举到离地 1.2 米。",
        "angle": "先看试验长片 6 分 52 秒到 7 分 03 秒。先别说多重，等镜头从夹爪切回全身再问一句「刚才举杠铃的那双手，长在哪儿？」",
        "limit": "山坡上背的是 10 公斤，举 15 公斤杠铃是另一场室内试验。画面出现操作平板，团队没有逐镜交代遥控、供电或倍速。短片有剪辑，尚无独自完成救援的证据。",
        "heat": "本轮沿中文报道追到研究院原片，首发在上周。",
        "evidence": "意大利技术研究院 IIT · HHCM 实验室说明及研究院提供给 ANSA 的测试画面",
        "links": [
          {
            "label": "举杠铃 · 从 6 分 52 秒看",
            "url": "https://vs.ansa.it/sito/video_mp4_export/7de5590ba9d9f9cf93d3692ad71b42e8.mp4#t=412"
          },
          {
            "label": "IIT 作者原片",
            "url": "https://www.youtube.com/watch?v=cQknnWcvPKI"
          },
          {
            "label": "研究院测试说明",
            "url": "https://opentalk.iit.it/en/kyon-the-italian-institute-of-technologys-new-modular-quadruped-robot-for-emergency-response/"
          },
          {
            "label": "ANSA 收录的 IIT 试验长片",
            "url": "https://videoembed.ansa.it/canale_scienza/multimedia/videogallery/2026/12/14/i-test-di-kyon-sui-monti-di-genova-e-in-laboratorio-fonte-iit_6e39f682-8dd1-4384-8b2e-fdfacebeda33.html"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://vs.ansa.it/sito/video_mp4_export/7de5590ba9d9f9cf93d3692ad71b42e8.mp4#t=412",
            "source": "https://videoembed.ansa.it/canale_scienza/multimedia/videogallery/2026/12/14/i-test-di-kyon-sui-monti-di-genova-e-in-laboratorio-fonte-iit_6e39f682-8dd1-4384-8b2e-fdfacebeda33.html",
            "label": "举杠铃 · 06:52 起",
            "alt": "机械臂夹住杠铃杆举起，随后切至四条腿站稳的全景",
            "poster": "https://videoembed.ansa.it/webimages/img_1129x635/2026/12/14/7de5590ba9d9f9cf93d3692ad71b42e8.jpg"
          },
          {
            "kind": "image",
            "url": "https://i.ytimg.com/vi/cQknnWcvPKI/hqdefault.jpg",
            "source": "https://www.youtube.com/watch?v=cQknnWcvPKI",
            "label": "研究院短片 · 双臂折在背上",
            "alt": "研究院横版短片封面展示机器狗侧面和收起的双臂",
            "embed": "https://www.youtube-nocookie.com/embed/cQknnWcvPKI"
          },
          {
            "kind": "video",
            "url": "https://vs.ansa.it/sito/video_mp4_export/7de5590ba9d9f9cf93d3692ad71b42e8.mp4#t=262,318",
            "source": "https://videoembed.ansa.it/canale_scienza/multimedia/videogallery/2026/12/14/i-test-di-kyon-sui-monti-di-genova-e-in-laboratorio-fonte-iit_6e39f682-8dd1-4384-8b2e-fdfacebeda33.html",
            "label": "换脚 · 人工装上轮子",
            "alt": "技术人员更换小腿组件，机器人随后以轮式形态移动"
          },
          {
            "kind": "video",
            "url": "https://vs.ansa.it/sito/video_mp4_export/7de5590ba9d9f9cf93d3692ad71b42e8.mp4#t=201,254",
            "source": "https://videoembed.ansa.it/canale_scienza/multimedia/videogallery/2026/12/14/i-test-di-kyon-sui-monti-di-genova-e-in-laboratorio-fonte-iit_6e39f682-8dd1-4384-8b2e-fdfacebeda33.html",
            "label": "山路 · 背上固定白色负载",
            "alt": "工作人员把白色负载固定在机器人背部，随后拍摄山间行走"
          }
        ],
        "brief": {
          "creator": "意大利技术研究院 IIT · HHCM 实验室",
          "use": "在碎石坡上，四条腿负责站稳，背上的手还能腾出来搬东西。",
          "emotion": "以为它要抬前腿，结果四只脚都没离地。",
          "feature": "Kyon 的两只机械臂能向后折起来。腿下端可以由人拆换，换成轮子后能在地面滚动。",
          "highlight": "杠铃离地时，抓杆和支撑身体各有一套肢体。把画面停在 6 分 59 秒附近，能同时看到杠铃和四条腿。",
          "reason": "想象一下，快递到了门口，一只机器狗怎么一边站稳一边把箱子放下？先看它如何把杠铃从地上抬起来。",
          "questions": [
            "两臂伸远后，还能提起同样的重量吗？",
            "山路和室内搬运，哪些动作需要人指挥？"
          ],
          "access": "研究平台已做山地和室内测试。长片为 IIT 供片、ANSA 刊载，三个时间段可分别点开，转载另核授权。",
          "comparison": [
            [
              "室内",
              "双臂举 15 公斤杠铃至 1.2 米"
            ],
            [
              "户外",
              "背负 10 公斤走山路"
            ]
          ]
        }
      },
      {
        "id": "cambridge-third-thumb-1222",
        "category": "硬科技",
        "topic": "可穿戴设备",
        "stage": "人体研究 · 新论文与早期演示",
        "robotDemo": true,
        "eventDate": "2026-12-21 论文发表，装置操作视频发布于 2024-05-29",
        "foundDate": "2026-12-22",
        "title": "多装一根拇指，蒙着眼也能分软硬",
        "fact": "剑桥大学团队给人的小指旁边装了一根机械拇指。22 名参加材料辨别试验的人蒙着眼，通过装置传到手上的细微信号，能分辨材料软硬和表面粗糙程度。",
        "angle": "第一镜一只手拿着两半橙子，再切论文图 1。问一句「这根手指连触觉传感器都没装，闭上眼怎么知道碰到的是硬的还是软的？」",
        "limit": "能辨认来自手部接触的间接线索。22 人参加的是材料辨别实验，另有不同分组和一周训练。旧视频与橙子照片用于说明装置，不是这次蒙眼实验录像。",
        "evidence": "Lucy Dowdall 等发表于 Nature Communications 的论文及剑桥大学实物演示",
        "heat": "本次新增的是触觉研究，装置已有多年历史。",
        "links": [
          {
            "label": "12 月 21 日研究说明",
            "url": "https://www.cam.ac.uk/research/news/brain-adapts-to-robotic-third-thumb-almost-instantly-study-finds"
          },
          {
            "label": "论文图 1 与实验方法",
            "url": "https://www.nature.com/articles/s41467-026-79436-2"
          },
          {
            "label": "剑桥大学早期原片",
            "url": "https://www.youtube.com/watch?v=UI-t21QcXM4"
          },
          {
            "label": "早期实物图",
            "url": "https://www.cam.ac.uk/stories/third-thumb"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://www.cam.ac.uk/sites/default/files/shorthand/stories/MFqtID01gR/2026-03-13T09%3A17%3A55.266Z/assets/uqFPX029iZ/third_thumb_2024_11-land-2560x1440.jpg",
            "source": "https://www.cam.ac.uk/stories/third-thumb",
            "label": "一只手托住两半橙子",
            "alt": "机械指与手掌托住半个橙子，手指拿起另半个"
          },
          {
            "kind": "image",
            "url": "https://www.cam.ac.uk/sites/default/files/styles/content-885x432/public/2026-12/THIRD_THUMB_2024_2%20dp.jpg.webp?h=8af6b9d0&itok=hcmq0kmd",
            "source": "https://www.cam.ac.uk/research/news/brain-adapts-to-robotic-third-thumb-almost-instantly-study-finds",
            "label": "装在小指这一侧",
            "alt": "不同手型佩戴橙色固定带和机械指的示意照片"
          },
          {
            "kind": "image",
            "url": "https://www.cam.ac.uk/sites/default/files/shorthand/stories/MFqtID01gR/2026-03-13T09%3A17%3A55.266Z/assets/4hjqsIHVTe/third_thumb_2024_9-land-2560x1440.jpg",
            "source": "https://www.cam.ac.uk/stories/third-thumb",
            "label": "提着网袋还能拿水果",
            "alt": "机械指勾住一袋柠檬，原来的手指握着切开的柠檬"
          },
          {
            "kind": "image",
            "url": "https://i.ytimg.com/vi/UI-t21QcXM4/hqdefault.jpg",
            "source": "https://www.youtube.com/watch?v=UI-t21QcXM4",
            "label": "剑桥大学演示 · 2024 年",
            "alt": "剑桥大学在展会测试额外拇指的早期视频",
            "embed": "https://www.youtube-nocookie.com/embed/UI-t21QcXM4"
          }
        ],
        "brief": {
          "creator": "剑桥大学团队 · 装置设计 Dani Clode",
          "use": "同一只手勾着购物袋，还能腾出手指拿东西。",
          "emotion": "脚趾管动作，手掌竟然还能收到触感。",
          "feature": "机械指装在手掌外侧，脚下的压力传感器控制它的动作。",
          "highlight": "机械指上没有触觉传感器，碰到东西时，接触产生的变化会传到佩戴者的手。",
          "reason": "戴着戒指磕到桌边，你也能感觉到那一下。研究人员把问题往前推了一步，人能靠这点线索分清两种材料吗？",
          "questions": [
            "戴上当天能做到什么，练一周后又改变了什么？",
            "触感来自手上哪个接触位置？"
          ],
          "access": "研究装置。论文和早期演示可公开查看，尚无家用售价和交付信息。"
        }
      }
    ]
  },
  {
    "date": "2026-12-21",
    "summary": "还没轮到熊猫，机器人先松了手。另看悬在卧室里的机械爪和放假要寄养的电子宠物。",
    "items": [
      {
        "id": "walker-c1-panda-1221",
        "category": "硬科技",
        "topic": "机器人操作",
        "robotDemo": true,
        "stage": "实验室真机 · 按顺序收物件",
        "eventDate": "2026-12-11 论文首版，12 月 15 日修订，官网短片未单列首发时间",
        "foundDate": "2026-12-21",
        "title": "还没轮到熊猫，机器人又松手了",
        "fact": "桌上三样东西，先放黄色玩具，再放红袋子，最后才是熊猫。优必选 Walker C1 放好第一件，手却先抓住了熊猫。它松开手，转去拿红袋子，后来才把熊猫放进托盘。",
        "angle": "从原片第 28 秒切入，先问「下一件该拿红袋子，它怎么抓住熊猫了？」第 36 至 41 秒，手从熊猫移到袋子上。开头可用图 17 的第一格交代顺序。",
        "limit": "这是实验室桌面任务。论文报告由控制系统核对顺序并纠正动作，失败后由操作员重置场景。原片标注保留原播放顺序和时序，未交代供电方式。实验结果不能推算到日常家务。",
        "heat": "按顺序放三件，10 次成功 3 次，其中 2 次是出错后改回来的。",
        "evidence": "优必选 Thinker 团队实拍 · 论文第 4.4.1 节、表 11 与图 17",
        "links": [
          {
            "label": "原片 · 从第 28 秒看",
            "url": "https://thinkercosmos.ubtrobot.com/thinker-rsi/assets/rsi-physical-robot-full.mp4?v=2#t=28"
          },
          {
            "label": "团队项目页 · 真机与模拟分列",
            "url": "https://thinkercosmos.ubtrobot.com/thinker-rsi/"
          },
          {
            "label": "论文 · 表 11 与图 17",
            "url": "https://arxiv.org/html/2612.18668v3#S4.SS4.SSS1"
          },
          {
            "label": "论文首发及修订时间",
            "url": "https://arxiv.org/abs/2612.18668"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://thinkercosmos.ubtrobot.com/thinker-rsi/assets/rsi-physical-robot-full.mp4?v=2",
            "poster": "https://thinkercosmos.ubtrobot.com/thinker-rsi/assets/rsi-physical-robot-full-poster.jpg?v=2",
            "label": "真机原片 · 00:28 看熊猫",
            "source": "https://thinkercosmos.ubtrobot.com/thinker-rsi/",
            "alt": "外部相机拍下 Walker C1 抓住熊猫后松手，转而拿走红袋子"
          },
          {
            "kind": "image",
            "url": "https://thinkercosmos.ubtrobot.com/thinker-rsi/assets/paper-figures/figure-17.webp?v=fig20261214",
            "label": "放大看顺序 · 中间一排",
            "alt": "九格连拍中，机器人提前抓到熊猫，随后改拿红袋子，最后再放熊猫",
            "source": "https://thinkercosmos.ubtrobot.com/thinker-rsi/"
          },
          {
            "kind": "image",
            "url": "https://thinkercosmos.ubtrobot.com/thinker-rsi/assets/paper-figures/figure-16.webp?v=fig20261214",
            "label": "另一轮 · 白色玩具拿错了",
            "alt": "指定黄色玩具，手却先抓到白色玩具，在搬走之前又放开",
            "source": "https://thinkercosmos.ubtrobot.com/thinker-rsi/"
          },
          {
            "kind": "image",
            "url": "https://thinkercosmos.ubtrobot.com/thinker-rsi/assets/paper-figures/figure-15.webp?v=fig20261214",
            "label": "另一轮 · 托盘里已经有东西",
            "alt": "上下两组对照展示放入玩具时碰到方块和选空位避开方块的区别",
            "source": "https://thinkercosmos.ubtrobot.com/thinker-rsi/"
          }
        ],
        "brief": {
          "creator": "优必选 Thinker 团队 · Walker C1",
          "use": "收玩具时，哪件先放、哪件留到最后，可以分开检查。",
          "emotion": "手都合上了，熊猫却得再等一轮。",
          "feature": "给机器人规定三件物品的收拾顺序。每次抓完，系统再看手里拿了什么、下一件轮到谁、托盘还剩哪块空位。",
          "highlight": "对照组 10 次都没按要求完成。加上核对和纠错后，10 次里有 1 次直接成功，另有 2 次中途改对。",
          "reason": "同样是把三件玩具收起来，一旦规定了先后，抓得稳也可能拿错。盯住它抓熊猫的手，看它会不会把这一步做完。",
          "questions": [
            "把红袋子压在熊猫下面，它还会按原顺序拿吗？",
            "剩下 7 次卡在认错、没抓牢，还是放下时碰倒了别的东西？",
            "如果人临时改了顺序，机器人会停在哪一步？"
          ],
          "access": "团队公开了 2 分 24 秒真机视频和分步图。论文只报告受控实验，未提供这套收纳功能的家用试用入口或价格。",
          "comparison": [
            [
              "三件按序放",
              "10 次成功 3 次，其中 2 次中途纠错"
            ],
            [
              "三类任务合计",
              "50 次成功 22 次，含指定物品抓取和往已有物品的托盘里放东西"
            ]
          ]
        }
      },
      {
        "id": "tendling-sitter-1221",
        "category": "创意演示",
        "eventDate": "2026-12-21 北京时间在 Show HN 展示",
        "foundDate": "2026-12-21",
        "title": "AI聊天框里，养了只会饿死的宠物",
        "evidence": "Tendling 官方玩法、帮助页与纪念花园",
        "heat": "新项目 · 先看寄养规则，暂未见公开纪念个案。",
        "fact": "Tendling 把电子宠物放进聊天里。关掉对话，它还会饿。按作者的规则，整整三天无人照顾，它就会永久死去。",
        "angle": "第一镜放一张三天假期的日历，切到宠物头像。正要关电脑，先问一句「我出门三天，能帮我照看它吗？」再把官方寄养期限圈出来。",
        "limit": "第三方游戏，需兼容的助手和授权。核到玩法说明，未做三天离线实测。纪念花园只列自愿公开的个案，核查时为空。",
        "links": [
          {
            "label": "像素宠物与玩法",
            "url": "https://tendling.pet/"
          },
          {
            "label": "如何寄养和接回",
            "url": "https://tendling.pet/help"
          },
          {
            "label": "纪念花园",
            "url": "https://tendling.pet/garden"
          },
          {
            "label": "隐私说明",
            "url": "https://tendling.pet/privacy"
          },
          {
            "label": "作者展示帖",
            "url": "https://news.ycombinator.com/item?id=50981038"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://tendling.pet/og.png",
            "source": "https://tendling.pet/",
            "label": "官方像素宠物",
            "alt": "米色背景上的棕色方形小宠物"
          }
        ],
        "brief": {
          "creator": "Tendling · Eremoterra 团队",
          "use": "要出远门，可以先安排寄养，回来再接走。",
          "emotion": "想放三天假，突然想起聊天框里还有一张嘴等着吃饭。",
          "feature": "在兼容的聊天助手里用文字喂食、陪玩。宠物的状态跟着现实时间走。",
          "highlight": "聊天结束后游戏照常计时。它死后会留下纪念页，下一只可以延续它的家系。",
          "reason": "每天回来是因为喜欢它，还是担心它出事？同一条规则能把陪伴变成牵挂，也能变成负担。",
          "questions": [
            "换个助手还能接回原来那只吗？",
            "度假忘了寄养，有没有补救机会？"
          ],
          "access": "基础玩法免费，额外肖像收费。入口由第三方提供，须先核对账户是否支持连接及授权范围。",
          "comparison": [
            [
              "无人照看",
              "连续三天可能失去这只宠物"
            ],
            [
              "提前寄养",
              "可托管 1 至 7 天，也能提前接回"
            ]
          ]
        }
      },
      {
        "id": "stringman-bedroom-1221",
        "category": "硬科技",
        "topic": "机器人操作",
        "stage": "实机回看 · 有组装版在售",
        "robotDemo": true,
        "foundDate": "2026-12-21",
        "eventDate": "2026-06-12 作者公开长片，官网分段演示未标首发日",
        "title": "他把卧室改成了抓娃娃机",
        "fact": "一只机械爪从卧室上方垂下来，夹住皱成一团的毯子，越提越高。换个镜头，它还能转动手腕，夹起地上的白色长条物件。",
        "angle": "先放《提毯子》第 3 至 10 秒，等毯子竖起来再切卧室全景。沿绳子往上找，屋角藏着两组卷线的电机。",
        "limit": "团队支持手柄遥控和模型控制，提毯短片未标明用了哪种、是否原速。玩具房俯拍标了 50 倍速。抓起来只算一步，片段没证明能独立分拣、叠好或整屋收完。",
        "evidence": "Neufangled Robotics 实拍与 Over Engineer 作者长片",
        "heat": "旧片回看 · 这次看地上没路时，它怎么绕开一地杂物。",
        "links": [
          {
            "label": "提毯子原片 · 约15秒",
            "url": "https://storage.googleapis.com/nf-site-assets-prod-a/assets/blanket_lift.mp4"
          },
          {
            "label": "作者长片 · 成功与失误",
            "url": "https://www.youtube.com/watch?v=vsL1EHt5iBY"
          },
          {
            "label": "官方演示合集",
            "url": "https://neufangled.com/"
          },
          {
            "label": "售价、安装与供电",
            "url": "https://neufangled.com/stringman"
          },
          {
            "label": "作者安装视频",
            "url": "https://www.youtube.com/watch?v=xKR68cfg3PQ"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://storage.googleapis.com/nf-site-assets-prod-a/assets/web_hero_timelapse.mp4",
            "source": "https://neufangled.com/",
            "label": "卧室全景 · 加速剪辑",
            "alt": "地上有衣物和篮子，镜头切到上方的卷线机构",
            "poster": "https://storage.googleapis.com/nf-site-assets-prod-a/assets/web_hero_timelapse_poster.webp"
          },
          {
            "kind": "video",
            "url": "https://storage.googleapis.com/nf-site-assets-prod-a/assets/blanket_lift.mp4",
            "source": "https://neufangled.com/",
            "label": "提毯子 · 从第3秒看",
            "alt": "橙色夹爪在地毯上夹起一大团花毯子"
          },
          {
            "kind": "video",
            "url": "https://storage.googleapis.com/nf-site-assets-prod-a/assets/wrist.mp4",
            "source": "https://neufangled.com/",
            "label": "夹起长条物件",
            "alt": "另一段近景中，蓝色夹爪调整方向抓住白色长条物件"
          },
          {
            "kind": "video",
            "url": "https://storage.googleapis.com/nf-site-assets-prod-a/assets/reach.mp4",
            "source": "https://neufangled.com/",
            "label": "玩具房俯拍 · 50倍速",
            "alt": "从上往下看，满地玩具之间空出了一块地方"
          },
          {
            "kind": "video",
            "url": "https://storage.googleapis.com/nf-site-assets-prod-a/assets/cancel_swing.mp4",
            "source": "https://neufangled.com/",
            "label": "看它怎么止摆",
            "alt": "柜子前的夹爪左右摆动，然后逐渐稳住"
          },
          {
            "kind": "image",
            "url": "https://storage.googleapis.com/nf-site-assets-prod-a/assets/stringman-laid-out.webp",
            "source": "https://neufangled.com/stringman",
            "label": "装进屋里要哪些零件",
            "alt": "Stringman 组装版各部件平铺展示"
          }
        ],
        "brief": {
          "creator": "Neufangled Robotics · Stringman",
          "use": "玩具和衣服散了一地，地面小车进不去，悬在空中的爪子还能直接够到。",
          "emotion": "小时候花钱抓娃娃，长大了想用它抓地上的脏衣服。",
          "feature": "四根绳子从屋角拉住一只夹爪。绳子一收一放，爪子就能在房间里横移、升降。",
          "highlight": "搬一大团软毯子时，出力的电机都留在墙角。爪子底下用不着留一条路。",
          "reason": "地上最乱、最不想弯腰的那一刻，正是这只爪子最有用的时候。再看它怎么避开床沿和人，才知道自家能不能装。",
          "questions": [
            "袜子压在床底下，夹爪还能伸进去吗？",
            "一把抓起两件衣服时，谁来决定往哪个篮子放？",
            "玩具房原速收一件要多久，中途人接管了几次？"
          ],
          "access": "组装版官网标价 965 美元，另需电脑、安装和校准。两处锚点要接电，夹爪由绳线供电。运费另核。"
        }
      }
    ]
  },
  {
    "date": "2026-12-20",
    "summary": "键盘敲出来的手写字、关灯的圣诞树和三种站台配乐。",
    "items": [
      {
        "id": "dec20-ductus",
        "category": "硬科技",
        "eventDate": "2026 年 12 月 17 日建项，19 日获报道",
        "foundDate": "2026-12-20",
        "title": "你敲键盘，它用你的笔迹写字",
        "fact": "Daniel 的 Ductus 先让人用数位板抄几句话，记录笔怎么走。模型学完后，小机器夹着真笔在纸上写，还用另一个网络回读，筛掉难认的结果。",
        "angle": "第一镜只露出纸上的字。第二镜拉远，露出笔架。最后把作者的数位板输入和纸上输出并排。",
        "limit": "作者展示的是个人英文笔迹。中文效果和他人辨认率还没有验证。拍摄只用本人或经同意的样本。",
        "links": [
          {
            "label": "Ductus 作者制作笔记",
            "url": "https://hackaday.io/project/207811-ductus-a-plotter-that-writes-in-your-handwriting"
          },
          {
            "label": "Ductus 作者制作视频",
            "url": "https://www.youtube.com/watch?v=v86EWbRuMEo"
          },
          {
            "label": "Hackaday 项目报道",
            "url": "https://hackaday.com/2026/12/19/neural-net-gives-plotter-personalized-penmanship/"
          }
        ],
        "evidence": "Ductus 作者制作笔记",
        "heat": "按演示和证据选入，未核实互动增速。",
        "robotDemo": true,
        "topic": "创客硬件",
        "stage": "个人开源样机",
        "media": [
          {
            "kind": "image",
            "url": "https://cdn.hackaday.io/images/9452591797491537688.jpg",
            "source": "https://hackaday.io/project/207811-ductus-a-plotter-that-writes-in-your-handwriting",
            "label": "落笔实拍",
            "alt": "俯拍绘图机夹住真笔，在纸上逐行书写"
          },
          {
            "kind": "image",
            "url": "https://cdn.hackaday.io/images/8852891797491548395.png",
            "source": "https://hackaday.io/project/207811-ductus-a-plotter-that-writes-in-your-handwriting",
            "label": "英文笔迹样本",
            "alt": "英文笔迹样本"
          },
          {
            "kind": "image",
            "url": "https://cdn.hackaday.io/images/6928501797491567444.jpg",
            "source": "https://hackaday.io/project/207811-ductus-a-plotter-that-writes-in-your-handwriting",
            "label": "同一支笔画树枝",
            "alt": "同一支笔画树枝"
          },
          {
            "kind": "image",
            "url": "https://cdn.hackaday.io/images/568481797491517080.jpg",
            "source": "https://hackaday.io/project/207811-ductus-a-plotter-that-writes-in-your-handwriting",
            "label": "控制板细节",
            "alt": "控制板细节"
          },
          {
            "kind": "image",
            "url": "https://cdn.hackaday.io/images/647591797491499207.jpg",
            "source": "https://www.youtube.com/watch?v=v86EWbRuMEo",
            "label": "作者制作视频",
            "alt": "Ductus 写字机的制作视频封面",
            "embed": "https://www.youtube-nocookie.com/embed/v86EWbRuMEo"
          }
        ],
        "brief": {
          "use": "实用",
          "emotion": "惊讶",
          "feature": "先在数位板上抄几句话，再用键盘打字。Ductus 夹着一支真笔，照着你的书写习惯在纸上落笔。",
          "highlight": "普通字体里的同一个字母像盖章。这里学的是笔怎么走，写完还会让另一个模型回读，筛掉难辨认的结果。",
          "reason": "如果你收到一张熟悉笔迹的生日卡，你会以为对方亲手写的吗？先给观众看字，再把镜头拉到笔杆上。看见握笔的是机器，才是这一条的反差。",
          "questions": [
            "把本人和机器写的同一句话混在一起，朋友分得出来吗？",
            "换成中文连笔字，还能认出来吗？"
          ],
          "access": "作者公开模型、控制程序和电路板资料。复现需要数位板、绘图机和自己的笔迹样本。没有核实成品售价或国内购买渠道。",
          "creator": "Daniel · Ductus"
        }
      },
      {
        "id": "dec20-grinchybox",
        "category": "硬科技",
        "topic": "趣味机械",
        "stage": "个人改装实拍",
        "robotDemo": true,
        "evidence": "Ben Emmett 的改装记录及两段动图",
        "eventDate": "2026 年 12 月 13 日作者发布，19 日获报道",
        "foundDate": "2026-12-20",
        "title": "你刚点亮圣诞树，盒子就伸手关灯",
        "fact": "Ben Emmett 从旧货店买来一个会把开关拨回去的机关盒，在盒盖加上小树，把灯串接到开关上。人一拨，树就亮。盒子伸手把开关拨回去，灯又灭了。",
        "angle": "开头别说话，开关和灯同框，完整放完一轮。第二遍等机关手伸出来，再切到没改装的旧盒。",
        "limit": "这是开关联动的小机关。不能解读成 AI 识别人的动作。",
        "heat": "节日前回看作者作品，未核实互动增速。",
        "links": [
          {
            "label": "Ben Emmett 原作与接线记录",
            "url": "https://benjemmett.com/archives/1441"
          },
          {
            "label": "作者完整动图",
            "url": "https://benjemmett.com/wp-content/uploads/2026/12/med_crop.gif"
          },
          {
            "label": "Hackaday 12 月 19 日报道",
            "url": "https://hackaday.com/2026/12/19/useless-box-finds-its-purpose-as-xmas-decor/"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://benjemmett.com/wp-content/uploads/2026/12/med_crop.gif",
            "source": "https://benjemmett.com/archives/1441",
            "alt": "开灯后自动伸出机关手关闭圣诞灯的盒子",
            "label": "开灯与关灯动图"
          },
          {
            "kind": "image",
            "url": "https://benjemmett.com/wp-content/uploads/2026/12/IMG_1923.jpeg",
            "source": "https://benjemmett.com/archives/1441",
            "label": "改装前的旧盒",
            "alt": "改装前的旧盒"
          },
          {
            "kind": "image",
            "url": "https://benjemmett.com/wp-content/uploads/2026/12/IMG_2018-1.jpeg",
            "source": "https://benjemmett.com/archives/1441",
            "label": "机关手贴纸",
            "alt": "机关手贴纸"
          },
          {
            "kind": "image",
            "url": "https://benjemmett.com/wp-content/uploads/2026/12/lights_2.jpeg",
            "source": "https://benjemmett.com/archives/1441",
            "label": "盒内接线",
            "alt": "盒内接线"
          },
          {
            "kind": "image",
            "url": "https://benjemmett.com/wp-content/uploads/2026/12/image-1.png",
            "source": "https://benjemmett.com/archives/1441",
            "label": "装好灯串",
            "alt": "装好灯串"
          }
        ],
        "brief": {
          "use": "",
          "emotion": "好笑",
          "feature": "Ben 在旧货店淘来的机关盒上装了一棵小树。你拨动开关，灯亮起来，盒盖底下随即伸出一只手把开关拨回去。",
          "highlight": "整棵树只给你亮那么一下。最难调的竟是灯串和小马达一起用电，马达一动，灯差点亮不起来。作者最后把灯串剪短了。",
          "reason": "明知道下一次它还会关，你还是想再按一次。第二轮故意把手留在开关旁边，让观众等着看谁先动。",
          "questions": [
            "挡住开关不松手，会发生什么？",
            "这件摆设送给朋友，他会忍住不再按吗？"
          ],
          "access": "作者给出了旧盒、贴纸和接线过程。属于个人改装，未查到同款成品在售或完整物料价。",
          "creator": "Ben Emmett"
        }
      },
      {
        "id": "dec20-pelican-puzzle",
        "category": "硬科技",
        "topic": "机器人操作",
        "stage": "团队真机演示",
        "robotDemo": true,
        "evidence": "北京人形原片 · 已对照画面与倍速标注",
        "eventDate": "12 月 19 日团队发布新进展，原片首发日未标明",
        "foundDate": "2026-12-20",
        "title": "给机器人看张图，它就去找拼图",
        "fact": "人把圆环卡片举给机器人，桌面上还有三角形和其他颜色的零件。北京人形把机械臂的动作、任务拆解和模型预测的画面并排放在一条 14.5 秒的短片里。",
        "angle": "先停在第 4 秒，让观众猜它该拿哪一块。第 9 秒看桌面，约 13 秒看右臂把圆环移向卡片。最后揭晓右下角那幅画面是模型预测。",
        "limit": "官网将这段列为真机演示，后段标有 5 倍速。右下角的预测画面不能当第二个实拍机位。未核实是否全程无人干预，也不能据此认定为天轶 3.0 实拍。",
        "heat": "沿 12 月 19 日发布会线索回查，旧片回看，未核实热度增速。",
        "links": [
          {
            "label": "北京人形 · 见底部真机演示",
            "url": "https://www.x-humanoid.com/pelican-unify"
          },
          {
            "label": "圆环拼图原片（MOV）",
            "url": "https://www.x-humanoid.com/uploads/upload/video/20261207/795496e90cf7b5e77323b737ba3dde4f.mov"
          },
          {
            "label": "12 月 19 日发布会报道",
            "url": "https://finance.sina.com.cn/tech/shenji/2026-12-19/doc-inkerrvq5561515.shtml"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://www.x-humanoid.com/uploads/upload/video/20261207/795496e90cf7b5e77323b737ba3dde4f.mov",
            "source": "https://www.x-humanoid.com/pelican-unify",
            "label": "看图挑拼图 · 后段 5 倍速",
            "alt": "机器人看紫色圆环卡片并移动对应拼图，旁边为任务说明和预测画面",
            "poster": "https://www.x-humanoid.com/uploads/upload/images/20261205/865ad44a8374d6618b52d3d2eac046c1.webp"
          },
          {
            "kind": "video",
            "url": "https://www.x-humanoid.com/uploads/upload/video/20261207/aa2136b4ddb41181eeadac3c4e1e0a29.mp4",
            "source": "https://www.x-humanoid.com/pelican-unify",
            "label": "同项目 · 叠床上衣物",
            "alt": "同项目 · 叠床上衣物",
            "poster": "https://www.x-humanoid.com/uploads/upload/images/20261201/4b62ec116aa2cd72b99c9a3660a1ff6d.webp"
          },
          {
            "kind": "video",
            "url": "https://www.x-humanoid.com/uploads/upload/video/20261207/2fe88c7a366cca46a76ea55030c3b9d0.mp4",
            "source": "https://www.x-humanoid.com/pelican-unify",
            "label": "同项目 · 用工具拉木块",
            "alt": "同项目 · 用工具拉木块",
            "poster": "https://www.x-humanoid.com/uploads/upload/images/20261201/7b230cf3503d26c153f89252c9b7b26e.webp"
          }
        ],
        "brief": {
          "use": "",
          "emotion": "好奇",
          "feature": "给机械臂看一张紫色圆环的提示卡，桌面上散着不同颜色、形状的零件。它伸手把对应的圆环移向卡片。",
          "highlight": "同一屏里，左边有真机动作，右下角还有模型预测。暂停一秒，可以同时猜它想拿什么、实际又拿了什么。",
          "reason": "小时候玩的配对游戏，换成了人和机器人抢答。观众看一眼就懂规则，后半段还能发现有一格画面并非实拍。",
          "questions": [
            "把两枚同色不同形的零件放在一起，它还会选对吗？",
            "预测里和真机手上拿到的东西一样吗？"
          ],
          "access": "研究团队公布了多项演示。没有查到面向家庭的拼图产品、售价或开放试用入口。",
          "creator": "北京人形"
        }
      },
      {
        "id": "dec20-supersonic",
        "category": "硬科技",
        "eventDate": "2026 年 12 月 18 日发布，19 日见报道",
        "foundDate": "2026-12-20",
        "title": "机器人把床上的钥匙装进了背包",
        "fact": "英伟达展示了宇树 G1 收拾公寓的连续镜头。它从地上捡瓶子、把杯子送到水槽，最后从床上拿钥匙放进包里。同一套系统还能开门、爬楼。",
        "angle": "先看公寓长镜头末段的钥匙和背包，再看平板点选示例。两段分开标注，别把另一项测试的控制画面拼成这一次的过程。",
        "limit": "公开展示包含平板点选与上层模型调度。不能据此推断机器人会主动收拾行李。爬楼成功率只适用于楼梯。",
        "links": [
          {
            "label": "英伟达 SuperSONIC 原片与实验",
            "url": "https://nvlabs.github.io/SuperSONIC/"
          },
          {
            "label": "RobotJia 12 月 19 日报道",
            "url": "https://robotjia.com/news/nvidia-supersonic-unitree-g1-stairs-97-percent-one-framework-202612"
          }
        ],
        "evidence": "英伟达 SuperSONIC 原片与实验",
        "heat": "按演示和证据选入，未核实互动增速。",
        "topic": "人形机器人",
        "stage": "团队实机演示",
        "robotDemo": true,
        "media": [
          {
            "kind": "video",
            "source": "https://nvlabs.github.io/SuperSONIC/",
            "url": "https://research.nvidia.com/labs/gear/supersonic/videos/web/apartment-abbef81b39fc913c.mp4",
            "label": "公寓长镜头 · 4 分 32 秒",
            "alt": "宇树 G1 在公寓里捡拾物品、整理钥匙",
            "poster": "https://nvlabs.github.io/SuperSONIC/media/apartment.jpg"
          },
          {
            "kind": "video",
            "source": "https://nvlabs.github.io/SuperSONIC/",
            "url": "https://research.nvidia.com/labs/gear/supersonic/videos/web/trailer-17886a0836c59b2a.mp4",
            "label": "动作合集 · 3 分 05 秒",
            "alt": "SuperSONIC 控制宇树 G1 完成抓取及上下楼梯",
            "poster": "https://nvlabs.github.io/SuperSONIC/media/trailer-preview.jpg?v=8"
          },
          {
            "kind": "image",
            "url": "https://nvlabs.github.io/SuperSONIC/media/app-floor.jpg",
            "source": "https://nvlabs.github.io/SuperSONIC/",
            "label": "平板指令与外部视角",
            "alt": "平板指令与外部视角"
          },
          {
            "kind": "image",
            "url": "https://nvlabs.github.io/SuperSONIC/media/data-pick-place.jpg",
            "source": "https://nvlabs.github.io/SuperSONIC/",
            "label": "抓取训练画面",
            "alt": "抓取训练画面"
          }
        ],
        "brief": {
          "use": "实用",
          "emotion": "惊喜",
          "feature": "宇树 G1 在公寓里捡起瓶子，把杯子送去水槽，最后从床上拿起钥匙，放进背包。",
          "highlight": "钥匙又小又贴着床面，背包开口还会变形。原片把走到床边、伸手拿和放进包连在一起，能盯着它的手一路看完。",
          "reason": "出门前最着急的时候，偏偏找不到钥匙。这个动作很容易让人想要一台，也最容易让人误以为它知道主人明早要带什么。关键是看人到底给了什么指令。",
          "questions": [
            "谁告诉它该拿钥匙、放进哪个包？",
            "换条花床单、换个软包，还能完成吗？"
          ],
          "access": "研究团队演示。项目页称将开放代码和平板应用，未确认普通家庭能直接购买这套功能。",
          "creator": "英伟达 GEAR"
        }
      },
      {
        "id": "dec20-spin",
        "category": "创意演示",
        "eventDate": "2026 年 12 月 20 日收录，首发日待核",
        "foundDate": "2026-12-20",
        "title": "第9秒，灯灭了。哪段配乐吓到你？",
        "fact": "Another Spin 把作品做成了虚拟唱片。可以开盲听、选唱片、切换版本，揭晓后还能翻到任务要求和提示词。",
        "angle": "先给空站台的文字设定。让观众选 A、B、C 中最紧张的一段，再在原站揭晓版本。",
        "limit": "这里只对照同一道创作题，不能据此排出模型高下。封面是各版本的唱片图。",
        "links": [
          {
            "label": "作者的作曲盲听台",
            "url": "https://jwaschkau.github.io/music-demo/"
          },
          {
            "label": "原始作曲任务与版本清单",
            "url": "https://jwaschkau.github.io/music-demo/data/manifest.js?v=2e77512e86cb"
          }
        ],
        "evidence": "作者的作曲盲听台",
        "heat": "按演示和证据选入，未核实互动增速。",
        "brief": {
          "use": "可体验",
          "emotion": "紧张",
          "feature": "三段 AI 配乐拿到同一道题。空无一人的站台，第 9 秒灯灭，第 18 秒远处突然站了个人。戴上耳机，先听每段开头 20 秒。",
          "highlight": "不给画面，光靠声音把人带进同一个场景。先听哪一段让你觉得有人靠近，再去原站揭晓作者给了哪些提示。",
          "reason": "你和朋友可以各选一次，看看让你紧张的那一段，在对方耳朵里会不会像一场久别重逢。做视频的人也能借这道题试试，音效该比画面早几拍。",
          "questions": [
            "你是灯灭时紧张，还是人影出现时才紧张？",
            "同一段视频换一首配乐，观众会猜出不同结局吗？"
          ],
          "access": "原站 Another Spin 可在线盲听。完整音轨较大，点播放后才加载。需要做公开视频时另核音乐授权。",
          "creator": "Another Spin"
        },
        "media": [
          {
            "kind": "image",
            "url": "https://jwaschkau.github.io/music-demo/submissions/opus-5-5-v1-2/cover.jpg",
            "source": "https://jwaschkau.github.io/music-demo/",
            "label": "版本 A · 封面与试听",
            "alt": "版本 A · 封面与试听",
            "audio": "https://jwaschkau.github.io/music-demo/audio/opus-5-5-v1-2.flac"
          },
          {
            "kind": "image",
            "url": "https://jwaschkau.github.io/music-demo/submissions/sonnet-5-5-v1-2/cover.jpg",
            "source": "https://jwaschkau.github.io/music-demo/",
            "label": "版本 B · 封面与试听",
            "alt": "版本 B · 封面与试听",
            "audio": "https://jwaschkau.github.io/music-demo/audio/sonnet-5-5-v1-2.flac"
          },
          {
            "kind": "image",
            "url": "https://jwaschkau.github.io/music-demo/submissions/gpt-6-3-astra-v1-2/cover.jpg",
            "source": "https://jwaschkau.github.io/music-demo/",
            "label": "版本 C · 封面与试听",
            "alt": "版本 C · 封面与试听",
            "audio": "https://jwaschkau.github.io/music-demo/audio/gpt-6-3-astra-v1-2.flac"
          }
        ]
      },
      {
        "id": "dec20-t800",
        "category": "硬科技",
        "eventDate": "2026 年 12 月 19 日，北京时间",
        "foundDate": "2026-12-20",
        "title": "众擎 T800 前后各翻三周，23 秒视频里哪些动作是回放？",
        "fact": "众擎发布双向 1080 度翻腾视频。据报道，后翻和前翻分别展示原速及四倍慢放。两段各有重播，不能按画面出现的次数累计成功。",
        "angle": "先让观众数起跳次数，再对照原速和慢放的标记。看落地时脚下有没有挪步，比重复播放腾空更有意思。",
        "limit": "核到官方帖文和 23 秒视频元数据，外站视频加载超时，分镜据报道，开拍前需回看。没有独立核验世界首个、辅助条件或连续成功率。",
        "links": [
          {
            "label": "众擎 T800 原帖",
            "url": "https://x.com/engineairobot/status/2133988047868092624"
          },
          {
            "label": "RobotJia 分段说明",
            "url": "https://robotjia.com/news/engineai-t800-standing-triple-flip-1080-forward-backward-202612"
          }
        ],
        "evidence": "众擎 T800 原帖",
        "heat": "按演示和证据选入，未核实互动增速。",
        "topic": "人形机器人",
        "stage": "厂商发布 · 待复看原片",
        "robotDemo": true,
        "media": [
          {
            "kind": "image",
            "source": "https://robotjia.com/news/engineai-t800-standing-triple-flip-1080-forward-backward-202612",
            "url": "https://robotjia.com/news-images/engineai-t800-official-20261219.jpg",
            "label": "众擎 T800 · RobotJia 报道配图",
            "alt": "众擎 T800 报道配图，非本次试拍"
          }
        ],
        "archiveOnly": true
      },
      {
        "id": "dec20-ros",
        "category": "工作实测",
        "eventDate": "2026 年 12 月实验，20 日收录",
        "foundDate": "2026-12-20",
        "title": "AI 写的 34 个测试全过了，障碍挪五度却被漏掉",
        "fact": "开发者让三款模型按同一规格编写机器人避障模块。一次生成结果忽略了正前方偏右 5 度的障碍，自带的 34 项测试没有发现。",
        "angle": "画一个左右各 30 度的扇面，先放一个正前方的点，再把点挪向右边 5 度。让观众猜应该停车的区域，最后展示独立测试。",
        "limit": "这是 ROS 2 的模拟扫描。没有实车事故，个别运行不能用来评判哪款模型最安全。",
        "links": [
          {
            "label": "ROS 2 对照实验",
            "url": "https://github.com/mansaf2022/ros2-free-llm-benchmark"
          }
        ],
        "evidence": "ROS 2 对照实验",
        "heat": "按演示和证据选入，未核实互动增速。",
        "archiveOnly": true
      },
      {
        "id": "dec20-graph",
        "category": "前沿观察",
        "eventDate": "2026 年 12 月 19 日",
        "foundDate": "2026-12-20",
        "title": "AI 找一行代码，为什么要翻掉半个项目？",
        "fact": "谷歌云的 SpannerCG 先为代码建立关系图，让助手沿函数和依赖定位。内部开源仓库对照测试中，Token 用量最多减少 50%，工具调用最多减少 65%。",
        "angle": "拿一处函数改名做对照，分屏显示两次翻过的文件和漏改的调用点，把建图时间单列。",
        "limit": "两项都是各自的最高值，受语言和工具配置影响。只测编程场景，不能拿来估算资讯采集能省多少。",
        "links": [
          {
            "label": "谷歌云技术说明",
            "url": "https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner"
          }
        ],
        "evidence": "谷歌云技术说明",
        "heat": "按演示和证据选入，未核实互动增速。",
        "archiveOnly": true
      }
    ]
  },
  {
    "date": "2026-12-19",
    "items": [
      {
        "id": "dec19-gap",
        "category": "硬科技",
        "topic": "仿生与飞行",
        "stage": "原型机 · 实验回看",
        "robotDemo": true,
        "eventDate": "2026 年 11 月 6 日预印本，11 月 20 日 IEEE 视频周报",
        "foundDate": "2026-12-19",
        "evidence": "NTNU 团队实验页",
        "title": "31厘米宽的无人机挤过了15厘米的缝",
        "fact": "先看两边机臂碰到门框的那一瞬间。边缘一挤，机臂就往里让，折起来只有 14.1 厘米宽。飞出去以后，机臂弹开，飞控再把机身稳住。",
        "angle": "开场拿一把 30 厘米的尺子横在 15 厘米的纸缝前。切原片 1 分 48 秒附近，慢放碰壁、收臂、回弹三步，最后再看它过圆管。",
        "limit": "这是团队在设定间隙中的实验，靠接触被动变形。通过直缝不代表能在废墟中自主找路。",
        "heat": "按可核实的动作或实验设计入选，未用单次热榜排名推断增速。",
        "links": [
          {
            "label": "从 1 分 48 秒看穿缝",
            "url": "https://www.youtube.com/watch?v=xGkEtl6-vCA&t=108s"
          },
          {
            "label": "NTNU 团队实验页",
            "url": "https://ntnu-arl.github.io/OptimizingSoftQuad/"
          },
          {
            "label": "论文与版本记录",
            "url": "https://arxiv.org/abs/2611.09272"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://ntnu-arl.github.io/OptimizingSoftQuad/assets/gap_photos.png",
            "source": "https://www.youtube.com/watch?v=xGkEtl6-vCA&t=108s",
            "label": "穿过 15 厘米窄缝 · 实验连拍",
            "alt": "穿过 15 厘米窄缝 · 实验连拍",
            "embed": "https://www.youtube-nocookie.com/embed/xGkEtl6-vCA"
          },
          {
            "kind": "image",
            "url": "https://ntnu-arl.github.io/OptimizingSoftQuad/assets/tube_photos.png",
            "source": "https://ntnu-arl.github.io/OptimizingSoftQuad/",
            "label": "钻过圆管 · 实验连拍",
            "alt": "钻过圆管 · 实验连拍"
          },
          {
            "kind": "image",
            "url": "https://ntnu-arl.github.io/OptimizingSoftQuad/assets/overview.jpg",
            "source": "https://ntnu-arl.github.io/OptimizingSoftQuad/",
            "label": "机身与实验概览",
            "alt": "机身与实验概览"
          },
          {
            "kind": "image",
            "url": "https://ntnu-arl.github.io/OptimizingSoftQuad/assets/angle_sweep.png",
            "source": "https://ntnu-arl.github.io/OptimizingSoftQuad/",
            "label": "斜着进入的测试",
            "alt": "斜着进入的测试"
          }
        ],
        "brief": {
          "use": "",
          "emotion": "惊叹",
          "feature": "这架无人机展开有 31.3 厘米宽。实验中，它迎着 15 厘米的窄缝飞过去，碰到边框时两边机臂收了起来。",
          "highlight": "它靠接触被动折叠，最窄只有 14.1 厘米。穿过以后，机臂又弹开了。最值得慢放的是碰到门框的那一下。",
          "reason": "拿一把尺子比给人看，直觉会告诉你肯定撞。接下来它还真撞上了，偏偏就是这一下帮它挤了过去。",
          "questions": [
            "斜着碰到一边会不会卡住？",
            "圆管和直缝，哪一种更难飞？"
          ],
          "access": "研究原型。团队公布了实验视频和论文，暂未确认量产、价格及国内购买入口。",
          "creator": "NTNU 等研究团队"
        }
      },
      {
        "id": "hangao-wire-dec19",
        "category": "硬科技",
        "topic": "飞行机器人",
        "stage": "厂商案例 · 动画示意与现场图",
        "robotDemo": true,
        "evidence": "航奥智控官网 · 合肥日报现场报道",
        "eventDate": "2026 年 12 月 3 日参展，12 月 18 日再报道",
        "foundDate": "2026-12-19",
        "title": "高压线上的螺栓松了，为什么这台无人机要先骑到线上？",
        "fact": "靠镜头能查看线路，想把它拧紧，还得让工具能使上力。合肥航奥智控展示了能落在输电线上、沿线移动的飞行机器人。厂商列出了 WB-ME-25 在浙江电网紧固螺栓的案例。",
        "angle": "先把现场图里的机器人圈出来，让观众猜它靠什么稳住。再看厂商动画第 13 至 18 秒，镜头从整机切到机械臂。扳手拧螺栓时，手也会感到反作用力，换成悬在空中的无人机呢？",
        "limit": "视频是厂商动画，照片是厂商标注的浙江案例。未找到能连续看清紧固全过程的现场原片。现有资料也无法判断当次线路是否带电、是否全程自主。",
        "heat": "12 月 18 日出现新报道，回溯到 12 月 3 日参展记录。按机械动作和画面入选，未核实传播增速。",
        "links": [
          {
            "label": "厂商电网作业案例",
            "url": "https://www.avirobot.com/application.html"
          },
          {
            "label": "合肥日报 · 展会视频",
            "url": "https://weibo.com/2/detail/5372127761143581"
          },
          {
            "label": "航奥智控官网",
            "url": "https://www.avirobot.com/"
          },
          {
            "label": "12 月 18 日报道",
            "url": "https://aiforefront.cn/article/42a681bc-1f90-4f28-a811-a6a22ef1a444-ec5303d4"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://www.avirobot.com/content/default/video/index-video.mp4#t=13",
            "source": "https://www.avirobot.com/",
            "label": "厂商动画 · 13 秒起看机臂",
            "alt": "动画展示飞行器停在线路上，工具接近金具"
          },
          {
            "kind": "image",
            "url": "https://www.avirobot.com/UploadFiles/image/2026-10-12/170229229190070.jpg",
            "source": "https://www.avirobot.com/application.html",
            "label": "浙江电网 · 厂商案例图",
            "alt": "厂商案例照片中，飞行机器人位于铁塔附近的输电线上"
          }
        ]
      },
      {
        "id": "dec19-live",
        "category": "工作实测",
        "eventDate": "2026 年 12 月 18 日发布",
        "foundDate": "2026-12-19",
        "evidence": "OpenAI · 实时视频",
        "title": "爸妈卡在哪一步，AI能边看边教了",
        "fact": "OpenAI 给 GPT-Live-1.2 增加了边听、边说、边看画面的能力。手机共享屏幕后，可以一边操作一边让它指路，途中还能改口。",
        "angle": "从电话里那句“我这儿没有”开始。用测试机分享屏幕，请它带你调大字号，故意走错一步，保留真实反应。",
        "limit": "厂商演示说明功能，调字号是待做的测试。屏幕指路不等于替你点击，也不能保证每一步都正确。",
        "heat": "按可核实的动作或实验设计入选，未用单次热榜排名推断增速。",
        "links": [
          {
            "url": "https://openai.com/index/introducing-gpt-live-1-2",
            "label": "OpenAI · 实时视频"
          },
          {
            "label": "ChatGPT 语音说明",
            "url": "https://help.openai.com/en/articles/20001274-chatgpt-voice"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://cdn.openai.com/ctf-cdn/874589d1-e325-4f8f-8abf-441f4aa827db/full-duplex-video-desktop-light-11274830804b.mp4",
            "source": "https://openai.com/index/introducing-gpt-live-1-2",
            "label": "官方演示 · 同时听说看",
            "alt": "官方演示 · 同时听说看"
          },
          {
            "kind": "video",
            "url": "https://cdn.openai.com/ctf-cdn/2cc695f3-1998-4883-a117-8e761629da91/OAI_Skydive_Blog_ArtCard_1x1_261213.mp4",
            "source": "https://openai.com/index/introducing-gpt-live-1-2",
            "label": "官方发布短片",
            "alt": "官方发布短片"
          }
        ],
        "brief": {
          "use": "实用",
          "emotion": "松口气",
          "feature": "教家里人改手机设置，最费劲的往往是猜他们眼前是哪一页。共享手机屏幕后，可以边操作边问 ChatGPT 下一步点哪里。",
          "highlight": "对方不用每点一步就截一张图。你可以随时打断它，告诉它现在屏幕上看到的选项。",
          "reason": "一句“我这儿没有你说的那个按钮”，能让两头的人都着急。拿调大手机字号这件事试一遍，看看点错菜单时，它能不能把人带回来。",
          "questions": [
            "误入别的菜单，它能及时提醒吗？",
            "同一台手机换成中文界面，还能找到正确按钮吗？"
          ],
          "access": "发布页列出 Plus、Pro、Business 和 Enterprise 等方案，适用 iOS 与 Android。以账户实际入口为准。演示前关闭通知，避开验证码和私人聊天。",
          "creator": "OpenAI"
        }
      },
      {
        "id": "dec19-flip",
        "category": "硬科技",
        "topic": "创客硬件",
        "stage": "实物制作",
        "robotDemo": false,
        "eventDate": "2026 年 12 月 18 日媒体报道",
        "foundDate": "2026-12-19",
        "evidence": "Hackaday 结构解析",
        "title": "450 个点的机械屏，背后怎么只有 9 个电磁铁？",
        "fact": "FlipTrack 把 9 个电磁铁装在一条滑架上，用一台电机带着它走过 50 列。换一张图时，同一套机构沿途把点翻过来。作者也开放了图纸、电路和程序。",
        "angle": "先从正面拍数字变了，再翻到背面看滑架跑一趟。让观众猜屏幕加宽一倍，需要加电磁铁还是多等一会儿。",
        "limit": "这是 50×9 的个人项目。零件节省与刷新时间要一起比较，报道日期不等于作者第一次发布。",
        "heat": "按可核实的动作或实验设计入选，未用单次热榜排名推断增速。",
        "links": [
          {
            "label": "作者制作全过程",
            "url": "https://www.youtube.com/watch?v=t78lDbjub_c"
          },
          {
            "label": "FlipTrack 源文件",
            "url": "https://github.com/griffotron/FlipTrack"
          },
          {
            "url": "https://hackaday.com/2026/12/18/flippin-awesome-50x9-display-only-needs-9-solenoids-and-a-motor/",
            "label": "Hackaday 结构解析"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://hackaday.com/wp-content/uploads/2026/12/FlipTrack-feat.jpg?w=800",
            "source": "https://www.youtube.com/watch?v=t78lDbjub_c",
            "label": "作者实拍 · 翻点屏背后的滑架",
            "alt": "作者实拍 · 翻点屏背后的滑架",
            "embed": "https://www.youtube-nocookie.com/embed/t78lDbjub_c"
          }
        ]
      },
      {
        "id": "dec19-nora",
        "category": "硬科技",
        "topic": "消费硬件",
        "stage": "作者样机",
        "robotDemo": false,
        "eventDate": "2026 年 12 月 19 日收录 · 首发日待核",
        "foundDate": "2026-12-19",
        "evidence": "Nora 作者演示",
        "title": "一块没有摄像头的小圆屏，怎么把电话里说的东西画出来？",
        "fact": "Bloody Nora 的制作者展示了一个带麦克风和扬声器的小圆屏。对着它描述画面，屏幕上就会出现画作。作者还展示了让它按要求制作小工具的用法。",
        "angle": "先让观众找镜头，再揭晓它靠语音获取描述。复现时先要一个红杯子，再改成蓝色，看它能不能只改颜色。",
        "limit": "29 美元是作者注明的硬件价格。记忆文件在本机，作者同时说明数据会送到选定的模型，并非全部离线。",
        "heat": "按可核实的动作或实验设计入选，未用单次热榜排名推断增速。",
        "links": [
          {
            "url": "https://bloodynora.ai/",
            "label": "Nora 作者演示"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://bloodynora.ai/loop.mp4",
            "source": "https://bloodynora.ai/",
            "label": "作者原片 · 圆屏作画",
            "alt": "作者原片 · 圆屏作画"
          }
        ]
      },
      {
        "id": "dec19-choices",
        "category": "前沿观察",
        "eventDate": "2026 年 12 月 18 日论文介绍",
        "foundDate": "2026-12-19",
        "evidence": "OpenAI · 人类监督研究",
        "title": "AI 替你改完了项目，你能答出它做过哪三个决定吗？",
        "fact": "OpenAI 请研究人员回看自己近期使用 Codex 的经历。对于他们自己认为最重要的决定，三选一答对率为 51%，随机猜测基线约 33%。",
        "angle": "请搭档把一次任务里的三处选择做成题。先不让你看记录，答完再对照实际改动。最值得拍的是你自信满满却选错的一题。",
        "limit": "内部研究测试的是使用者知道多少。答错不等于模型故意隐瞒，也不能直接推算其他职业的表现。",
        "heat": "按可核实的动作或实验设计入选，未用单次热榜排名推断增速。",
        "links": [
          {
            "url": "https://openai.com/index/human-oversight-of-ai-research",
            "label": "OpenAI · 人类监督研究"
          },
          {
            "url": "https://github.com/jfmaes/aitopsy",
            "label": "Aitopsy 项目"
          }
        ],
        "archiveOnly": true
      }
    ],
    "summary": "看机臂怎么折、机械屏如何逐列翻动，再试试 AI 能否看懂你点错的那一步。"
  },
  {
    "date": "2026-12-18",
    "summary": "从爬行的手、能自己接上的三角板到山路上没人骑的自行车，回看机器人实拍。",
    "items": [
      {
        "id": "robot-hand-20261218",
        "category": "硬科技",
        "topic": "灵巧手",
        "robotDemo": true,
        "stage": "原片回看",
        "evidence": "EPFL 与作者原片",
        "eventDate": "2026-01-21 · 校方发布",
        "foundDate": "2026-12-18",
        "title": "胳膊够不着，机器人的手爬过去了",
        "fact": "看它从机械臂上脱开，几根手指轮流撑桌面。拿到东西后，手里已经攥着一件，还能腾出手指接着拿。研究团队把手掌两面都做成了抓取面。",
        "angle": "第一遍只放爬行，让人猜它有几条腿。第二遍从脱腕前开始放，暂停数一数，哪几根手指在走，哪几根在搬货？",
        "limit": "脱离机械臂不代表没有供电线，也不能据此判断能自主找物。留意原片速度标注。",
        "heat": "按演示画面与可核实程度入选，未以转载播放量判断热度。",
        "links": [
          {
            "label": "作者实验合集",
            "url": "https://kunpengyao.github.io/"
          },
          {
            "label": "EPFL 研究说明",
            "url": "https://actu.epfl.ch/news/reversible-detachable-robotic-hand-redefines-dexte/"
          },
          {
            "label": "团队视频",
            "url": "https://www.youtube.com/watch?v=5WtqwaqAKJ4"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://kunpengyao.github.io/assets/videos/crawling-hand.mp4",
            "source": "https://kunpengyao.github.io/",
            "label": "脱腕、爬行与抓握",
            "alt": "脱腕、爬行与抓握",
            "poster": "https://kunpengyao.github.io/assets/images/research/crawling-hand.jpg"
          },
          {
            "kind": "video",
            "url": "https://kunpengyao.github.io/assets/videos/crawling-hand-three-object-retrieval.mp4",
            "source": "https://kunpengyao.github.io/",
            "label": "连续取回三个物体",
            "alt": "连续取回三个物体",
            "poster": "https://kunpengyao.github.io/assets/images/research/crawling-hand-three-object-retrieval.jpg"
          },
          {
            "kind": "video",
            "url": "https://kunpengyao.github.io/assets/videos/crawling-hand-back-carrying.mp4",
            "source": "https://kunpengyao.github.io/",
            "label": "用手背搬东西",
            "alt": "用手背搬东西",
            "poster": "https://kunpengyao.github.io/assets/images/research/crawling-hand-back-carrying.jpg"
          },
          {
            "kind": "video",
            "url": "https://kunpengyao.github.io/assets/videos/crawling-hand-reversible-grasping.mp4",
            "source": "https://kunpengyao.github.io/",
            "label": "翻面继续抓",
            "alt": "翻面继续抓",
            "poster": "https://kunpengyao.github.io/assets/images/research/crawling-hand-reversible-grasping.jpg"
          }
        ],
        "brief": {
          "use": "",
          "emotion": "惊叹",
          "feature": "一只机械手从手腕脱开，撑着几根手指在桌上爬，跑到机械臂够不到的地方拿东西。",
          "highlight": "它的手心、手背都能拿东西。几根手指忙着抓，剩下的手指还能接着走。",
          "reason": "杯子摆远一点，人会挪椅子。这只手直接把胳膊留在原地。第一次看像只蜘蛛，再看才发现它还带着战利品。",
          "questions": [
            "它抓着东西时，靠哪几根手指走路？",
            "抓到第三件东西之前，前两件藏在哪儿？"
          ],
          "access": "EPFL 实验室原型。可查看研究视频，尚无已核实的零售或国内试用信息。",
          "creator": "EPFL · Kunpeng Yao"
        }
      },
      {
        "id": "pi1-packing-20261218",
        "category": "硬科技",
        "topic": "机器人操作",
        "robotDemo": true,
        "stage": "团队实机演示",
        "evidence": "Physical Intelligence · π₁",
        "foundDate": "2026-12-18",
        "eventDate": "2026-12-16 · 研究团队发布",
        "title": "机器人会装箱了。真正难的那一步，是它怎么知道该封箱了？",
        "fact": "桌上有几卷胶带，指令要它挑出黄色警示胶带和蓝胶带，平放进右边的高纸箱，最后折下箱盖。团队把约 48.5 秒的打包任务做成可暂停的演示，能切换到左右手腕的视角。",
        "angle": "先停在第一卷入箱时，让观众猜它会接着拿另一卷，还是先去折盖子。再把画面拖到两卷都进箱的时刻，对照页面上它给出的下一步计划。",
        "limit": "卡内短片是多任务预告，打包过程在原页的 TASK 区域。播放器可变速，选 1× 看动作。团队挑选的成功片段不能说明任意订单的成功率，也不能单凭它断定全程无人干预。",
        "heat": "来自团队研究发布与本轮技术社区讨论，按动作可核验性入选。",
        "links": [
          {
            "label": "看打包任务与手腕视角",
            "url": "https://www.pi.website/blog/pi1"
          },
          {
            "label": "团队论文",
            "url": "https://www.pi.website/download/pi1.pdf"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://website.pi-asset.com/pi-1/release/adaptive-v1/pi1-main-preview-loop.mp4",
            "source": "https://www.pi.website/blog/pi1",
            "alt": "π₁ 机器人实验短片合集",
            "label": "团队预告 · 约 10 秒"
          },
          {
            "kind": "image",
            "url": "https://website.pi-asset.com/pi-1/release/hierarchy-pack-and-close-box-v4.jpg",
            "source": "https://www.pi.website/blog/pi1",
            "alt": "机器人面前的胶带和纸箱，打开团队交互演示",
            "label": "打包实验 · 原页查看双腕视角"
          }
        ]
      },
      {
        "id": "robot-smash-20261218",
        "category": "硬科技",
        "topic": "运动机器人",
        "robotDemo": true,
        "stage": "近期报道 · 实验演示",
        "evidence": "港大 MMLab · SMASH",
        "eventDate": "2026-12-16 · IEEE 再报道，项目更早公开",
        "foundDate": "2026-12-18",
        "title": "球朝镜头飞过来，你来得及挥拍吗？先看机器人的第一视角",
        "fact": "港大和 KinetixAI 把摄像头装到了人形机器人身上。项目页把第一视角和不同场地的对打分开给你看，可以直接比较球在镜头里有多小、机器人要移动多远。",
        "angle": "先遮住机器人全身，只留来球，让观众猜落点。再切场边机位，看看它为了这一拍挪了几步。两段是不同回合。",
        "limit": "研究演示仍有场地定位条件。精选回合不能用来计算胜率，近期报道日期也不等于首发。",
        "heat": "按演示画面与可核实程度入选，未以转载播放量判断热度。",
        "links": [
          {
            "label": "港大项目与完整演示",
            "url": "https://mmlab.hk/Smash/"
          },
          {
            "label": "IEEE 报道",
            "url": "https://spectrum.ieee.org/ping-pong-humanoid-robot"
          },
          {
            "label": "研究论文",
            "url": "https://arxiv.org/abs/2604.01158"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://assets.kinetixai.cn/202603262/fpv-6hits.mp4",
            "source": "https://mmlab.hk/Smash/",
            "label": "机器人视角 · 看来球",
            "alt": "机器人视角 · 看来球",
            "poster": "https://assets.kinetixai.cn/202603262/fpv.png"
          },
          {
            "kind": "video",
            "url": "https://assets.kinetixai.cn/20260326/3rd%20floor%20%E2%80%93%208%20hits.mp4",
            "source": "https://mmlab.hk/Smash/",
            "label": "场边视角 · 看脚步",
            "alt": "场边视角 · 看脚步",
            "poster": "https://assets.kinetixai.cn/202603262/3rdfloor.png"
          }
        ]
      },
      {
        "id": "robot-mori-20261218",
        "category": "硬科技",
        "topic": "模块机器人",
        "robotDemo": true,
        "stage": "原片回看",
        "evidence": "EPFL · Mori3 论文附片",
        "eventDate": "2023-06-12 · 论文发表",
        "foundDate": "2026-12-18",
        "title": "两块三角板自己扣在一起，十块能撑起一只四足机器人",
        "fact": "第一段盯着边缘的小锁扣，两个模块对准后自动接上。第二段换成十块拼好的模块，原本趴平的结构撑起身体，迈出第一步。",
        "angle": "用纸三角形在桌上摆出一条腿，再放起身原片。请观众猜，膝盖藏在哪条边上？",
        "limit": "对接与行走是两项分开拍的实验。不能剪成散件全程自动组装，也未在太空验证。",
        "heat": "按演示画面与可核实程度入选，未以转载播放量判断热度。",
        "links": [
          {
            "label": "实验室原片",
            "url": "https://www.youtube.com/watch?v=QVqAVp-SgyQ"
          },
          {
            "label": "论文附片 2、6",
            "url": "https://www.nature.com/articles/s42256-023-00676-8"
          },
          {
            "label": "实验室项目",
            "url": "https://www.paikslab.com/rrl-projects/mori-3"
          },
          {
            "label": "校方介绍",
            "url": "https://actu.epfl.ch/news/mori3-a-polygon-shapeshifting-robot-for-space-trav/"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://static-content.springer.com/esm/art%3A10.1038%2Fs42256-023-00676-8/MediaObjects/42256_2023_676_MOESM3_ESM.mp4",
            "source": "https://www.nature.com/articles/s42256-023-00676-8",
            "label": "附片 2 · 两块自动对接",
            "alt": "附片 2 · 两块自动对接",
            "poster": "https://actu.epfl.ch/image/133642/640x360.jpg"
          },
          {
            "kind": "video",
            "url": "https://static-content.springer.com/esm/art%3A10.1038%2Fs42256-023-00676-8/MediaObjects/42256_2023_676_MOESM7_ESM.mp4",
            "source": "https://www.nature.com/articles/s42256-023-00676-8",
            "label": "附片 6 · 起身行走",
            "alt": "附片 6 · 起身行走"
          }
        ]
      },
      {
        "id": "robot-spirobs-20261218",
        "category": "硬科技",
        "topic": "软体机器人",
        "robotDemo": true,
        "stage": "原片回看",
        "evidence": "中国科大 · SpiRobs",
        "eventDate": "2024-12-21 · 校方发布",
        "foundDate": "2026-12-18",
        "title": "一根直条怎么知道，该卷几圈才能抓牢东西？",
        "fact": "中国科大团队先画出触手卷到最紧时的螺旋线，再把它拆成一节节，反推伸直时每节的形状。拉索一收，触手就顺着物体外形卷起来。",
        "angle": "先拿一条普通纸带试着兜住水杯，再看触手从细端开始弯。暂停到接触物体的一刻，看看还有几节能继续卷。",
        "limit": "展示的是不同尺寸的多套样机。承重、精度和尺寸要逐项核对。",
        "heat": "按演示画面与可核实程度入选，未以转载播放量判断热度。",
        "links": [
          {
            "label": "哔哩哔哩演示",
            "url": "https://www.bilibili.com/video/BV1YLAUz7EhJ/"
          },
          {
            "label": "中国科大原文",
            "url": "https://news.ustc.edu.cn/info/1001/90166.htm"
          },
          {
            "label": "作者发布",
            "url": "https://www.youtube.com/watch?v=2GFyFmMm9-A"
          },
          {
            "label": "开源项目",
            "url": "https://github.com/ZhanchiWang/Open-Spiral-Robots"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://news.ustc.edu.cn/__local/1/5A/49/42142C407CA5CDD7A132F21EA19_BD6AB1D3_1E0487.png",
            "source": "https://www.bilibili.com/video/BV1YLAUz7EhJ/",
            "label": "校方配图 · 点此看 B 站演示",
            "alt": "校方配图 · 点此看 B 站演示",
            "bvid": "BV1YLAUz7EhJ"
          }
        ]
      },
      {
        "id": "robot-bike-20261218",
        "category": "硬科技",
        "topic": "运动机器人",
        "robotDemo": true,
        "stage": "原片回看",
        "evidence": "RAI Institute × 苏黎世联邦理工",
        "eventDate": "2026-12 · 团队发布",
        "foundDate": "2026-12-18",
        "title": "一辆没人骑的自行车，怎么在山路上下坡过弯？",
        "fact": "看车轮前面那条窄土路。研究团队让双轮机器人靠车载感知和计算沿着山地车道骑行，报告的平均速度是每秒 3.26 米，约合每小时 11.7 公里。",
        "angle": "在进弯前停住画面，让观众用手指划出会选的路线。再看车身什么时候开始倾斜，什么时候回正。",
        "limit": "特定山地车道测试，不能外推到混合交通。项目页标注论文在审。",
        "heat": "按演示画面与可核实程度入选，未以转载播放量判断热度。",
        "links": [
          {
            "label": "团队实拍与路线回放",
            "url": "https://pages.rai-inst.com/autonomous-trail-racing/"
          },
          {
            "label": "研究所博客",
            "url": "https://rai-inst.com/resources/blog/"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://pages.rai-inst.com/autonomous-trail-racing/assets/video/hero_loop.mp4",
            "source": "https://pages.rai-inst.com/autonomous-trail-racing/",
            "label": "山道骑行",
            "alt": "山道骑行",
            "poster": "https://pages.rai-inst.com/autonomous-trail-racing/assets/brand/og-card.jpg"
          },
          {
            "kind": "video",
            "url": "https://pages.rai-inst.com/autonomous-trail-racing/assets/rung/allmend.mp4",
            "source": "https://pages.rai-inst.com/autonomous-trail-racing/",
            "label": "Allmend 测试片段",
            "alt": "Allmend 测试片段"
          }
        ]
      },
      {
        "id": "robot-fly-20261218",
        "category": "硬科技",
        "topic": "仿生飞行",
        "robotDemo": true,
        "stage": "原片回看",
        "evidence": "国防科大 · 论文附片",
        "eventDate": "2026-10-22 · 论文发表",
        "foundDate": "2026-12-18",
        "title": "指尖上的小飞虫，能自己带着电池飞四分钟吗？",
        "fact": "先分清两台样机。校方 4 月介绍的轻量样机只有 55 毫克、翼展 28 毫米。10 月论文里，带着电源无缆飞行超过 240 秒的整套系统重 984 毫克，翼展 68 毫米。",
        "angle": "在尺子上划出 28 毫米和 68 毫米，先让观众选哪一台能带电飞，再放论文的续航实验。",
        "limit": "没有证据能把截图中指尖上的特写认定为续航实验的样机。四分钟是论文报告的特定低功耗测试结果，附片 4 时长约 66 秒，并非四分钟不剪辑的录像。",
        "heat": "按演示画面与可核实程度入选，未以转载播放量判断热度。",
        "links": [
          {
            "label": "论文与附片 4",
            "url": "https://www.nature.com/articles/s41467-026-78914-x"
          },
          {
            "label": "55 毫克样机报道",
            "url": "https://www.nudt.edu.cn/kxyj/kydt/41baad7d224a41caa6ec6604e79fb15d.htm"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://static-content.springer.com/esm/art%3A10.1038%2Fs41467-026-78914-x/MediaObjects/41467_2026_78914_MOESM6_ESM.mp4",
            "source": "https://www.nature.com/articles/s41467-026-78914-x",
            "label": "附片 4 · 无缆飞行实验",
            "alt": "附片 4 · 无缆飞行实验",
            "poster": "https://media.springernature.com/m685/springer-static/image/art%3A10.1038%2Fs41467-026-78914-x/MediaObjects/41467_2026_78914_Fig1_HTML.png"
          }
        ]
      },
      {
        "id": "robot-zip-20261218",
        "category": "硬科技",
        "topic": "模块机器人",
        "robotDemo": true,
        "stage": "原片回看",
        "evidence": "MIT CSAIL · Y-zipper",
        "eventDate": "2026 · CHI 会议",
        "foundDate": "2026-12-18",
        "title": "机器人收腿的时候，为什么能把腿卷起来？",
        "fact": "这条腿由三条柔软的带子组成。穿过特制拉头，三边咬合成一根能支撑重量的杆。拉头反向移动，杆又能拆回软带。",
        "angle": "先把普通拉链拉到头，试试它能不能立住。再切到团队的三面拉链，放大截面，让观众看第三条带子补上了哪里。",
        "limit": "团队演示的是 3D 打印的特殊结构，普通衣服拉链不能直接替代。",
        "heat": "按演示画面与可核实程度入选，未以转载播放量判断热度。",
        "links": [
          {
            "label": "团队视频",
            "url": "https://www.youtube.com/watch?v=AWig98GVIno"
          },
          {
            "label": "项目图解与论文",
            "url": "https://hcie.csail.mit.edu/research/y-zipper/y-zipper.html"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://hcie.csail.mit.edu/research/y-zipper/images/head.png",
            "source": "https://www.youtube.com/watch?v=AWig98GVIno",
            "label": "看三条软带合成一根杆",
            "alt": "看三条软带合成一根杆",
            "embed": "https://www.youtube-nocookie.com/embed/AWig98GVIno"
          }
        ]
      },
      {
        "id": "robot-matrix-20261218",
        "category": "硬科技",
        "topic": "人形机器人",
        "robotDemo": true,
        "stage": "原片回看",
        "evidence": "Matrix Robotics · MATRIX-3",
        "eventDate": "2026-01-10 · 厂商发布",
        "foundDate": "2026-12-18",
        "title": "给机器人蒙上眼睛，它还能知道你碰了哪里吗？",
        "fact": "MATRIX-3 的发布材料把仿生皮肤纹理和触觉感知放在一起介绍。视频里最值得找的是发生接触的瞬间，手指碰到东西之后，动作有没有跟着改变？",
        "angle": "把问题拆成三步，能感觉到接触、能定位接触点、能改变力道。只给片中实际展示的步骤打勾。",
        "limit": "这是厂商演示。蒙眼是可设计的验证问题，公开片段不能证明它已通过盲测。",
        "heat": "按演示画面与可核实程度入选，未以转载播放量判断热度。",
        "links": [
          {
            "label": "厂商产品页",
            "url": "https://matrixrobotics.ai/zh-cn"
          },
          {
            "label": "发布视频",
            "url": "https://www.youtube.com/watch?v=dX1IG16Nr1E"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://matrixrobotics.ai/matrix-3/matrix-3-hero-video.jpg",
            "source": "https://www.youtube.com/watch?v=dX1IG16Nr1E",
            "label": "厂商展示 · MATRIX-3",
            "alt": "厂商展示 · MATRIX-3",
            "embed": "https://www.youtube-nocookie.com/embed/dX1IG16Nr1E"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-16",
    "summary": "把四份文件剪碎，留几个只有你知道的数字。再试试只换一段鼓点、剪掉一句废话，最后看车里的辅助驾驶到底接管了什么。",
    "items": [
      {
        "id": "thijs-shreds-20261216",
        "category": "创意演示",
        "evidence": "作者原帖 · 经公开镜像读回",
        "eventDate": "2026-12-16（北京时间）",
        "foundDate": "2026-12-16",
        "title": "四份文件一起打碎，AI 只看一张照片能拼回几份？",
        "fact": "做过 WorldCraft 的 Thijs 这次称，他用交叉切割碎纸机处理四份文件，只交给 Astra 6.3 一张俯拍扫描图，没告诉它份数，约 20 分钟后得到了完整重建结果。",
        "angle": "自己编四份内容相近的虚构报价单，随机改末两位，封好答案。先展示碎片，再揭晓哪些字是猜对的、哪些数字被编了出来。",
        "limit": "作者报告的一次演示，尚无独立盲测或完整错误统计。不要使用真实票据。原片直连本轮未成功，回原帖看视频。",
        "heat": "12 月 16 日早间第三方原帖快照显示约 713 万次浏览，单点读数。",
        "links": [
          {
            "url": "https://x.com/thijs/status/2132926162313920640",
            "label": "Thijs 碎纸演示原帖"
          }
        ]
      },
      {
        "id": "google-lyria4-section",
        "category": "产品更新",
        "evidence": "谷歌公告与演示",
        "eventDate": "2026-12-15",
        "foundDate": "2026-12-16",
        "title": "配乐里只想换一小段鼓，AI 会把整首重写吗？",
        "fact": "谷歌介绍 Lyria 4 可先规划曲式，再替换某段或单件乐器。公布的曲长范围为 45 秒至 5 分钟。",
        "angle": "录一段自己哼的旋律，成曲后只改副歌的鼓。把人声对齐，交替播放改动前后各三秒。",
        "limit": "Flow Music、AI Studio、Gemini API 和 Gemini 应用分批开放，应用先看符合条件的 Ultra 账户。谷歌承认密集混音里很短的局部修改仍有困难。",
        "heat": "按原始材料收录，未判定互动增速。",
        "links": [
          {
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/",
            "label": "谷歌音乐模型公告"
          }
        ]
      },
      {
        "id": "hubnx-talk-cut",
        "category": "工作实测",
        "evidence": "作者仓库 · 功能待实测",
        "eventDate": "2026-12-16（北京时间 Show HN 发帖）",
        "foundDate": "2026-12-16",
        "title": "口播剪掉所有冷场，连包袱也没了？",
        "fact": "hubnx Video 的开源说明列出本地字幕、逐个恢复长停顿、按文字删片和横转竖跟拍。",
        "angle": "用英文录一句反问，在答案前故意停两秒。给同事盲听一键剪完和恢复这一处的两版。",
        "limit": "字幕清单为英文及另外 24 种欧洲语言，未列中文。暂不能推荐用它自动剪中文逐字稿。",
        "heat": "按原始材料收录，未判定互动增速。",
        "links": [
          {
            "url": "https://github.com/hubnx/video",
            "label": "hubnx 功能与语言清单"
          }
        ]
      },
      {
        "id": "comma-openpilot-1",
        "category": "硬科技",
        "evidence": "厂商发布与实车视频",
        "eventDate": "2026-12-15",
        "foundDate": "2026-12-16",
        "title": "方向和车速都交给一个模型，为什么司机还得盯路？",
        "fact": "comma 发布 openpilot 1.0，称转向、加速和制动均由同一驾驶模型输出。官方列出 26 个品牌的 335 款兼容车，并强调保持注意。",
        "angle": "从车内演示入手，在画面上分别标出系统在控制什么、司机还要负责什么，再去兼容表查具体车型。",
        "limit": "驾驶辅助仍要求人监督。厂商选段不能说明所有路况表现，兼容表也不能代替当地实际可用性。",
        "heat": "按原始材料收录，未判定互动增速。",
        "links": [
          {
            "url": "https://blog.comma.ai/openpilot1.0/",
            "label": "comma 发布与行车录像"
          }
        ],
        "topic": "辅助驾驶",
        "stage": "正式版本 · 厂商实车演示",
        "media": [
          {
            "kind": "video",
            "url": "https://blog.comma.ai/img/3e0ba8938c14de00/launch/four-drive.mp4",
            "poster": "https://blog.comma.ai/img/3e0ba8938c14de00/launch/four.jpg",
            "source": "https://blog.comma.ai/openpilot1.0/",
            "label": "comma 官方行车演示",
            "alt": "comma four 车内设备与行驶画面"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-15",
    "summary": "今天看语音怎么变成桌面操作，试一试 AI 生成模型的门盖能否打开，再看机器人断电后用什么撑住。",
    "items": [
      {
        "id": "openai-skydive-first-release-dec14",
        "category": "产品更新",
        "eventDate": "2026-12-14",
        "foundDate": "2026-12-15",
        "title": "你话还没说完，AI 已经替你点了第一下",
        "fact": "OpenAI 公布 Skydive，给 macOS 的 ChatGPT 桌面端增加语音、文字指令和屏幕内操作。它能用屏幕上的图形指给人看，也可以实际点按。",
        "angle": "在测试文档里开一个简单操作，中途改口，拍清鼠标停在哪、有没有撤回已做的动作。",
        "limit": "首批按 Pro 地区和 Business Premium 套餐分批开放。17 倍是厂商测视觉到点击反应的默认档结果，整项任务还会等网页、程序和人工确认。",
        "evidence": "OpenAI 的 Skydive 官宣",
        "heat": "暂无两次同口径公开互动快照。",
        "links": [
          {
            "label": "OpenAI 的 Skydive 官宣",
            "url": "https://openai.com/index/meet-skydive/"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://images.ctfassets.net/kftzwdyauwt9/2LaaQFnFdEFT1Zd8U65sKK/8fed9d66c4e8fb2bf42c392b73e89992/skydive-chatgpt-entry-point.png?w=1080&q=90&fm=webp",
            "source": "https://openai.com/index/meet-skydive/",
            "label": "OpenAI 公布的 Skydive 入口截图",
            "alt": "ChatGPT 桌面客户端里用于启动 Skydive 的入口"
          }
        ]
      },
      {
        "id": "seed3d-editable-hinges-dec14",
        "category": "创意演示",
        "eventDate": "2026-12-14",
        "foundDate": "2026-12-15",
        "title": "AI 生成一个微波炉，门真能打开吗？",
        "fact": "字节 Seed3D 3.0 公布多角度参考和部件级编辑。项目发布页演示分离的微波炉门与瓶盖，并展示如何制备模拟资产。",
        "angle": "先放整体转向，然后只拖动门，让观众看门后是否有模型。对比彩色贴图和白模轮廓。",
        "limit": "五档几何分辨率及纹理规格来自厂商。动画中的关节和物理参数需要后续设置。开放范围回官方入口。",
        "evidence": "字节 Seed 正式发布与官方样片",
        "heat": "暂无两次同口径公开互动快照。",
        "links": [
          {
            "label": "字节 Seed 正式发布与官方样片",
            "url": "https://seed.bytedance.com/zh/seed3d_3_0"
          }
        ]
      },
      {
        "id": "deepseek-flash1214-real-tasks-dec14",
        "category": "产品更新",
        "eventDate": "2026-12-14",
        "foundDate": "2026-12-15",
        "title": "DeepSeek 不用换模型名，原来的任务会做得一样吗？",
        "fact": "官方说明网页、App 和 API 已换到 V4.1 Flash-1214，仍沿用同一个 API 名称与原价。发布方公布一组长任务与工具使用结果。",
        "angle": "用自己可公开的样本交三个步骤，保留新旧版本的输出、执行时间与漏项，最后只比人要补哪些工作。",
        "limit": "跑分受工具框架与任务设置影响。已经自动更新的入口未必能现场调回旧版，需用合规留存的旧结果比较。",
        "evidence": "DeepSeek API 更新日志",
        "heat": "暂无两次同口径公开互动快照。",
        "links": [
          {
            "label": "DeepSeek API 更新日志",
            "url": "https://api-docs.deepseek.com/zh-cn/updates/"
          }
        ]
      },
      {
        "id": "nxa-floppy-code-dec14",
        "category": "创意演示",
        "eventDate": "2026-12-14",
        "foundDate": "2026-12-15",
        "title": "一个能装进软盘的编程助手，究竟省掉了什么？",
        "fact": "Nxa 作者把 Rust 编写的编程客户端做成很小的可执行程序，并展示了不同后端与终端界面。",
        "angle": "先拿一张 1.44 MB 软盘做尺寸参照，再画开客户端体积、推理模型和运行时三份账。",
        "limit": "标题谈客户端。能否离线取决于是否已有本地模型及适配后端，大小也随平台和构建变化。",
        "evidence": "Nxa 原作者仓库",
        "heat": "暂无两次同口径公开互动快照。",
        "links": [
          {
            "label": "Nxa 原作者仓库",
            "url": "https://github.com/immane/nxa"
          }
        ]
      },
      {
        "id": "allex02-mechanical-gravity-dec14",
        "category": "硬科技",
        "eventDate": "2026-12-14",
        "foundDate": "2026-12-15",
        "title": "机器人突然断电，凭什么还能撑住自己？",
        "fact": "WIRobotics 预告 CES 2027 展示带轮式底座的 ALLEX-02，称颈部、腰部和下部采用机械重力补偿，可在失电时维持姿态。",
        "angle": "用手抬起一个带弹簧的简单杆作示意，再圈出厂商图中的关节。到 CES 核静止承重与实际停机动作。",
        "limit": "这是展前预告。旧款有公开演示，新款断电时的实机表现及现场认证仍待核。",
        "evidence": "WIRobotics 展前公告",
        "heat": "暂无两次同口径公开互动快照。",
        "links": [
          {
            "label": "WIRobotics 展前公告",
            "url": "https://www.prnewswire.com/news-releases/wirobotics-to-debut-allex-02-mobile-humanoid-at-ces-2027-302966177.html"
          },
          {
            "label": "上一代 ALLEX 官方演示",
            "url": "https://www.wirobotics.com/media/newsDetail?idx=75&pageType=01"
          }
        ],
        "topic": "机器人",
        "stage": "厂商预告，首次公开实机展示计划在 CES 2027",
        "media": [
          {
            "kind": "image",
            "url": "https://mmx.prnewswire.com/media/MS2052916/photo.jpg?id=OA3128610&p=publish",
            "source": "https://www.prnewswire.com/news-releases/wirobotics-to-debut-allex-02-mobile-humanoid-at-ces-2027-302966177.html",
            "label": "WIRobotics 提供的 ALLEX-02 产品图",
            "alt": "带双臂和轮式底座的 ALLEX-02 移动平台"
          }
        ]
      },
      {
        "id": "physiclaw-desk-phone-dec14",
        "category": "硬科技",
        "eventDate": "2026-12-14",
        "foundDate": "2026-12-15",
        "title": "机械臂会给 iPhone 翻页，弹窗出现会发生什么？",
        "fact": "PhysiClaw 的 GitHub 说明与中英文演示入口公开。项目用相机看屏幕，以实体触控笔完成点按和滑动。",
        "angle": "用自己有权操作的测试机演示打开相册、翻一张公开样片，再加一个普通对话框，拍它如何确认操作结果。",
        "limit": "作者演示和开源资料可见，不能据此认定可靠完成涉及账户、金钱等重要动作。",
        "evidence": "PhysiClaw 作者的原仓库",
        "heat": "暂无两次同口径公开互动快照。",
        "links": [
          {
            "label": "PhysiClaw 作者的原仓库",
            "url": "https://github.com/physiclaw/PhysiClaw"
          },
          {
            "label": "作者发的中文演示入口",
            "url": "https://b23.tv/jnegfgC"
          }
        ],
        "topic": "机器人",
        "stage": "公开代码与作者样机演示"
      }
    ]
  },
  {
    "date": "2026-12-14",
    "summary": "今天看静态图怎么被代码拼成动画、老纸地图怎样叠上当代地形，以及机器人脸部屏幕的展前预告与无人机配送的噪声账。",
    "items": [
      {
        "id": "simon-astra-cpp-animation-dec13",
        "category": "工作实测",
        "eventDate": "2026-12-13",
        "foundDate": "2026-12-14",
        "title": "AI 用六张图拼出半分钟动画，哪一帧是代码做的？",
        "fact": "Simon Willison 在 iOS ChatGPT Work 用 GPT-6.3 Astra Ultra 试做一段动画。其公开材料展示先生成六张图，再用自写代码做变形、位移、合成和配音。",
        "angle": "先外显作者拆解样片，从静态图切成动图，暂停指给观众看哪一部分是真画出来的、哪一部分是程序让它动。",
        "limit": "这是作者的一次实测，结果受会话、记忆和工具入口影响。样片没有给出普遍耗时或相同提示的成功率。",
        "heat": "暂无同口径的两次互动快照。",
        "links": [
          {
            "label": "Simon Willison 原始实测",
            "url": "https://simonwillison.net/2026/Dec/13/astra-is-a-beast/"
          },
          {
            "label": "实测者公开的项目素材与源码",
            "url": "https://github.com/simonw/zero-likes"
          }
        ],
        "evidence": "Simon Willison 原始实测",
        "media": [
          {
            "kind": "video",
            "source": "https://simonwillison.net/2026/Dec/13/astra-is-a-beast/",
            "url": "https://static.simonwillison.net/static/2026/Zero-Likes-breakdown.mp4",
            "poster": "https://static.simonwillison.net/static/2026/Zero-Likes-breakdown.jpg",
            "label": "Simon Willison 公开的构建拆解",
            "alt": "显示动画如何由静态素材和程序合成的解释视频"
          }
        ]
      },
      {
        "id": "usgs-california-relief-browser-dec13",
        "category": "创意演示",
        "eventDate": "2026-12-13",
        "foundDate": "2026-12-14",
        "title": "一张百年前纸地图，在网页里把山脊抬了起来",
        "fact": "California Relief Maps 展示 1892 至 1962 年的加州历史测绘图，并叠加 USGS 的当代高程。页面提供历史与当代视图切换。",
        "angle": "镜头用鼠标压低视角，让山脊从纸面突出。选同一个河谷，对照地名、纸边和地形三个层。",
        "limit": "显示的是旧测绘图叠当代高程，解释过去地貌变化需另核历史高程或测绘。日期为本轮发现的社区发布日期。",
        "heat": "暂无同口径的两次互动快照。",
        "links": [
          {
            "label": "California Relief Maps 作者页面",
            "url": "https://californiareliefmaps.com/"
          },
          {
            "label": "USGS 历史地形图资料",
            "url": "https://www.usgs.gov/programs/national-geospatial-program/historical-topographic-maps-preserving-past"
          }
        ],
        "evidence": "California Relief Maps 作者页面"
      },
      {
        "id": "technomachina-browser-generative-dec13",
        "category": "创意演示",
        "eventDate": "2026-12-13",
        "foundDate": "2026-12-14",
        "title": "在浏览器随机做一段鼓点，能不能把刚才那版找回来？",
        "fact": "Technomachina 的作者页面提供播放、随机编排、调节速度和撤销。页面说明随机时节拍会继续播放。",
        "angle": "第一镜先播四拍再按随机，紧接着撤销，比较随机前后哪个主节奏被保留。",
        "limit": "这是可试听的浏览器工具演示。导出、商用和不同设备的音频延迟要额外核对。日期采用社区发布日期。",
        "heat": "暂无同口径的两次互动快照。",
        "links": [
          {
            "label": "Technomachina 作者试玩",
            "url": "https://technomachina.surge.sh/"
          }
        ],
        "evidence": "Technomachina 作者试玩"
      },
      {
        "id": "lg-real-face-ces-dec13",
        "category": "硬科技",
        "eventDate": "2026-12-13",
        "foundDate": "2026-12-14",
        "title": "眼神会跟着你走，机器人该怎样显示自己正在听？",
        "fact": "LG Display 预告 CES 2027 展示人形机器人专用脸部显示，称可用视线追踪调整显示中的眼神，在表情与信息显示间切换。CES 列出 8 英寸光场显示获奖条目。",
        "angle": "先用官方图画出脸和信息模式，预备同一句提示的侧拍，让两位观众分别站在侧面问它在对谁说。",
        "limit": "厂商预告和获奖记录已公开。暂无共同场景下的独立实机对照或量产时间。",
        "heat": "暂无同口径的两次互动快照。",
        "links": [
          {
            "label": "LG Display 预告",
            "url": "https://www.lgdisplay.com/eng/company/media-center/latest-news?contentId=5605"
          },
          {
            "label": "CES 获奖作品页",
            "url": "https://www.ces.tech/ces-innovation-awards/2027/8-inch-light-field-display-humanoid-face/"
          }
        ],
        "evidence": "LG Display 预告",
        "topic": "机器人",
        "stage": "CES 展前预告，已有主办方获奖记录",
        "media": [
          {
            "kind": "image",
            "url": "https://www.ces.tech/media/2ccmiwp5/v2_2027_8-inch-lightfielddisplay-humanoidface-ces-award_humanoid-1.jpg?format=webp&height=666&quality=80&v=639298268656700000&width=1000",
            "source": "https://www.ces.tech/ces-innovation-awards/2027/8-inch-light-field-display-humanoid-face/",
            "label": "CES 获奖页公开的 LG Display 产品图",
            "alt": "CES 获奖页用于介绍 8 英寸人形机器人光场显示的官方图片"
          }
        ]
      },
      {
        "id": "delivery-drone-complaints-dec14",
        "category": "硬科技",
        "eventDate": "2026-12-12",
        "foundDate": "2026-12-14",
        "title": "一分钟拿到快递，楼上邻居一天要听几次无人机？",
        "fact": "Ars Technica 采访运营商并引用 FAA 资料，报道 2026 年前三个季度无人机噪声投诉已高于上一年全年。FAA 2025 年统计为 165 件无人机相关投诉或询问。",
        "angle": "画一条航线及沿线三栋楼，先记每次飞行的分贝、时长和一天重复几次，再决定怎样比较配送效率。",
        "limit": "投诉量与独立投诉人数不同。FAA 的分类覆盖不同类型无人机，媒体结合地区数据才讨论配送运营商。",
        "heat": "暂无同口径的两次互动快照。",
        "links": [
          {
            "label": "Ars Technica 访问居民与运营商",
            "url": "https://arstechnica.com/gadgets/2026/12/rise-of-us-delivery-drones-spurs-record-noise-complaints-diy-flight-trackers/"
          },
          {
            "label": "FAA 投诉分类与数据",
            "url": "https://www.faa.gov/noise/inquiries/noise-complaint-inquiry-policy"
          },
          {
            "label": "FAA 2026 年第三季度报告",
            "url": "https://www.faa.gov/noise/inquiries/noise-complaint-inquiry-policy/CY-2026-Q3-Report.pdf#page=5"
          }
        ],
        "evidence": "Ars Technica 访问居民与运营商",
        "topic": "无人机",
        "stage": "多地商业运营与公开投诉记录"
      }
    ]
  },
  {
    "date": "2026-12-13",
    "summary": "一边看 AI 数学证明究竟核到了哪一步，一边实测本地音乐模型和能在网页里操作的旧 iPhone。硬科技看双臂任务进了多少次、机器人怎么修一根手指。",
    "items": [
      {
        "id": "openai-formal-math-dec12",
        "category": "前沿观察",
        "eventDate": "2026-12-12",
        "foundDate": "2026-12-13",
        "title": "AI 说解了黎曼猜想，电脑打勾是在确认哪一句？",
        "fact": "OpenAI 更新数学项目，发布包括扩展黎曼猜想在内的论文和 Lean 源码。Drew Sutherland 团队回放了多套检查器，公开了验证结果与定理陈述核对的边界。",
        "angle": "先放验证状态表，圈出通过的程序检查。把正式论证中的一句结论放在旁边，问代码实际表达的是同一句话吗？",
        "limit": "检查器验证给定形式化命题与证明。命题是否准确对应原问题、学界是否接受，还需继续核对。扩展黎曼猜想与千禧年大奖问题的具体表述也要区分。",
        "evidence": "OpenAI 数学项目发布记录",
        "heat": "已回查出处，暂无可比较的两次公开互动采样。",
        "links": [
          {
            "label": "OpenAI 数学项目发布记录",
            "url": "https://github.com/openai/math/blob/main/history.md#december-12-2026"
          },
          {
            "label": "MIT 页面独立复核",
            "url": "https://math.mit.edu/~drew/erh/"
          }
        ]
      },
      {
        "id": "ace-v1-flash-dec11",
        "category": "产品更新",
        "eventDate": "2026-12-11",
        "foundDate": "2026-12-13",
        "title": "8 GB 显卡能本地做一首歌？先计时，再听人声",
        "fact": "ACE Music V1 Flash 发布模型、样例和代码，项目方列出显存与可生成时长的配置。",
        "angle": "用同一句中文提示录屏计时，试听人声、段落过渡和尾部；同时显示硬件、设置与加载耗时。",
        "limit": "8 GB 是项目给出的配置条件。生成时长、速度因参数和设备变化，商用前核对对应权重许可证。",
        "evidence": "产品方公开样片",
        "heat": "已回查出处，暂无可比较的两次公开互动采样。",
        "links": [
          {
            "label": "产品方公开样片",
            "url": "https://acemusic.ai/acemusic-v1-flash/"
          },
          {
            "label": "权重、说明与许可证",
            "url": "https://huggingface.co/ACE-Music/ACE-Music-V1-Flash"
          },
          {
            "label": "作者运行代码",
            "url": "https://github.com/ACE-Music/ACE-Music-V1-Flash"
          }
        ]
      },
      {
        "id": "iphone-2007-browser-dec12",
        "category": "创意演示",
        "eventDate": "2026-12-12",
        "foundDate": "2026-12-13",
        "title": "2007 年的 iPhone 能在网页里滑开，哪一步交互至今没变？",
        "fact": "2007.mobile 把原版 iPhone OS 1.0 做成可在浏览器操作的仿真实例。",
        "angle": "第一镜直接录滑动解锁。再把同一个任务在旧网页和手头手机上各做一遍，对照需要点几次。",
        "limit": "网页仿真适合展示功能路径。触感、性能和当年的网络环境需要别的材料验证。",
        "evidence": "原作者可操作页面",
        "heat": "已回查出处，暂无可比较的两次公开互动采样。",
        "links": [
          {
            "label": "原作者可操作页面",
            "url": "https://2007.mobile/"
          }
        ]
      },
      {
        "id": "fmc3-bimanual-neurips-dec11",
        "category": "硬科技",
        "eventDate": "2026-12-11",
        "foundDate": "2026-12-13",
        "title": "十项双臂任务拿了第一，真实机器人还有 44 次没做成",
        "fact": "FMC³ Robotics 报告 RoboSynChallenge 仿真阶段 808/1000 次成功，标准真机决赛 156/200 次成功，覆盖十项双臂操作。",
        "angle": "第一镜拿一个杯子左右手交接，再放参赛方画面与两张计分表，讲哪些细节决定能不能交接成功。",
        "limit": "仿真和实机的样本与场地不同。比赛成绩可用于讨论评测设计，工业产线的节拍与可靠性还要现场验证。",
        "evidence": "参赛方公布结果与画面",
        "heat": "已回查出处，暂无可比较的两次公开互动采样。",
        "links": [
          {
            "label": "参赛方公布结果与画面",
            "url": "https://www.fmc3-robotics.ai/News/show?id=39"
          },
          {
            "label": "赛事方任务与标准",
            "url": "https://robosyn-bench.net/"
          }
        ],
        "topic": "机器人",
        "stage": "赛事标准平台实机验证",
        "media": [
          {
            "kind": "image",
            "url": "https://www.fmc3-robotics.ai/uploads/20261211/c66321403a33335f7b41bd92b2c83b9d.png",
            "source": "https://www.fmc3-robotics.ai/News/show?id=39",
            "label": "FMC³ Robotics 公布的赛事画面",
            "alt": "FMC³ Robotics 公告中的比赛相关画面"
          }
        ]
      },
      {
        "id": "uma-modular-fingers-dec11",
        "category": "硬科技",
        "eventDate": "2026-12-11",
        "foundDate": "2026-12-13",
        "title": "机器人断了一根手指，工厂要拆掉多大一块？",
        "fact": "UMA 创始人公开了手套遥操作和抓举演示。后续报道介绍了把部分驱动集中到掌部和前臂、单根手指可更换的设计。",
        "angle": "开头演示一块替换零件，把手指、手掌、前臂框出来。追问换零件需要几个动作，恢复后怎么验收。",
        "limit": "演示负载只对应当次条件。更换工时、寿命和保有费用需要上机数据。",
        "evidence": "创始人原帖与抓举演示",
        "heat": "已回查出处，暂无可比较的两次公开互动采样。",
        "links": [
          {
            "label": "创始人原帖与抓举演示",
            "url": "https://x.com/RemiCadene/status/2130597336459931746"
          },
          {
            "label": "设计细节的行业报道",
            "url": "https://eliarobotics.com/news/uma-builds-its-own-tendon-driven-hand-for-industrial-humanoids-lifts-a/"
          }
        ],
        "topic": "机器人",
        "stage": "样机公开演示"
      }
    ]
  },
  {
    "date": "2026-12-12",
    "summary": "试一段原生音视频理解、给截图查来源，追宇树技能、川崎养老试点和 AMD 仓库模拟。",
    "items": [
      {
        "id": "astra-audio-video-dec11",
        "category": "产品更新",
        "eventDate": "2026-12-11",
        "foundDate": "2026-12-12",
        "title": "Astra 能听见球落地，能指出画面是哪一刻吗？",
        "fact": "OpenAI 发布 GPT-6.3 Astra，可直接处理声音和画面。官方互动演示用一段合成网球视频对照击球声、落地和运动轨迹。",
        "angle": "一上来给观众听同一段网球。再拿自己的拍手录像，让模型分别看原片和只读转录，检查时间点。",
        "limit": "官方网球素材是合成视频。音视频能力向支持的 ChatGPT、Codex 和 API 用户逐步开放。",
        "evidence": "OpenAI 发布与互动样片",
        "heat": "已回查公开来源，暂无可比较的两次互动采样。",
        "links": [
          {
            "label": "OpenAI 发布与互动样片",
            "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
          }
        ]
      },
      {
        "id": "synthid-c2pa-dec10",
        "category": "工作实测",
        "eventDate": "2026-12-10",
        "foundDate": "2026-12-12",
        "title": "AI 图片在群里变成一张截图，还能查到出处吗？",
        "fact": "Google 的 SynthID Detector 新增对 C2PA 内容凭证的检查，并保留对受支持水印的检测。图片、视频和音频的具体支持范围看官方说明。",
        "angle": "先传原文件，再查截图，分别展示水印与元数据结果。",
        "limit": "来源检测覆盖有限。只凭两项都没检出无法判断内容一定由真人制作。",
        "evidence": "Google SynthID 发布说明",
        "heat": "已回查公开来源，暂无可比较的两次互动采样。",
        "links": [
          {
            "label": "Google SynthID 发布说明",
            "url": "https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/"
          }
        ]
      },
      {
        "id": "gemini-transcribe-dec10",
        "category": "产品更新",
        "eventDate": "2026-12-10",
        "foundDate": "2026-12-12",
        "title": "AI 自动字幕听到三个人抢话，能把名字和时间都写对吗？",
        "fact": "Google 发布 Gemini Transcribe 1 与实时版，提供适用于不同长度和场景的转写模式。",
        "angle": "录一段可公开的 30 秒对话，混入人名和数字，按原音、时间戳和说话人逐项对照。",
        "limit": "说话人功能有时长和模式限制。官方叙述未替代普通话实测。",
        "evidence": "Google 转写发布",
        "heat": "已回查公开来源，暂无可比较的两次互动采样。",
        "links": [
          {
            "label": "Google 转写发布",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/"
          },
          {
            "label": "Google Cloud 转写参数",
            "url": "https://docs.cloud.google.com/gemini/platform/models/gemini/transcribe-1"
          }
        ]
      },
      {
        "id": "unitree-robot-skills-dec11",
        "category": "硬科技",
        "eventDate": "2026-12-11",
        "foundDate": "2026-12-12",
        "title": "宇树机器人会做三明治，视频里有多少等待被剪掉？",
        "fact": "宇树的公开技能库列出支持机型与任务，附做三明治、画画和下棋的实机片段。",
        "angle": "先放做三明治的片段，再标出模型选动作、机械臂执行和需要等的部分。",
        "limit": "样片加速并剪去部分推理和网络等待，不能按画面计真实完成耗时。",
        "evidence": "宇树官方技能与实机演示",
        "heat": "已回查公开来源，暂无可比较的两次互动采样。",
        "links": [
          {
            "label": "宇树官方技能与实机演示",
            "url": "https://github.com/unitreerobotics/unitree_robotskills#2-video-demo"
          }
        ],
        "topic": "机器人",
        "stage": "技能库开放与厂商实机演示"
      },
      {
        "id": "kawasaki-home-leo-kobe-dec11",
        "category": "硬科技",
        "eventDate": "2026-12-11",
        "foundDate": "2026-12-12",
        "title": "养老院的机器人先试做三件事，最该测哪一件？",
        "fact": "川崎重工公告列出 12 月 7 日至 11 日在神户养老机构试点对谈、陪同行走及生活记录。",
        "angle": "先用原型片交代机器长什么样，再拿虚构交班记录问护理员需要怎样复核。",
        "limit": "附片是厂商原型介绍。试点公告没有公开量化结果，厂商目标是 2028 财年投放。",
        "evidence": "川崎重工试点公告",
        "heat": "已回查公开来源，暂无可比较的两次互动采样。",
        "links": [
          {
            "label": "川崎重工试点公告",
            "url": "https://www.khi.co.jp/pressrelease/detail/20261207_1.html"
          },
          {
            "label": "川崎重工 Home LEO 原型片",
            "url": "https://www.youtube.com/watch?v=edW8007uOb0"
          }
        ],
        "topic": "机器人",
        "stage": "养老机构现场试点",
        "media": [
          {
            "kind": "image",
            "url": "https://i.ytimg.com/vi/edW8007uOb0/hqdefault.jpg",
            "source": "https://www.youtube.com/watch?v=edW8007uOb0",
            "embed": "https://www.youtube-nocookie.com/embed/edW8007uOb0",
            "label": "川崎重工 Home LEO 原型片",
            "alt": "川崎重工 Home LEO 原型公开介绍片的封面"
          }
        ]
      },
      {
        "id": "amd-kria-order-dec10",
        "category": "硬科技",
        "eventDate": "2026-12-10",
        "foundDate": "2026-12-12",
        "title": "让仓库小车自己回充，AMD 的演示走到了哪一步？",
        "fact": "AMD 开放 Kria AI Robotics 开发平台订购，官方开箱片展示供电和在模拟仓库运行的回充路线。",
        "angle": "定格小车靠近充电站，解释在真仓库还要证实对位、避障和失败后的接管。",
        "limit": "视频里的仓库是模拟环境。开发平台可订购与整机量产是不同阶段。",
        "evidence": "AMD 开售说明",
        "heat": "已回查公开来源，暂无可比较的两次互动采样。",
        "links": [
          {
            "label": "AMD 开售说明",
            "url": "https://www.amd.com/en/blogs/2026/order-the-amd-kria-ai-robotics-developer-platform-now.html"
          },
          {
            "label": "AMD 开箱与模拟仓库演示",
            "url": "https://www.youtube.com/watch?v=bthNL-A1FK4"
          }
        ],
        "topic": "机器人",
        "stage": "开发套件可订购与仿真演示",
        "media": [
          {
            "kind": "image",
            "url": "https://i.ytimg.com/vi/bthNL-A1FK4/hqdefault.jpg",
            "source": "https://www.youtube.com/watch?v=bthNL-A1FK4",
            "embed": "https://www.youtube-nocookie.com/embed/bthNL-A1FK4",
            "label": "AMD 开箱与模拟仓库演示",
            "alt": "AMD 开发套件开箱与模拟仓库回充演示封面"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-11",
    "summary": "看通义的有声 SVG、Claude 主动助理、已到发售日的眼镜，以及机器人与发动机的真实演示。",
    "items": [
      {
        "id": "qwen-svg-code-audio-dec10",
        "category": "创意演示",
        "evidence": "通义官方代码与样片",
        "eventDate": "2026-12-10",
        "foundDate": "2026-12-11",
        "title": "一段带声音的动画，只交一个 SVG 文件够吗？",
        "fact": "Qwen-SVG 样片把视觉、动作、字幕和声音表征放进同一个 SVG。浏览器画图，JavaScript 解码声音。",
        "angle": "先放官方样片，再用自己的替代素材只改一句字幕，看看声音要不要跟着改。",
        "limit": "这是研究展示。浏览器可能拦自动播放，具体输出和编辑限制按官方说明。",
        "heat": "已回查公开材料，暂无两次可比较的互动快照。",
        "links": [
          {
            "label": "Qwen-SVG 官方中文说明",
            "url": "https://github.com/QwenLM/Qwen-SVG/blob/main/README.zh-CN.md"
          },
          {
            "label": "通义可观看样片和源文件",
            "url": "https://github.com/QwenLM/Qwen-SVG#one-code-file-for-visuals-text-and-sound"
          }
        ]
      },
      {
        "id": "claude-duet-general-dec10",
        "category": "产品更新",
        "evidence": "Anthropic 官方公告与权限说明",
        "eventDate": "2026-12-10",
        "foundDate": "2026-12-11",
        "title": "Claude 能自己找活干后，你可以在哪一步叫停？",
        "fact": "独立应用 Duet 结束研究预览并取消候补。官方称符合条件的用户可借已连接的资料发现待办并接收主动提示。",
        "angle": "设置一张没有真实邮件的测试日历，录下两件事撞时间时它先提示什么，又能改哪一步。",
        "limit": "按套餐、地区和组织设置开放。外部可见动作和账户授权要回实际设置核实。",
        "heat": "已回查公开材料，暂无两次可比较的互动快照。",
        "links": [
          {
            "label": "Anthropic 发布及开放范围",
            "url": "https://claude.com/resources/articles/claude-duet-waitlist-lifted"
          },
          {
            "label": "Anthropic 权限与隐私说明",
            "url": "https://claude.com/resources/articles/claude-duet-safety-privacy-and-security"
          }
        ]
      },
      {
        "id": "google-samsung-glasses-sale-dec10",
        "category": "硬科技",
        "evidence": "上市公告、零售商及品牌演示",
        "eventDate": "2026-12-10",
        "foundDate": "2026-12-11",
        "title": "戴上 Gemini 眼镜逛超市，你还会掏几次手机？",
        "fact": "Google、三星与 Warby Parker、Gentle Monster 合作的智能眼镜进入既定发售日，公开支持语音助手、摄像头与手机配对。",
        "angle": "把同一张购物清单交给两个人，实测找货、添加商品和检查结果时分别在哪一步掏手机。",
        "limit": "首发地区、配对设备及翻译支持按官方页面。",
        "heat": "已回查公开材料，暂无两次可比较的互动快照。",
        "links": [
          {
            "label": "Google 官方眼镜资料",
            "url": "https://blog.google/innovation-and-ai/technology/xr-ar/google-intelligent-eyewear-collections-pre-order/"
          },
          {
            "label": "三星上市公告",
            "url": "https://news.samsung.com/global/samsung-announces-december-release-for-intelligent-eyewear-bringing-a-smarter-way-to-see-the-world"
          },
          {
            "label": "Warby Parker 门店体验与眼镜",
            "url": "https://www.warbyparker.com/intelligent-eyewear"
          }
        ],
        "topic": "智能眼镜",
        "stage": "上市与零售演示",
        "media": [
          {
            "kind": "image",
            "url": "https://i.ytimg.com/vi/gzx1OeV0Cl4/hqdefault.jpg",
            "source": "https://www.youtube.com/watch?v=gzx1OeV0Cl4",
            "embed": "https://www.youtube-nocookie.com/embed/gzx1OeV0Cl4",
            "label": "Warby Parker 官方产品片",
            "alt": "Warby Parker 与 Gemini 合作智能眼镜的官方视频预览"
          }
        ]
      },
      {
        "id": "blackforest-mimic-actions-dec10",
        "category": "硬科技",
        "evidence": "当事方公开材料与实机原片",
        "eventDate": "2026-12-10",
        "foundDate": "2026-12-11",
        "title": "会生成视频的模型，凭什么能教工厂机器人动手？",
        "fact": "Black Forest Labs 与 mimic 先前公开把视频表征用于机器人动作预测的研究。收购消息将两方能力放进同一团队。",
        "angle": "同屏放生成动作和真实机械手的动作，追问对准零件、误差和连续运行怎样验收。",
        "limit": "演示和测试有任务与场地范围，仍需实际工位长期数据。",
        "heat": "已回查公开材料，暂无两次可比较的互动快照。",
        "links": [
          {
            "label": "Black Forest Labs 收购公告",
            "url": "https://bfl.ai/blog/black-forest-labs-acquires-mimic-robotics"
          },
          {
            "label": "Black Forest Labs 机器人业务",
            "url": "https://bfl.ai/robotics"
          },
          {
            "label": "mimic 工业研究和实机示例",
            "url": "https://www.mimicrobotics.com/blog/introducing-flux-mimic"
          }
        ],
        "topic": "工业机器人",
        "stage": "研究演示与公司整合"
      },
      {
        "id": "boom-engine-core-ground-fire-dec08",
        "category": "硬科技",
        "evidence": "Boom 官方地面点火记录",
        "eventDate": "2026-12-08",
        "foundDate": "2026-12-11",
        "title": "喷气发动机点着了，离载人还有多远？",
        "fact": "Boom 公开 Superpower 与 Symphony 共享发动机核心的点火画面，作为地面试验的一项进展。",
        "angle": "把点火停在最热闹的一帧，再给观众画出核心、整机、飞试与适航之间的差别。",
        "limit": "后续验证阶段与商业交付要各自回官方记录。",
        "heat": "已回查公开材料，暂无两次可比较的互动快照。",
        "links": [
          {
            "label": "Boom 官方地面点火",
            "url": "https://boomsupersonic.com/"
          },
          {
            "label": "发动机制作公开视频",
            "url": "https://www.youtube.com/watch?v=-ieJwYq4j-o"
          }
        ],
        "topic": "航空工程",
        "stage": "核心地面验证",
        "media": [
          {
            "kind": "image",
            "url": "https://i.ytimg.com/vi/-ieJwYq4j-o/hqdefault.jpg",
            "source": "https://www.youtube.com/watch?v=-ieJwYq4j-o",
            "embed": "https://www.youtube-nocookie.com/embed/-ieJwYq4j-o",
            "label": "发动机制作公开视频",
            "alt": "喷气发动机开发视频的预览画面"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-10",
    "summary": "看 Claude 小工具如何复制编辑、Canva 怎样接住整套物料，以及斯坦福现场教机械臂、马自达用仿真复核 AI 设计。",
    "items": [
      {
        "id": "claude-explore-artifact-dec09",
        "category": "产品更新",
        "evidence": "Anthropic 官方说明与演示",
        "eventDate": "2026-12-09",
        "foundDate": "2026-12-10",
        "title": "同事做的 AI 小工具，点开就能改成自己的版本吗？",
        "fact": "Anthropic 新增 Explore，用来发现 Artifact 并创建自己的版本。Team 与 Enterprise 可按组织设置发现内部作品。",
        "angle": "用官方演示里的报价器，先当用户填数，再复制一份只改计价单位，并检查原版是否维持之前的设置。",
        "limit": "个人公开页、组织分享和地区权限各有条件。团队产品需要管理员设置。",
        "heat": "已回查一手材料，尚无两次可比较的互动快照。",
        "links": [
          {
            "label": "Claude Explore 发布",
            "url": "https://claude.com/resources/articles/explore-artifacts"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://assets.claude.com/4d298af9ccf11d13c973d099450e95032e458ea5.png",
            "source": "https://claude.com/resources/articles/explore-artifacts",
            "label": "Anthropic 官方界面",
            "alt": "Explore 作品页上可看到报价器、班次表和股票工具"
          }
        ]
      },
      {
        "id": "canva-cora-dec09",
        "category": "产品更新",
        "evidence": "Canva 官方发布与帮助",
        "eventDate": "2026-12-09",
        "foundDate": "2026-12-10",
        "title": "给 Canva 一个活动 brief，临时改期后整套物料能一起跟上吗？",
        "fact": "Canva 推送创意助手 Cora，官方展示从需求到一套设计，产出仍可在编辑器里修改。",
        "angle": "同一份活动资料生成海报和社媒图，再把周六改周日，数一数要改几个地方。",
        "limit": "正在渐进推出，按账号查看。元素是否一处修改多处更新需实际测试。",
        "heat": "已回查一手材料，尚无两次可比较的互动快照。",
        "links": [
          {
            "label": "Canva Cora 发布",
            "url": "https://www.canva.com/newsroom/news/cora-ai-creative-partner/"
          },
          {
            "label": "Canva Cora 帮助中心",
            "url": "https://www.canva.com/help/using-cora/"
          }
        ]
      },
      {
        "id": "hy3d-polygen3-dec09",
        "category": "创意演示",
        "evidence": "混元发布帖与产品入口",
        "eventDate": "2026-12-09",
        "foundDate": "2026-12-10",
        "title": "让腾讯混元把角色转成低模，抬一下胳膊就露底",
        "fact": "Hy3D PolyGen 3.0 上线旗舰版和快速版，支持用图片或高面数模型生成四边面低模。快速版最快 15 秒为厂商示例。",
        "angle": "让同一角色做抬手动作，先给结果、再放大肘关节与线框，让观众看它是否适合动画。",
        "limit": "厂商规格与对照测试分开。成品的骨骼绑定、权重与极端动作仍需人工或工具逐步验收。",
        "heat": "已回查一手材料，尚无两次可比较的互动快照。",
        "links": [
          {
            "label": "混元官方发布帖",
            "url": "https://x.com/TencentHunyuan/status/2130603359417541069"
          },
          {
            "label": "腾讯混元 3D Studio 使用入口",
            "url": "https://3d.hunyuan.tencent.com/studio/creation/model/low"
          }
        ]
      },
      {
        "id": "live-imitation-stanford-dec08",
        "category": "硬科技",
        "evidence": "斯坦福作者、论文和真机动图",
        "eventDate": "2026-12-08",
        "foundDate": "2026-12-10",
        "title": "教机器人倒饮料，人接管几次它才能自己做？",
        "fact": "研究在运行时根据操作者的纠正更新机械臂策略。论文报告九项双臂任务中有七项从开机 17 至 40 分钟达到 88% 至 100% 成功率。",
        "angle": "开场把人接管和机器独立操作分两个颜色标。问为什么第一次做错发生的位置比把正确动作再录一遍更有价值。",
        "limit": "成功率与指定机械臂、任务和测试条件有关。部分任务还使用强化学习。作者动图为实验演示。",
        "heat": "已回查一手材料，尚无两次可比较的互动快照。",
        "links": [
          {
            "label": "斯坦福作者项目与演示",
            "url": "https://aneeshers.github.io/live-imitation/"
          },
          {
            "label": "研究团队论文",
            "url": "https://aneeshers.github.io/live-imitation/assets/live_imitation.pdf"
          }
        ],
        "topic": "机器人",
        "stage": "研究原型与真机演示",
        "media": [
          {
            "kind": "image",
            "url": "https://raw.githubusercontent.com/Aneeshers/live-imitation/master/docs/img/policy_takeover.gif",
            "source": "https://github.com/Aneeshers/live-imitation",
            "label": "斯坦福作者实机动图",
            "alt": "机械臂在训练过程中由人接管完成动作"
          }
        ]
      },
      {
        "id": "mazda-astra-airflow-dec09",
        "category": "硬科技",
        "evidence": "合作方工程材料与图示",
        "eventDate": "2026-12-09",
        "foundDate": "2026-12-10",
        "title": "AI 改好车头，怎么反而让整辆车更费力？",
        "fact": "马自达与 OpenAI 的公开仿真案例中，Astra 找到能让车头局部气流损失更低的面板。马自达模拟整车时发现车尾阻力增幅抵消了车头收益。",
        "angle": "用气流线在车头和车尾各停一次，先让观众猜哪边拖了后腿，再解释空气怎样绕到尾部。",
        "limit": "项目公开的是仿真和方案筛选，车辆实际风阻、道路使用与量产需要其他验证。",
        "heat": "已回查一手材料，尚无两次可比较的互动快照。",
        "links": [
          {
            "label": "OpenAI 与马自达工程案例",
            "url": "https://openai.com/index/mazda-openai-automotive-design-astra/"
          }
        ],
        "topic": "汽车工程",
        "stage": "工程仿真与合作案例",
        "media": [
          {
            "kind": "image",
            "url": "https://images.ctfassets.net/kftzwdyauwt9/4Wec3v9DYaFOTV5L22dR3z/2fb339a114e5c0052d009a32e00d029c/mazda-04-agent-team-workflow-textured-2026-12-01.png",
            "source": "https://openai.com/index/mazda-openai-automotive-design-astra/",
            "label": "OpenAI 合作说明图",
            "alt": "参与车辆空气动力学优化的 AI 代理团队工作流程"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-09",
    "summary": "重点看 AI 图片拆图层、视频即时反应、AI 生成小游戏，以及同一动作在不同机器人仿真上的对照。",
    "items": [
      {
        "id": "nano-banana-3-layer-edit",
        "category": "创意演示",
        "evidence": "Google 官方发布 · 分层演示",
        "eventDate": "2026-12-08（发布方日期）",
        "foundDate": "2026-12-09",
        "title": "AI 海报可以拆成图层后，改一句文案还会动整张图吗？",
        "fact": "Google 把 Nano Banana 3 带到 Flow。官方演示把背景、单个主体和文字拆开，部分入口支持输出可继续编辑的 SVG。",
        "angle": "拿自己做的一张海报，先只换价格，再平移被遮住的商品，检查背景补全和同一个字体能不能保住。",
        "limit": "Google 说明部分交互演示使用预生成结果。Flow 新编辑器及工具为网页版，部分能力依订阅与地区开放。",
        "heat": "进入 XHunt 全球榜，当前记录仅作发现依据。",
        "links": [
          {
            "label": "模型方分层和透明样例",
            "url": "https://deepmind.google/models/nano-banana/nano-banana-3/"
          },
          {
            "label": "Flow 发布及开放范围",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/"
          }
        ]
      },
      {
        "id": "fastframes-interactive-demo",
        "category": "创意演示",
        "evidence": "Apple 研究 · 官方对照样片",
        "eventDate": "2026-12（研究页发布；论文初版 2026-11-17）",
        "foundDate": "2026-12-09",
        "title": "在 AI 视频里按方向键，画面会跟着转吗？",
        "fact": "Apple 研究团队公开 FastFrames 模型及官方演示。演示让原实现和加速后的版本同时接收同一操作，分别展示键盘移动镜头和拖动物体。",
        "angle": "先定格指令输入的同一帧，再数两边第一次正确响应之间的差。把反应速度和转身后是否还像同一个场景分两遍看。",
        "limit": "属于研究演示。论文给出的毫秒值与 480p、特定 B200 配置相对应，家庭设备需另测。",
        "heat": "12 月研究页与模型材料已可查，论文更早。",
        "links": [
          {
            "label": "研究团队互动对照",
            "url": "https://apple-aiml-research.github.io/ml-fastframes/"
          },
          {
            "label": "Apple 官方研究说明",
            "url": "https://machinelearning.apple.com/research/fastframes-video-generation"
          },
          {
            "label": "Apple 在 Hugging Face 的模型卡",
            "url": "https://huggingface.co/apple/FastFrames-S"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://apple-aiml-research.github.io/ml-fastframes/static/videos/interactive/fastframes_demo_923.mp4",
            "source": "https://apple-aiml-research.github.io/ml-fastframes/",
            "label": "Apple 研究团队演示 · 同步输入对照",
            "alt": "左边是模型原实现，右边是加速版，两边接收同一组键盘或拖动操作。"
          }
        ]
      },
      {
        "id": "arcay-playtime-models",
        "category": "工作实测",
        "evidence": "制作者提交 · 可玩网页",
        "eventDate": "2026-12-09（北京时间，Show HN）",
        "foundDate": "2026-12-09",
        "title": "同题让三个 AI 做游戏，玩得久的就赢吗？",
        "fact": "Arcay 的制作者把 Claude、GPT 与 Gemini 生成的游戏放到一个可玩网页，提出用玩家游玩时长比较结果。",
        "angle": "针对同一玩法盲玩三局。除了停留时间，还数第一次知道怎么赢用了多久，以及失败后是否愿意重开。",
        "limit": "平台提交者选择了模型、任务和计量方式，缓存和挂机等因素会影响停留时间。样本不足时只比较这几局。",
        "heat": "早间读到 Show HN 3 分、1 条评论，单次公开数据。",
        "links": [
          {
            "label": "Arcay 可玩项目",
            "url": "https://arcay.ai/"
          },
          {
            "label": "作者 Show HN 提交",
            "url": "https://news.ycombinator.com/item?id=50812703"
          }
        ],
        "media": [
          {
            "kind": "image",
            "url": "https://arcay.ai/og.png?3",
            "source": "https://arcay.ai/",
            "label": "Arcay 项目封面",
            "alt": "Arcay 项目的公开封面，提示比较不同 AI 模型生成的网页游戏。"
          }
        ]
      },
      {
        "id": "kinpi-cross-robot-simulation",
        "category": "硬科技",
        "evidence": "研究团队源代码 · 仿真演示",
        "eventDate": "2026-12-08（北京时间，GitHub 首发）",
        "foundDate": "2026-12-09",
        "title": "同一支舞给不同身材的机器人，谁先摔？",
        "fact": "NaturalPad 团队发布 Kin-Π。作者用模拟环境比较不同体重和关节构造的人形平台能否复用走路、下蹲或舞蹈动作，也公开了失败边界。",
        "angle": "先在作者同屏演示里选一个共同动作，标出每个身材第一次偏离目标的位置。再对照作者报告里哪种关节结构未通过。",
        "limit": "仓库里的场景和评价为仿真条件。缺少公开的同组实机视频与实际运动验收。",
        "heat": "早间 GitHub 快照记录 8 个星标，单次读数。",
        "links": [
          {
            "label": "作者仿真演示合集",
            "url": "https://naturalpad-studio.github.io/kin-pi/"
          },
          {
            "label": "作者 README 和演示",
            "url": "https://github.com/Naturalpad-studio/kin-pi"
          },
          {
            "label": "首版代码与模型发布",
            "url": "https://github.com/Naturalpad-studio/kin-pi/releases/tag/v1.0.0"
          }
        ],
        "media": [
          {
            "kind": "video",
            "url": "https://naturalpad-studio.github.io/kin-pi/media/candidates/disco_fever.mp4",
            "poster": "https://naturalpad-studio.github.io/kin-pi/media/candidates/disco_fever.webp",
            "source": "https://naturalpad-studio.github.io/kin-pi/",
            "label": "NaturalPad 仿真录像 · 多机型同步舞蹈",
            "alt": "不同体格和关节布局的虚拟人形机器人在同一个仿真场景里随同一个动作参考起舞。"
          }
        ],
        "topic": "人形机器人",
        "stage": "开源与仿真"
      }
    ]
  },
  {
    "date": "2026-12-08",
    "summary": "从 45 秒 AI 样片、中文字幕和科研产出三个场景看 AI 能做什么，再跟进 Tensor 量产车下线。",
    "items": [
      {
        "id": "alibaba-happywan-45s",
        "category": "创意演示",
        "evidence": "阿里云上架记录 · 平台发布 · 作者样片",
        "eventDate": "2026-12-07 上架",
        "title": "AI 一口气能生成 45 秒，人物能撑过几次切镜？",
        "fact": "阿里云百炼上架 HappyWan。官方文档列出文生、图生、参考素材生成及延长，最长 45 秒，最高支持 1080P。fal 同日开放调用，其发布稿列出的端点最高为 720p。",
        "angle": "用同一张人物参考图分别生成 15 秒和 45 秒，分段暂停，盯衣服、道具和切镜后的脸。把成片长度和真正能剪进视频的秒数都记下来。",
        "limit": "分辨率、功能和费用随服务端点变化。公开样片展示效果上限，不能说明一次生成的成功率。",
        "heat": "官方上架与接入方发布已核对。未取得同一作品两次互动记录。",
        "links": [
          {
            "label": "阿里云上架记录",
            "url": "https://docs.modelstudio.console.alibabacloud.com/zh/model-studio/newly-released-models?cb=3"
          },
          {
            "label": "fal 接入公告",
            "url": "https://www.prnewswire.com/news-releases/fal-launches-alibabas-happywan-ai-video-model-302959545.html"
          },
          {
            "label": "看创作者样片与对照",
            "url": "https://www.youtube.com/watch?v=B2e6hsOx9Yc"
          }
        ],
        "foundDate": "2026-12-08"
      },
      {
        "id": "anthropic-social-science-coding-rct",
        "category": "前沿观察",
        "evidence": "研究团队公告 · 随机试验工作论文",
        "eventDate": "2026-12-07 发布",
        "title": "AI 让学者多开了 14% 的课题，论文进度呢？",
        "fact": "一项针对北美社会科学研究者的随机试验给其中 400 人提供 Claude Code 使用权限。六个月后，获得权限的一组启动的实证课题比对照组多约 14%，论文提交或公开发布的差异未达统计显著。",
        "angle": "用两列进度条，一列是立项，一列是论文提交。用同一项工作分别算开始速度和最后交付，追问数据获取、协作与审稿哪些环节还会卡住。",
        "limit": "课题数据来自参与者报告，研究仅观察六个月，不能推断长期效果。Anthropic 提供账户和资源，也有研究人员参与署名。",
        "heat": "依据研究原文和预注册结果，无两次传播快照。",
        "links": [
          {
            "label": "研究团队解读",
            "url": "https://www.anthropic.com/research/social-science-rct"
          },
          {
            "label": "原始工作论文",
            "url": "https://www.anthropic.com/research/working-papers/2026-03"
          }
        ],
        "foundDate": "2026-12-08",
        "media": [
          {
            "kind": "image",
            "url": "https://assets.claude.com/64b27b2087a485a0ef54655ff12224c0a5d83c5e.png?fit=max&fm=webp&q=70&w=2560",
            "source": "https://www.anthropic.com/research/social-science-rct",
            "label": "试验图 5 · 研究团队",
            "alt": "试验组启动新课题的估计差异为正，论文提交和公开发布的估计区间跨过零"
          }
        ]
      },
      {
        "id": "cohere-transcribe-2-mandarin",
        "category": "工作实测",
        "evidence": "Cohere 公告 · 开放权重 · 演示",
        "eventDate": "2026-12-07 发布",
        "title": "同一句中文夹几个英文词，转录还对得上口型吗？",
        "fact": "Cohere 发布 Transcribe 2 和较小的 Nano 版本，开放模型权重。模型卡列出普通话在内的 14 种语言，并支持逐词时间戳、保留口头停顿词或输出整理稿。",
        "angle": "录一句中英夹杂、再自我改口的口播。同一音频分别跑两个版本，把漏词和字幕时间偏差标在时间线上。",
        "limit": "已核对语言清单和可访问的官方演示。粤语未列在公开训练语言清单中，本轮没有实测粤语或厂商跑分。",
        "heat": "官方模型与演示均已列出，无两次互动快照。",
        "links": [
          {
            "label": "Cohere 官方发布",
            "url": "https://cohere.com/blog/transcribe-2"
          },
          {
            "label": "原始模型卡",
            "url": "https://huggingface.co/CohereLabs/cohere-transcribe-2.0"
          },
          {
            "label": "打开作者演示",
            "url": "https://huggingface.co/spaces/CohereLabs/cohere-transcribe-2.0"
          }
        ],
        "foundDate": "2026-12-08"
      },
      {
        "id": "tensor-robocar-vinfast-sop-2026-12",
        "category": "硬科技",
        "topic": "无人驾驶",
        "stage": "首批量产车下线 · 交付待确认",
        "evidence": "Tensor 联合产线材料 · 下线现场图",
        "eventDate": "2026-11-28 下线，2026-12-07 公布",
        "title": "方向盘能收起来的 Tensor，首批量产车下线了",
        "fact": "Tensor 宣布首批 Robocar 在越南海防 VinFast 工厂下线。按厂商设计，获批的 L4 区域里可收起方向盘和踏板，在区域外由人驾驶或使用 L2 辅助。",
        "angle": "用工厂照开场，再画获批区内外两段路线。观众坐在车里时，什么时候可以不管方向盘，什么时候得重新担任司机？",
        "limit": "厂商预计 2027 年初先在阿联酋交付，运营仍依赖各地审批。厂商所称逾 8,000 辆包含预订与意向书，实际交付量未披露。",
        "heat": "一手公告及产线画面已确认，无两次互动快照。",
        "links": [
          {
            "label": "Tensor 原始公告",
            "url": "https://www.tensor.auto/press/tensor-robocar-sop"
          },
          {
            "label": "产线现场照片及厂方说明",
            "url": "https://www.tensor.auto/blog-events/tensor-robocar-sop"
          },
          {
            "label": "核对交付与意向口径",
            "url": "https://servospace.io/news/tensor-robocar-start-of-production-vinfast-8000-reservations"
          }
        ],
        "foundDate": "2026-12-08",
        "media": [
          {
            "kind": "image",
            "url": "https://cdn.prod.website-files.com/687da7157e1edd9508fd17e1/6b16e36849589190f8e07712_Tensor_SOP_group.jpg",
            "source": "https://www.tensor.auto/press/tensor-robocar-sop",
            "label": "量产下线现场 · Tensor",
            "alt": "Tensor 和 VinFast 的团队在 Robocar 量产下线现场合影"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-07",
    "summary": "看 AI 像素角色怎么从一张图变成游戏动作，也看看机器狗进冰川、无人出租车和能收起方向盘的概念座舱。",
    "items": [
      {
        "id": "pudu-d5-glacier-expedition",
        "category": "硬科技",
        "topic": "机器人",
        "stage": "现场作业演示",
        "evidence": "原厂公告 · 科考现场视频",
        "eventDate": "2026-12-03 发布，科考为 10 月下旬",
        "foundDate": "2026-12-07",
        "title": "机器狗跟着科考队进冰川，最有用的是哪一段？",
        "fact": "普渡公布 D5 四足机器人随队进入约 3,860 米海拔的冰川。按厂商公开记录，它运输设备和冰芯样本，还进入天然冰洞协助拍摄。",
        "angle": "第一镜给机器狗在冰面送样本。接着画一条从取样点到营地的路线，看看它能替队员走掉哪些路。",
        "limit": "这是一趟有人员随行的科考案例。现有素材无法判断各段任务的遥控或自主比例，也没有连续作业时长和故障率。",
        "heat": "有原厂新闻稿和科考视频。未取得同一视频的两次互动快照。",
        "media": [
          {
            "kind": "image",
            "url": "https://cdn.pudutech.com/pudu_d5_glacier_expedition_cover_f6bb16632e.png",
            "source": "https://www.youtube.com/watch?v=IxqwqF3O-NM",
            "embed": "https://www.youtube-nocookie.com/embed/IxqwqF3O-NM",
            "label": "科考图片 · 普渡机器人",
            "alt": "普渡机器狗参加冰川科考的官方图片"
          }
        ],
        "links": [
          {
            "label": "看普渡科考视频",
            "url": "https://www.youtube.com/watch?v=IxqwqF3O-NM"
          },
          {
            "label": "普渡新闻稿",
            "url": "https://www.pudurobotics.com/en/news/2026-pudu-d5-scientific-expedition-china-glacier"
          },
          {
            "label": "带原片播放器的报道",
            "url": "https://www.robotlar.org/en/news/pudu-d5-dort-ayakli-robot-buzul-bilimsel-kesif"
          }
        ]
      },
      {
        "id": "xpeng-yoyo-public-demo-announcement",
        "category": "硬科技",
        "topic": "无人驾驶",
        "stage": "已获示范资质 · 官宣开放",
        "evidence": "公司披露 · 活动报道",
        "eventDate": "2026-12-05 活动宣布，12-06 报道",
        "foundDate": "2026-12-07",
        "title": "小鹏无人出租车要开放，普通乘客到底能在哪叫到？",
        "fact": "小鹏 12 月 5 日在广州司庆宣布小鹏悠游拟于当月面向社会开放。公司此前披露已取得广州 L4 Robotaxi 示范运营资格，并公开过员工内测首单的操作画面。",
        "angle": "从手机下单到车来接人，用三格梳理内测、主驾无人载客测试和公众示范运营。观众看完能知道自己还要等哪一步才坐得上。",
        "limit": "实际可约日期、上下车点、账号准入和费用仍需以运营公告为准。卡片画面来自 7 月内测，12 月的新增进展是现场公布开放计划。",
        "heat": "12 月 6 日多家媒体跟进同一活动，暂无可比互动数据。",
        "media": [
          {
            "kind": "image",
            "url": "https://xps01.xiaopeng.com/cms/content/pic/2026/07-14/09-44-080783805413262.png",
            "source": "https://www.xiaopeng.com/news/company_news/5578.html",
            "label": "7 月内测视频截图 · 小鹏汽车",
            "alt": "小鹏汽车官网发布的 Robotaxi 员工首单内测画面"
          }
        ],
        "links": [
          {
            "label": "小鹏官方内测图文",
            "url": "https://www.xiaopeng.com/news/company_news/5578.html"
          },
          {
            "label": "12 月开放计划的现场报道",
            "url": "https://auto.ifeng.com/c/8ydeYprlPj6"
          },
          {
            "label": "小鹏向投资者披露的广州示范资质",
            "url": "https://ir.xiaopeng.com/zh-hans/node/10271/pdf"
          },
          {
            "label": "小鹏 12 月官方回顾视频入口",
            "url": "https://eletric-vehicles.com/videos/xpeng/"
          }
        ]
      },
      {
        "id": "changan-nevo-x-future-cockpit",
        "category": "硬科技",
        "topic": "未来座舱",
        "stage": "概念车 · 展台演示",
        "evidence": "长安官方发布 · 车展实拍",
        "eventDate": "2026-12-01 泰国车展首秀，12-03 中文跟进",
        "foundDate": "2026-12-07",
        "title": "方向盘收回去了，开车的人坐哪儿？",
        "fact": "长安在泰国车展首发启源 NEVO X 六座概念车。官方展示的未来座舱设计能收起操控件，为驾驶位周围腾出空间。",
        "angle": "先放座舱从驾驶位变成休息位的画面，再追问一个实际问题：如果车辆要求人重新接管，座椅和方向盘得多久回到驾驶位置？",
        "limit": "现有证据来自概念车发布和展台展示。未核到该概念车的量产时间、道路运营许可或接管数据。",
        "heat": "有长安发布稿与中外现场跟进，暂无可比互动数据。",
        "media": [
          {
            "kind": "image",
            "url": "https://i.ytimg.com/vi/z13xLLNRo0M/hqdefault.jpg",
            "source": "https://www.youtube.com/watch?v=z13xLLNRo0M",
            "embed": "https://www.youtube-nocookie.com/embed/z13xLLNRo0M",
            "label": "泰国车展现场视频封面",
            "alt": "NEVO X 概念车在泰国车展的展示视频封面"
          }
        ],
        "links": [
          {
            "label": "看泰国车展座舱实拍",
            "url": "https://www.youtube.com/watch?v=z13xLLNRo0M"
          },
          {
            "label": "长安官方首秀公告",
            "url": "https://www.globalchangan.com/newsroom/Thailand-International-Motor-Expo-2026.html"
          },
          {
            "label": "中文官图与细节",
            "url": "https://m.ithome.com/html/1036578.htm"
          }
        ]
      },
      {
        "id": "hiyd-watch-sensor-kickstarter",
        "category": "硬科技",
        "topic": "众筹硬件",
        "stage": "众筹中 · 厂商样机",
        "evidence": "发起人视频 · Kickstarter",
        "eventDate": "2026-12-01 发起方更新，12-07 核对仍可支持",
        "foundDate": "2026-12-07",
        "title": "把 2.7 毫米的传感器贴到老手表背面",
        "fact": "HIYD 团队发布了一片放在传统腕表与手腕之间的传感器。品牌给出的厚度是 2.7 毫米，以可拆卸方式固定在表背，产品还可从表背移到配套腕带。",
        "angle": "第一镜用两块表做翻面特写，让观众看到传感器贴在哪里。拿一块平底、一块拱背的手表来拆解，什么样的表戴得住、会不会顶手？",
        "limit": "众筹仍在进行。兼容范围和健康追踪表现来自发起方资料，交付和长期准确度留待实际产品验证。",
        "heat": "发起方 12 月 1 日称认缴超过 100 万美元。这是众筹认缴口径，与交付量分开记录。",
        "media": [
          {
            "kind": "image",
            "url": "https://hiydhealth.com/cdn/shop/files/hiyd-watch-dress_0b98d18d-5b02-49e8-879a-8bd3b363a32a.png?v=1787594531&width=3840",
            "source": "https://www.youtube.com/watch?v=WkPDQZZdhZA",
            "embed": "https://www.youtube-nocookie.com/embed/WkPDQZZdhZA",
            "label": "贴表背示意 · HIYD",
            "alt": "HIYD 传感器放在传统手表背面"
          }
        ],
        "links": [
          {
            "label": "看发起人众筹视频",
            "url": "https://www.youtube.com/watch?v=WkPDQZZdhZA"
          },
          {
            "label": "看众筹状态和项目更新",
            "url": "https://www.kickstarter.com/projects/salahb/hiyd-add-health-tracking-to-the-watch-you-love"
          },
          {
            "label": "发起人公布的众筹数据",
            "url": "https://www.einpresswire.com/article/959862580/health-wearables-start-up-hiyd-raises-1m-after-2-weeks-on-kickstarter"
          }
        ]
      },
      {
        "id": "pico-space-pro-split-headset",
        "category": "硬科技",
        "topic": "消费硬件",
        "stage": "中国发布 · 媒体上手",
        "evidence": "PICO 规格 · 上手视频",
        "eventDate": "2026-12-02 发布",
        "foundDate": "2026-12-07",
        "title": "264 克的 MR 头显，省下来的重量去了哪？",
        "fact": "PICO 发布分体式 Space Pro。官方标注的 264 克是头戴部分重量，部分计算硬件和电池放在外置盒，头显通过线缆连接。",
        "angle": "开场同时称头戴和计算盒，再做一段起身拿东西的镜头。讲观众能体会到的交换：头上更轻，口袋多一个盒子，还要处理一根线。",
        "limit": "头戴重量来自厂商口径。总携带重量、持续佩戴舒适度和线缆限制，需要按实际配置体验。",
        "heat": "有官方发布与多家媒体上手。暂无可比热度快照。",
        "media": [
          {
            "kind": "image",
            "url": "https://lf16-statics.picovr.com/obj/pico-fe-sg/official-website/static/image/hero.e8c588fe96.webp",
            "source": "https://www.picoxr.com/cn/products/pico-space-pro",
            "label": "产品图 · PICO",
            "alt": "PICO Space Pro 头显官方产品图片"
          }
        ],
        "links": [
          {
            "label": "看媒体上手视频",
            "url": "https://www.bilibili.com/video/BV1Sv1CzTEX6/"
          },
          {
            "label": "PICO 官方参数与外置盒说明",
            "url": "https://www.picoxr.com/cn/products/pico-space-pro"
          },
          {
            "label": "发布会录像",
            "url": "https://www.youtube.com/watch?v=bTPzSkj8uco"
          }
        ]
      },
      {
        "id": "agent-sprite-forge-v070",
        "category": "创意演示",
        "evidence": "作者发布 · 双版本对照",
        "eventDate": "2026-12-05 v0.7.0 发布",
        "foundDate": "2026-12-07",
        "title": "AI 画的像素人一动就变脸？把每一格像素重新对齐试试",
        "fact": "Agent Sprite Forge v0.7 先让图像模型按角色网格重画，再逐格读取为单色像素。作者用同一设计和图像模型做了版本对照，并公开了角色待机、挥刀和行走的动图。",
        "angle": "拿工作台自己设计的吉祥物，先把脸放大十倍，再并排播同一角色的两段待机动画。暂停看眼睛有没有跳格，最后试试把透明帧放进一个网页小游戏。",
        "limit": "作者的一组守卫待机对照中，相对静帧变化的像素格从 44% 降到 10%。这是该样本的结果。头发和饰物的动效仍可能用到图生视频模型。",
        "heat": "12 月 7 日核对时，GitHub 仓库约 6,600 星，为项目累计值。暂无本次版本的增长曲线。",
        "media": [
          {
            "kind": "image",
            "url": "https://raw.githubusercontent.com/0x0funky/agent-sprite-forge/v0.7.0/src/pixel-v07/motion.gif",
            "source": "https://github.com/0x0funky/agent-sprite-forge/blob/v0.7.0/src/pixel-v07/motion.gif",
            "label": "作者动图 · 0x0funky",
            "alt": "像素角色分别展示行走、挥刀、抡锤和受击动作"
          },
          {
            "kind": "image",
            "url": "https://raw.githubusercontent.com/0x0funky/agent-sprite-forge/v0.7.0/src/pixel-v07/cast.gif",
            "source": "https://github.com/0x0funky/agent-sprite-forge/blob/v0.7.0/src/pixel-v07/cast.gif",
            "label": "作者样片 · 0x0funky",
            "alt": "四个像素角色同屏待机，头发、丝带和尾巴随动作轻摆"
          }
        ],
        "links": [
          {
            "label": "GitHub 版本说明和指标",
            "url": "https://github.com/0x0funky/agent-sprite-forge/releases/tag/v0.7.0"
          },
          {
            "label": "看原始版本对照和制作步骤",
            "url": "https://github.com/0x0funky/agent-sprite-forge#new-in-v07-real-pixels-from-ai-pictures-better-than-v06"
          }
        ]
      },
      {
        "id": "deltasr-motion-adaptive-upscale",
        "category": "前沿观察",
        "evidence": "作者代码 · 浏览器演示说明",
        "eventDate": "2026-12-04 GitHub 收录更新，2026-12-06 社区报道",
        "foundDate": "2026-12-07",
        "title": "一段 180p 视频拉到 720p，AI 优先算哪里？",
        "fact": "Tarun Tomar 公开了 DeltaSR。作者的本地浏览器演示可并排看低分辨率输入与 720p 输出，还能高亮本帧实际重算的区域。",
        "angle": "在固定机位前先静站、再挥手，最后晃一下摄像机。打开演示的区域高亮，三段并排看重算范围和帧率怎么变。",
        "limit": "作者的 M1 Max 稀疏模式实测在固定机位片段为 31–43 帧/秒，镜头运动明显时约 12 帧/秒。普通 GPU 路径与稀疏模式的实际算力开销不同。",
        "heat": "12 月 6 日出现社区报道。12 月 7 日核对时 GitHub 显示 11 星，只有一份互动快照。",
        "links": [
          {
            "label": "作者代码与基准测试",
            "url": "https://github.com/TarunTomar122/deltasr"
          },
          {
            "label": "作者本地演示说明",
            "url": "https://github.com/TarunTomar122/deltasr/blob/main/demo/README.md"
          },
          {
            "label": "12 月 6 日社区跟进",
            "url": "https://nnets.ru/news/deltasr-apskejler-video-v-4-raza-kotoryj-pereschityvaet-tol-ko-izmenenija-kadra"
          }
        ]
      },
      {
        "id": "datasette-agent-chart-gap-demo",
        "category": "工作实测",
        "evidence": "作者录屏 · 公开预览",
        "eventDate": "2026-12-05 作者博客发布演示",
        "foundDate": "2026-12-07",
        "title": "折线突然断了，AI 能追到哪几天漏了数据吗？",
        "fact": "Simon Willison 在 Datasette Agent 的公开演示里用对话检查 SQLite 数据，调用图表插件画图，并给图上的缺口加注解。",
        "angle": "用一份自制播放量表，在两个相邻时间段分别放入零播放和缺记录。让 AI 标出图上的两处变化，再把查询结果和原表并排核对。",
        "limit": "公开预览需要用 GitHub 登录。作者演示的是单个数据案例，判断异常原因时仍需要核对原始记录。",
        "heat": "已有作者博客和视频。当前只有公开演示与转述，缺少两次可比的互动观测。",
        "media": [
          {
            "kind": "image",
            "url": "https://static.simonwillison.net/static/2026/datasette-advent.webp",
            "source": "https://simonwillison.net/2026/Dec/5/datasette-agent/",
            "label": "作者截图 · Simon Willison",
            "alt": "Datasette 演示日历截图，顶部展示 Datasette Agent 录屏入口"
          }
        ],
        "links": [
          {
            "label": "Simon Willison 的演示说明",
            "url": "https://simonwillison.net/2026/Dec/5/datasette-agent/"
          },
          {
            "label": "看作者录屏",
            "url": "https://www.youtube.com/watch?v=K3cf-0cBg9A"
          },
          {
            "label": "公开预览",
            "url": "https://agent.datasette.io/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-06",
    "summary": "首期精选 6 条。先看一张截图怎么变成动效，再看哪些 AI 演示值得用自己的素材复现。",
    "items": [
      {
        "id": "willphan-wireframe-reveal",
        "category": "创意演示",
        "evidence": "作者开源 · 独立复现",
        "eventDate": "2026-12-04 原帖（北京时间）",
        "foundDate": "2026-12-06",
        "title": "一张界面截图，变成 8 秒产品揭幕动画",
        "fact": "Will Phan 公开了 ui-wireframe-reveal。线框先画出来，玻璃质感的组件升起，再合成完整界面。第三方 Sulat 用同一项目跑了完整渲染。",
        "angle": "拿你自己的工作台截图，先放成片，再从计时器开始。观众能一眼看到它省了哪一步，也能看到时间实际花在哪。",
        "limit": "作者样片做过动效和背景手调。Sulat 在一台 4 vCPU 机器上的单次完整渲染用了 30 分 41 秒。8 秒指目标片长。",
        "heat": "可核到作者发布和一篇独立复现，尚缺传播增速记录。",
        "media": [
          {
            "kind": "video",
            "url": "https://raw.githubusercontent.com/willdphan/willphan-skills/refs/heads/main/media/analog-chat-panel.mp4",
            "source": "https://github.com/willdphan/willphan-skills/blob/main/media/analog-chat-panel.mp4",
            "label": "作者样片 · Will Phan",
            "alt": "聊天界面从线框绘制过渡到玻璃质感的成品界面"
          }
        ],
        "links": [
          {
            "label": "看作者样片",
            "url": "https://github.com/willdphan/willphan-skills/blob/main/media/analog-chat-panel.mp4"
          },
          {
            "label": "看独立复现",
            "url": "https://news.sulat.com/2026/12/04/ui-wireframe-reveal/"
          },
          {
            "label": "作者原帖",
            "url": "https://x.com/willdphan/status/2128564598034825353"
          },
          {
            "label": "作者项目",
            "url": "https://github.com/willdphan/willphan-skills"
          }
        ]
      },
      {
        "id": "google-labs-pillowfort",
        "category": "产品更新",
        "evidence": "官方发布 · 作品展厅",
        "eventDate": "2026-12-03 发布",
        "foundDate": "2026-12-06",
        "title": "画个锅，Google 的实验工具能做出接饺子小游戏吗？",
        "fact": "Google Labs 发布 Pillowfort，支持从想法或草图创建可试玩的 2D 和 3D 游戏，并在画布里迭代。官方产品页放了样片和作品展厅。",
        "angle": "第一镜给一张纸画的锅。实测时只要求生成一个接饺子的规则，再圈住锅让它加宽，看看它能不能只改这一处。",
        "limit": "官方称先向美国、印度、日本、墨西哥、尼日利亚、巴基斯坦和菲律宾的 18 岁以上用户推出。其他地区为候补，本工作台未实测账号访问条件。",
        "heat": "12 月 6 日检索时，YouTube 官方样片索引显示约 7.2 万观看。这是单次快照，暂无增速。",
        "media": [
          {
            "kind": "image",
            "url": "https://i.ytimg.com/vi/3Jp1vckrxhs/hqdefault.jpg",
            "source": "https://www.youtube.com/watch?v=3Jp1vckrxhs",
            "label": "官方演示封面 · Google Labs",
            "alt": "Google Labs Pillowfort 产品演示的封面"
          }
        ],
        "links": [
          {
            "label": "Google Labs 发布原文",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/try-pillowfort/"
          },
          {
            "label": "看官方样片",
            "url": "https://www.youtube.com/watch?v=3Jp1vckrxhs"
          },
          {
            "label": "看官方展厅",
            "url": "https://labs.google.com/pillowfort/about"
          },
          {
            "label": "看第三方做成 3D 游戏的试用记录",
            "url": "https://pro.alcuesto.jp/blog/google-pillowfort-gokimakuru"
          }
        ]
      },
      {
        "id": "higurashi-haru-full-duplex-preview",
        "category": "工作实测",
        "evidence": "厂商发布 · 中文样片",
        "eventDate": "2026-12-03 预览发布",
        "foundDate": "2026-12-06",
        "title": "打断正在说话的 AI，它会听进去你的改口吗？",
        "fact": "日本团队 higurashi 发布 Haru-122B-A10B-Preview。它能同时听和说，官方展示了中文约火锅的对话，并提供浏览器实聊入口。",
        "angle": "让它复述聚餐安排。趁它正在说话时，把地点和人数都改掉，用双轨字幕确认它接住了哪一项。",
        "limit": "厂商说明预览版质量和稳定性会波动。中文样片来自开发团队，公开实聊入口本轮未操作。",
        "heat": "记录到官方发布和样片，尚无平台增速依据。",
        "media": [
          {
            "kind": "video",
            "url": "https://www.higurashi.ai/haru122b/zh-hotpot.mp4",
            "source": "https://www.higurashi.ai/haru122b/#demos",
            "label": "中文对话样片 · higurashi",
            "alt": "Haru 用中文和用户商量周末去吃火锅"
          }
        ],
        "links": [
          {
            "label": "官方发布与中文样片",
            "url": "https://www.higurashi.ai/haru122b/"
          },
          {
            "label": "官方网页实聊入口",
            "url": "https://haru.higurashi.ai/"
          },
          {
            "label": "开发者版本记录",
            "url": "https://github.com/higurashi-ai/haru"
          }
        ]
      },
      {
        "id": "bfl-flux-3-1-image-edit",
        "category": "产品更新",
        "evidence": "厂商样张",
        "eventDate": "2026-12-03 发布",
        "foundDate": "2026-12-06",
        "title": "一排蓝椅子里只改黄一把，其他地方会跟着变吗？",
        "fact": "Black Forest Labs 发布 FLUX 3.1 Image，原文展示了输入图、蒙版和输出对照，包含局部改色样张。",
        "angle": "拿自有商品照，只圈包装上的一块改颜色。把前后图叠起来，再放大商标小字、投影和没圈的部分。",
        "limit": "样张来自厂商。原文提及约 3 秒对应 1 MP 生成，不能直接套到你这次图片编辑的端到端耗时。",
        "heat": "已找到官方示例，尚无可用的互动增量。",
        "media": [
          {
            "kind": "image",
            "url": "https://bfl.ai/_next/image?q=75&url=%2Fblog%2Fflux-3-1%2Fmask-seat-in.webp&w=828",
            "source": "https://bfl.ai/blog/flux-3-1",
            "label": "输入图 · Black Forest Labs",
            "alt": "一排排同色的蓝椅子"
          },
          {
            "kind": "image",
            "url": "https://bfl.ai/_next/image?q=75&url=%2Fblog%2Fflux-3-1%2Fmask-seat-out.webp&w=828",
            "source": "https://bfl.ai/blog/flux-3-1",
            "label": "编辑结果 · Black Forest Labs",
            "alt": "同一排蓝椅子中的一把被改成明黄色"
          }
        ],
        "links": [
          {
            "label": "厂商原文与蒙版样张",
            "url": "https://bfl.ai/blog/flux-3-1"
          },
          {
            "label": "官方 Image Studio 入口",
            "url": "https://flux-tools.bfl.ai/image-studio"
          }
        ]
      },
      {
        "id": "simon-datasette-agent-advent-4",
        "category": "工作实测",
        "evidence": "制作者实录 · 可试用",
        "eventDate": "2026-12-05 演示（作者站）",
        "foundDate": "2026-12-06",
        "title": "AI 在图上圈出一个异常，你能点回对应数据吗？",
        "fact": "Simon Willison 演示用 Datasette Agent 对 SQLite 数据提问，并通过图表插件给某个数据缺口加标注。",
        "angle": "用一份自己造的小数据集埋一个漏项。让它指出异常，再对照原始行记录，看它找到了现象还是解释了原因。",
        "limit": "这是 12 月的演示更新。产品页面将首次公告标为 5 月 21 日。公开预览需要 GitHub 登录，演示里的图表功能用到了插件。",
        "heat": "一段制作者演示，可做复测。暂未记录社区互动增量。",
        "media": [
          {
            "kind": "image",
            "url": "https://i.ytimg.com/vi/K3cf-0cBg9A/hqdefault.jpg",
            "source": "https://www.youtube.com/watch?v=K3cf-0cBg9A",
            "label": "操作实录封面 · Simon Willison",
            "alt": "Datasette Agent 操作实录的封面"
          }
        ],
        "links": [
          {
            "label": "作者当天记录",
            "url": "https://simonwillison.net/2026/Dec/5/datasette-agent/"
          },
          {
            "label": "看操作实录",
            "url": "https://www.youtube.com/watch?v=K3cf-0cBg9A"
          },
          {
            "label": "项目与在线预览入口",
            "url": "https://agent.datasette.io/"
          }
        ]
      },
      {
        "id": "dataland-mean-prognosticator",
        "category": "前沿观察",
        "evidence": "展方原文 · 作品画面",
        "eventDate": "2026-12-02 开展",
        "foundDate": "2026-12-06",
        "title": "暴雨被平均掉以后，一场天气展览长什么样？",
        "fact": "Lucia Rebolino 在 Dataland 的 Plus Ultra 展览中用 12 路网页影像与空间音频，表现统计预报模型可能把罕见极端天气预测拉向平均值的问题。",
        "angle": "用自己的简化图表开场。一根突然很高的降雨柱，平均后矮了多少？然后再讲这位艺术家为什么要把这个现象做成装置。",
        "limit": "这是艺术装置提出的问题。展方介绍不能直接用来判断某款业务天气模型的准确率。图表如为自制示意，画面上标明。",
        "heat": "展方与合作方各有公开说明。未取得社交热度数据。",
        "media": [
          {
            "kind": "image",
            "url": "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/02_Lucia_Slide1_Artwork_Mean_Pro.width-1200.format-webp.webp",
            "source": "https://blog.google/company-news/outreach-and-initiatives/arts-culture/dataland-ai-artist-residency-plus-ultra/",
            "label": "展览画面 · Lucia Rebolino",
            "alt": "《Mean Prognosticator》里的卫星图像风格云团与气候数据"
          }
        ],
        "links": [
          {
            "label": "展方原文",
            "url": "https://www.dataland.art/blog/announcing-plus-ultra-datalands-ai-artist-residency-exhibition"
          },
          {
            "label": "看合作方发布的作品画面",
            "url": "https://blog.google/company-news/outreach-and-initiatives/arts-culture/dataland-ai-artist-residency-plus-ultra/"
          }
        ]
      }
    ]
  }
];
