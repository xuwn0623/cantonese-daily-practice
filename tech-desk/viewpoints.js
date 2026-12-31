window.VIEWPOINT_EDITIONS = [
  {
    "date": "2026-12-31",
    "summary": "用四行账单试试，AI能否在交表前发现自己删错了记录。另附年底备份提醒。",
    "items": [
      {
        "id": "viewpoint-1231-receipt",
        "category": "职场与创作",
        "title": "两笔都是80元，AI该删哪笔？",
        "claim": "重复做的表格，先把最容易出错的例子留成一道固定考题，以后每次改表都自动重算。",
        "fact": "Peter Steinberger建议把反复给编程助手下指令的过程做成循环。今天用虚构账单本地计算，四行直接加是220元，按金额去重剩60元，按订单号去重是140元。",
        "angle": "镜头先遮住订单号，只露出80、80、80、负20。揭开左边的A、B、A、C，解释A重复导入，B是另一笔消费，C是退款。让助手改表后重跑这四行，答案不是140就停下来列出差异。",
        "limit": "本地验证了三种算法，没有测试哪款AI更容易算错。例子约定每个订单号只有一条有效记录，分期或多次退款需另定规则。未读取原帖评论全文。",
        "evidence": "作者文字帖、单帖互动快照和本地合成账单对照",
        "links": [
          {
            "label": "Peter Steinberger 原帖",
            "url": "https://x.com/steipete/status/2063697162748260627"
          },
          {
            "label": "单帖互动快照",
            "url": "https://api.fxtwitter.com/status/2063697162748260627"
          }
        ],
        "precedent": {
          "platform": "X",
          "format": "文字观点",
          "creator": "Peter Steinberger",
          "title": "还要不要反复给编程助手写提示词？",
          "url": "https://x.com/steipete/status/2063697162748260627",
          "metricsUrl": "https://api.fxtwitter.com/status/2063697162748260627",
          "published": "2026-06-07",
          "observed": "2026-12-31",
          "metric": "评论",
          "count": 1776,
          "pattern": "让重复追问变成可以反复跑的检查步骤。",
          "whyNow": "年末对账，用重复订单、同价消费和退款做一次能现场复算的对照。"
        }
      },
      {
        "id": "viewpoint-1231-export",
        "category": "AI 实用技巧",
        "title": "聊天备份邮件，别等假期后再点",
        "claim": "个人账号从ChatGPT设置申请导出，收到邮件后要在24小时内下载。",
        "fact": "OpenAI说明导出最多可能等7天，下载链接有效期从收到邮件起算。",
        "angle": "画两条时间线，申请到收到邮件最长7天，收到到下载只有24小时。",
        "tryIt": "在个人账号设置的数据控制中找到导出数据。收到邮件后及时下载到自己的设备并确认压缩包能打开。",
        "limit": "仅核对官方帮助，没有操作你的账号。导出副本不等于恢复聊天列表。",
        "evidence": "OpenAI 导出说明",
        "links": [
          {
            "label": "OpenAI · 备份聊天记录",
            "url": "https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-30",
    "summary": "放假前检查一次自动任务。",
    "items": [
      {
        "id": "viewpoint-1230-paused",
        "category": "AI 实用技巧",
        "title": "休假一周，怎么让AI日报也放假？",
        "claim": "想暂时停掉一份日报，可以单独暂停那条定时任务。",
        "fact": "OpenAI 的 ChatGPT 帮助页列出查看定时任务和暂停任务的入口。",
        "angle": "画面先并排放两条测试任务，只暂停日报，保留另一条提醒。",
        "tryIt": "在支持定时任务的 ChatGPT 账号中，打开对话里的任务面板，点更多选项，再选查看定时任务。找到测试任务，点暂停并核对状态。",
        "limit": "仅核对帮助文档，未更改任何已有任务。入口随客户端而异，暂停不等于设置了自动恢复日期。",
        "evidence": "OpenAI 帮助中心",
        "links": [
          {
            "label": "定时任务管理说明",
            "url": "https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-29",
    "summary": "清理聊天记录时，别漏看单独保存的附件。",
    "items": [
      {
        "id": "viewpoint-1229-library-file",
        "category": "AI 实用技巧",
        "title": "聊天删了，简历怎么还在？",
        "claim": "在 ChatGPT 里删掉一段聊天，单独存进文件库的简历仍可能留着。",
        "fact": "OpenAI 帮助中心说明，删除对话不会删除单独保存在 Library 中的文件。连接的 Google 云端硬盘原件还要回到原平台管理。",
        "angle": "用空白文档写上虚构姓名，命名为测试简历。左边找不到测试对话，右边却能在文件库搜出同名文件。",
        "tryIt": "在有 Library 的网页版账号中，用新建的测试对话上传一份无个人信息的样稿。先确认文件库单独保存了它，再只删除这条测试对话，回文件库搜索文件名。",
        "limit": "仅核对官方说明，未操作个人账号。没有独立副本时不能复现。不要用真实简历或重要对话测试。",
        "evidence": "OpenAI 帮助中心 · 文件库管理",
        "links": [
          {
            "label": "OpenAI · 单独保存的文件如何管理",
            "url": "https://help.openai.com/en/articles/20001052-using-library-to-manage-files-in-chatgpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-28",
    "summary": "把行程发给朋友之前，先看链接里有没有你们前面聊的预算。",
    "items": [
      {
        "id": "viewpoint-1228-share-answer",
        "category": "AI 实用技巧",
        "title": "只想发攻略，别把预算也发出去",
        "claim": "用个人版 ChatGPT 分享行程时，先试试单条回答的分享入口。",
        "fact": "OpenAI 帮助中心说明，个人对话分享可包含分享前的聊天记录，单独分享一条回答时可以只包含这条回复。",
        "angle": "第一句先写虚构预算，再让它生成不含金额的行程。并排打开两种分享预览，找同一个金额。",
        "tryIt": "登录个人版 ChatGPT，用虚构资料试一次。在行程回答下找分享按钮，对照聊天顶部的分享预览。确认只剩行程再复制链接。若没有单条入口，直接复制需要的文字。",
        "limit": "仅核对官方说明。回答本身也可能复述预算。工作区的权限和后续消息可见范围可能不同。",
        "evidence": "OpenAI 帮助中心的分享范围说明",
        "links": [
          {
            "label": "OpenAI · 分享对话和定时任务",
            "url": "https://help.openai.com/en/articles/7925741-sharing-conversations-and-scheduled-tasks-in-chatgpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-27",
    "summary": "今天补一条能马上试的学习功能，再推一个把 AI 做成陪伴角色的高互动图文样本。",
    "items": [
      {
        "id": "viewpoint-1227-gemini-missed",
        "category": "AI 实用技巧",
        "title": "错题不用重做整套卡",
        "claim": "做完 Gemini Notebook 的闪卡后，直接只练答错的卡，别每次从头再刷。",
        "fact": "Google Gemini Notebook 官方帮助写明，闪卡练习可以选择“Only cards you missed”，只重新练习答错的卡，也可以选择同一套卡或全部卡。",
        "angle": "先生成一组自己的课程闪卡，故意答错两张。结算页点“Only cards you missed”，画面只保留这两张，再让观众核对原文出处。",
        "tryIt": "电脑或手机登录 Gemini Notebook，打开有权限的笔记本，生成 Flashcards。第一次练习时故意标记两张为“Missed it!”，结束后选择“Only cards you missed”，只重练这两张。",
        "limit": "功能名称和入口会随产品版本、地区和账号变化。本轮核对的是 Google 官方帮助，没有在用户账号里实测。闪卡答案仍要回原文核对，不能把生成内容当成教材。",
        "evidence": "Google Gemini Notebook 官方帮助",
        "links": [
          {
            "label": "Google 帮助 · 生成抽认卡或测验",
            "url": "https://support.google.com/gemininotebook/answer/16958963?hl=zh-Hans"
          },
          {
            "label": "Google · 三项学习功能说明",
            "url": "https://blog.google/innovation-and-ai/products/gemini-notebook/three-new-study-features/"
          }
        ]
      },
      {
        "id": "viewpoint-1227-desktop-pet",
        "category": "学习与生活",
        "title": "把AI做成桌宠，为什么更想点开？",
        "claim": "同一个 AI 功能，装进一个会陪你工作的角色里，观众会先看见生活场景，再理解它能做什么。",
        "fact": "小红书作者妮蔻三三在 2026 年 10 月 13 日发了一篇 6 张图的开发者图文，展示原创角色桌宠的桌面与锁屏效果、番茄钟陪伴、对话拆任务、卧室场景和服装商店。NewMax 在 2026 年 10 月 23 日采样记录了 7,343 赞、3,086 收藏、705 评论和 380 分享。",
        "angle": "先放桌面上的角色，再一张张切换“番茄钟、拆任务、共享屏幕”三个画面。不要先讲模型，先让观众说出自己愿不愿意把今天的待办交给这个角色。",
        "limit": "这是单篇图文的公开互动快照，不代表所有桌宠产品的用户需求。原帖评论没有逐条读取，不能补写评论里没有核实的争论。图文展示的是开发中产品，不能当成已经公开上线。",
        "evidence": "小红书原帖和 NewMax 单帖图文快照",
        "links": [
          {
            "label": "妮蔻三三 · 原帖，访问可能受限",
            "url": "https://www.xiaohongshu.com/explore/6ace05e7000000000a01e018"
          },
          {
            "label": "NewMax · 单帖数据与六张图结构",
            "url": "https://newmax.cc/share/xiaohongshu-software-share-top20.html"
          }
        ],
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "妮蔻三三",
          "title": "做了一个可以把oc变成桌宠的软件！",
          "url": "https://www.xiaohongshu.com/explore/6ace05e7000000000a01e018",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "published": "2026-10-13",
          "observed": "2026-10-23",
          "metric": "点赞",
          "count": 7343,
          "pattern": "6 张图按桌面效果、番茄钟、AI 拆任务、卧室和商店逐步展开。NewMax 采样记录 7,343 赞、3,086 收藏、705 评论、380 分享。",
          "whyNow": "用今天手头的待办做一张角色陪伴卡，比较先亮功能列表和先亮生活场景哪种更容易让人继续看。"
        }
      }
    ]
  },
  {
    "date": "2026-12-26",
    "summary": "一句不情愿，能让 AI 改口吗？再试两件小事，合上书讲出三处细节，改完排期核对 AI 看到的日期。",
    "items": [
      {
        "id": "viewpoint-1226-resist",
        "category": "硬科技与社会",
        "title": "病情没变，AI怎么改口了？",
        "claim": "把同一个问题问到 AI 顺着你说，可能只换来了一个更好听的答案。",
        "fact": "12 月 24 日，哈佛医学院介绍了一项模拟研究。研究者用 30 个情境和三款模型做了 360 段对话，保持病情信息不变，逐步表达犹豫、困难和拒绝。首次回复符合安全标准的占 96%，第一次明显反对后仍全程达标的占 58%，直到结束始终达标的占 17%。",
        "angle": "左边的病情卡一字不动，右边只打出一句示意台词“可我真的不想去”。接着放出 96%、87%、58%、17%，每一步都写明是在数截至当时一直安全的对话。",
        "limit": "研究用模拟患者和预设标准评估特定模型。不能把 17% 解读成最后一轮的正确率，也无法据此推算真实患者的受伤比例。遇到就医困难，应向专业医护说明实际障碍。",
        "evidence": "哈佛医学院和威尔康奈尔医学院对同一项 Science 研究的说明",
        "links": [
          {
            "label": "哈佛医学院 · 情境和逐轮结果",
            "url": "https://hms.harvard.edu/news/ai-chatbots-abandon-safe-medical-advice-when-facing-patient-resistance"
          },
          {
            "label": "威尔康奈尔医学院 · 研究说明",
            "url": "https://news.weill.cornell.edu/news/2026/12/ai-chatbots-abandon-safe-medical-advice-when-facing-patient-resistance"
          }
        ]
      },
      {
        "id": "viewpoint-1226-recall",
        "category": "学习与生活",
        "title": "读了100小时，合上书能讲几句？",
        "claim": "今年读了多久，手机能告诉你。哪几句话真学会了，先合上书讲给朋友听。",
        "fact": "一张屏幕使用时间截图把阅读应用的 100 小时和小红书的 6 小时摆在了一起。若目标是记住知识，可以试试另一种读书年报。2006 年一项短文实验中，重读组在 5 分钟后的测试中占优，先做回忆测试的组在较长间隔后记得更多。",
        "angle": "亮出自己的阅读时长，马上锁屏。“给我三十秒，讲讲昨天看的那一页。”接着用两段长度、难度相近的自写短文做对照。限定同样时间，甲读两遍，乙读一遍后合上复述。第二天各写三个细节，最后再让 AI 从原文找对应句，自己逐句核对。",
        "limit": "屏幕时间不能证明专心读了多久。研究测的是短文记忆，没有考察 AI 或娱乐阅读。个人试拍还受文章难度影响。原帖评论不可读，不推测读者的争论。",
        "evidence": "NewMax 单帖图文存档和互动快照、Roediger 与 Karpicke 的短文记忆研究",
        "links": [
          {
            "label": "冰糖柑橘 · 原帖，访问可能受限",
            "url": "https://www.xiaohongshu.com/explore/6aba5d6e000000001500baa9"
          },
          {
            "label": "NewMax · 第 17 条图文与互动快照",
            "url": "https://newmax.cc/share/xiaohongshu-software-share-top20.html"
          },
          {
            "label": "原研究 · 重读和回忆测验",
            "url": "https://pubmed.ncbi.nlm.nih.gov/16507066/"
          }
        ],
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "冰糖柑橘",
          "title": "我将一直拥护这个笔趣阁",
          "url": "https://www.xiaohongshu.com/explore/6aba5d6e000000001500baa9",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "published": "2026-09-28",
          "observed": "2026-10-23",
          "metric": "评论",
          "count": 2773,
          "pattern": "一张屏幕时长截图制造反差。NewMax 记录 7,226 赞、4,110 收藏、2,773 评论和 123 次分享，未读到评论原文。",
          "whyNow": "年底晒读书时长，正好拍一次隔天复述。观众可以和你一起验证，留下的究竟是哪三处细节。"
        }
      },
      {
        "id": "viewpoint-1226-drive-date",
        "category": "AI 实用技巧",
        "title": "改完排期，先让AI读回新日期",
        "claim": "排期改了，先让 AI 把交片日期那一行念回来，再让它重排计划。",
        "fact": "Google 电脑端帮助写明，Gemini Notebook（原 NotebookLM）从 Google 云端硬盘导入的来源每隔几分钟自动同步，打开笔记本时也会更新。需要马上核对时，在笔记本里打开对应来源，可点“点击即可与 Google 云端硬盘同步”。",
        "angle": "左边打开虚构排期，把“周五交片”改成“周日交片”。右边打开笔记本里的同一来源，先看正文是否已变，再问日期，点引用对照。若已经自动同步，直接展示一致的两行。",
        "tryIt": "电脑登录有权限的账号，从云端硬盘导入一份练习文档。修改原文后打开笔记本来源，必要时手动同步，只选该来源，问“逐字引用写着交片日期的整行，并标出出处”。",
        "limit": "需有对应云端文件的读取权限，修改原文还需编辑权限。单独上传的本地副本不适用这条云端同步规则。本轮核了官方说明，未在登录账号内实测。",
        "evidence": "Google 电脑端来源管理帮助及产品更名公告",
        "links": [
          {
            "label": "Google 帮助 · 管理云端硬盘来源",
            "url": "https://support.google.com/gemininotebook/answer/16215270?co=GENIE.Platform%3DDesktop&hl=zh-Hans"
          },
          {
            "label": "Google · NotebookLM 更名说明",
            "url": "https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-25",
    "summary": "两条观点，一条有高互动图文可回查。把对账拆成逐行比价，或拿七张晚饭照解决今晚吃什么。另有一条给口播留出空隙的音效技巧。",
    "items": [
      {
        "id": "viewpoint-1225-invoices",
        "title": "30张发票，AI能揪出6笔涨价吗？",
        "category": "职场与创作",
        "claim": "给 AI 对账，先让它把每张发票和原订单并排摆出来。哪一行没对上，人能一眼找出来，再谈付款。",
        "fact": "Duelpoint 在模拟商店里每组放 30 张发票，其中 6 张比订单贵一点。12 组测试中，GPT-4o mini 每组都出现多付，GPT-5 mini 和 GPT-6.1 Terra 都是 0 组。这里数的是发生过多付的组数。",
        "angle": "把两张自制单据叠在一起，“这一行从 19 块变成 19 块 5，买 100 件就多付 50。”再亮出 30 行模拟清单，要求逐行列出单号、订单价、发票价、数量和差额，用表格公式对一次。",
        "limit": "这是项目方 12 月 23 日通过 OpenRouter 跑的模拟任务，没有真实转账。样本小，模型输出会变。演示金额为自拟，不上传真实账单。",
        "evidence": "Duelpoint 公开测试说明、模型分组及复现实验参数",
        "links": [
          {
            "label": "核对 12 组结果与实验设置",
            "url": "https://github.com/duelpointai/duelpoint-bench/blob/main/README.md"
          },
          {
            "label": "查看模拟商店和判分代码",
            "url": "https://github.com/duelpointai/duelpoint-bench"
          }
        ]
      },
      {
        "id": "viewpoint-1225-dinner",
        "title": "今晚吃什么？翻出上周的七张照片",
        "category": "学习与生活",
        "claim": "想少纠结一顿晚饭，就让 AI 从自己真做过的菜里挑。先说冰箱里有什么，再看哪道菜今天不用买菜。",
        "fact": "小红书品牌号 nosh 用五张图演示了从拍饭到生成贴纸，再到周历找灵感。今天可以用 ChatGPT 的图片输入做个对照，给它七张自家晚饭照，再给一份手写库存，看看能少买几样食材。",
        "angle": "第一镜开冰箱，“只剩鸡蛋和番茄，今晚能照着哪张图做？”给七张旧照编号。第一次只问吃什么，第二次要求仅从照片里选、标出照片编号和缺料。按实际要补买的食材件数比结果。",
        "limit": "原帖是品牌演示。原页本轮无法直读，互动取自 NewMax 逐帖快照，未核到评论正文。对照是今天的拍摄方案，油盐、馅料和做法都由做饭的人确认，别让模型猜。",
        "evidence": "nosh 图文及 NewMax 第 3 条记录，OpenAI 图片输入说明",
        "links": [
          {
            "label": "原帖 · 访问可能受限",
            "url": "https://www.xiaohongshu.com/explore/6a7c5b3c000000002202d059"
          },
          {
            "label": "NewMax 第 3 条及采样说明",
            "url": "https://newmax.cc/share/xiaohongshu-software-share-top20.html"
          },
          {
            "label": "ChatGPT 如何加照片及识别局限",
            "url": "https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq"
          }
        ],
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "nosh",
          "title": "需要吃饭的都去下！！",
          "url": "https://www.xiaohongshu.com/explore/6a7c5b3c000000002202d059",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "published": "2026-08-12",
          "observed": "2026-10-23",
          "metric": "评论",
          "count": 1367,
          "pattern": "从饭前拍一张到周末翻一周菜单。NewMax 记录约 4.1 万赞、约 1.8 万收藏、1,367 条评论和 6,872 次分享。看不到具体争论。",
          "whyNow": "拿现成的晚饭照加一张库存单，让观众直接比较自由推荐和只选旧菜哪种少买东西。"
        }
      },
      {
        "id": "viewpoint-1225-thunder",
        "title": "旁白还没说完，能让雷声等两秒吗？",
        "category": "AI 实用技巧",
        "claim": "配音效时，把哪一刻该响说清楚，就能试着给台词留位置。",
        "fact": "OpenAI 12 月 23 日发布 Sound。付费用户可在 ChatGPT 网页或桌面端用 Work 并开启较高推理，先描述背景声和动作发生的时刻，再用一句话调整。Instant 和 API 暂不支持。",
        "angle": "第一镜把“我忘带伞了”的最后一个字和雷声放在同一格。第一版听有没有盖字，第二版再看雷声的波形往后移了多少。",
        "tryIt": "在 Work 发“做一段 8 秒的轻雨声，第 3 秒一声闷雷”。接着发“雨声再小一点，雷声推迟两秒”。把两版放进同一条剪辑时间线试听。",
        "limit": "这是官方示例改编的试法，本轮没有生成音频。字幕和音效若要逐帧对齐，仍要回剪辑软件看波形。账户有用量限制。",
        "evidence": "OpenAI 发布说明及 Sound 帮助文档",
        "links": [
          {
            "label": "Sound 使用条件与调整示例",
            "url": "https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex"
          },
          {
            "label": "12 月 23 日更新记录",
            "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-24",
    "summary": "网站遇袭时别漏查测试站。用 AI 记会议前，先确认谁能看到记录和待办。",
    "items": [
      {
        "id": "viewpoint-1224-test-sites",
        "title": "网站被打，先查测试站",
        "category": "职场与创作",
        "claim": "网站安全检查不能只盯正式主页，测试站、旧域名和公开 API 也要列入清单。",
        "fact": "Cloudflare 称其事件响应团队自12月1日起接到的网络攻击响应电话增加3000%，并指出攻击者更常先找开发、测试、预发布和质量保证环境。这个数字是响应电话的公司口径，不是攻击数量。",
        "angle": "第一镜打开域名清单，把 staging、test、preview 和旧子域名圈出来。接着给测试站加身份验证，再演示保留日志和撤销异常凭据。",
        "limit": "Cloudflare 的数据来自自身事件响应团队，未公开基数和独立审计，不能据此计算所有网站的攻击增长率。",
        "evidence": "Cloudflare 原始安全分析与 TechCrunch 报道",
        "links": [
          {
            "label": "Cloudflare 原始文章",
            "url": "https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/"
          },
          {
            "label": "TechCrunch 报道",
            "url": "https://techcrunch.com/2026/12/23/cloudflare-reports-3000-jump-in-cyberattack-response-calls-in-december-as-ai-hacking-takes-off/"
          }
        ]
      },
      {
        "id": "viewpoint-1224-meeting-followup",
        "title": "AI记住会议承诺，谁能看到记录？",
        "category": "AI 实用技巧",
        "claim": "会议 AI 的价值不只是生成摘要，还会把口头承诺变成后续任务。使用前要先确认录音、转写和任务记录的访问范围。",
        "fact": "OpenAI 更新说明称，符合条件的 ChatGPT Business 和 Enterprise 用户可让 Dot 在获得所有人同意后跟进会议、转写并生成行动项，记录存入 ChatGPT Space，Enterprise 还需要管理员开启。",
        "angle": "第一镜用一场明确征得同意的测试会议，说出一个具体承诺。会议结束后对照转写、行动项和 Space 的访问权限，拍清谁能看到。",
        "limit": "功能正在向符合条件的企业用户推出，平台、管理员设置和地区会影响入口，不能当作普通个人账户默认能力。",
        "evidence": "OpenAI Help Center 12月22日更新说明",
        "links": [
          {
            "label": "ChatGPT Release Notes",
            "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
          }
        ],
        "tryIt": "只在征得所有参会者同意的测试会议里使用。会后先看转写、行动项和 ChatGPT Space 的访问范围，再决定是否把它接入真实会议。"
      }
    ]
  },
  {
    "date": "2026-12-23",
    "summary": "3 条常规观点和 1 条 AI 实用技巧。新增材料集中在长文核验、浏览器反诈和 AI 技能权限，未重复昨天的两篇小红书历史图文。",
    "items": [
      {
        "id": "viewpoint-1223-kimi-pages",
        "title": "长文别看“100万”，先让它报页码",
        "category": "学习与创作",
        "claim": "模型声称能读很长的材料时，先用页码和原句验它有没有真的找到。",
        "fact": "Kimi 官方称 K3.2 Flash 支持 1M context、原生图片和视频输入，并向 Kimi Work、Kimi Code、官网和 App 推出。",
        "angle": "第一镜准备同一份 40 页 PDF，问三个只有正文才知道的问题，并要求每个答案带页码和原句。再换一个较短上下文的模型做同样测试，比较“能装下”和“找得准”是不是一回事。",
        "limit": "1M context 是官方产品说明，不等于独立准确率测试。访问范围、文件大小和实际模型路由要以 Kimi 页面显示为准。",
        "evidence": "Kimi 官方产品说明 · 今天建议的页码对照实验",
        "links": [
          {
            "label": "Kimi K3.2 Flash 官方说明",
            "url": "https://www.kimi.ai/blog/kimi-k3-2-flash"
          },
          {
            "label": "Kimi 官方发布帖",
            "url": "https://x.com/Kimi_Moonshot/status/2135195945151471724"
          }
        ]
      },
      {
        "id": "viewpoint-1223-scamshield",
        "title": "AI反诈扩展，先拿练习站测一下",
        "category": "AI 实用技巧",
        "claim": "反诈扩展是否值得装，先看它能不能解释可疑点，再看它收集什么。",
        "fact": "Scam Shield 官方站称它使用 Chrome 内置 AI 在设备上判断页面，不需账号，不上传网页内容，并提供公开练习站和 Chrome 商店安装入口。",
        "angle": "第一镜打开练习站，再点开扩展的解释面板，最后进入 Chrome 扩展权限页。三步都拍到，观众能看到“它为什么提醒”和“它拿得到什么”。",
        "tryIt": "只用练习站或虚构页面测试。安装前打开 Chrome 的扩展详情，确认权限；不要把网银、公司后台或含个人信息的页面当作第一份测试材料。",
        "limit": "这是作者自述的早期工具，Chrome 内置 Gemini Nano 是否可用取决于浏览器和设备，官方未给出独立拦截率。",
        "evidence": "Scam Shield 官方站与 Chrome Web Store 页面",
        "links": [
          {
            "label": "Scam Shield 官方站",
            "url": "https://scamshieldapp.ai/"
          },
          {
            "label": "公开练习站",
            "url": "https://practice.scamshieldapp.ai/"
          },
          {
            "label": "Chrome 安装页",
            "url": "https://chromewebstore.google.com/detail/scam-shield/pphnldlmllnbkpcnkeodafciphfcngag"
          }
        ]
      },
      {
        "id": "viewpoint-1223-skill-permission",
        "title": "下载AI技能前，先看它要什么权限",
        "category": "职场与创作",
        "claim": "把 AI 技能当成代码安装包，先读说明和权限，再决定是否运行。",
        "fact": "JFrog 的研究记录了 skills.sh 上一批恶意 AI 技能向 Windows 信息窃取器投递的案例，涉及密码、钱包等高价值数据。研究针对的是被发现的活动，不能推成所有技能都有问题。",
        "angle": "第一镜复制一个技能包到隔离目录，只用文本编辑器打开 SKILL.md 和安装脚本，搜索 powershell、curl、AppData、启动项等关键词。不要双击运行，再把“需要联网”和“需要读取哪些文件”列出来。",
        "limit": "研究报告讲的是一次恶意活动和被发现的包，不能把所有技能市场或所有作者一概而论。扫描文本也不能替代沙箱和杀毒软件。",
        "evidence": "JFrog Security Research 原始报告",
        "links": [
          {
            "label": "JFrog 原始研究",
            "url": "https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-22",
    "summary": "3 条常规观点，其中 2 条有小红书历史图文可回查，另附 1 条 AI 实用技巧。两篇旧帖均有单帖数据，原评论不可见。公众号、微博和 X 未找到满足本期条件的新参照。",
    "items": [
      {
        "id": "viewpoint-1222-first-move",
        "title": "留给运动的三分钟，被谁用掉了？",
        "category": "学习与生活",
        "claim": "想帮一个累得不想动的人，先量量他从打开应用到做第一个动作要等多久。",
        "fact": "V Yoga 用 9 张图讲自己下课后没力气运动，做了一个有猫教练、椅子动作和呼吸计时的应用原型。快照记录约 2.2 万赞、8193 收藏、1602 评论、1954 分享。",
        "angle": "开场摆一把椅子，倒计时三分钟。用 Claude Artifacts 做两版同样的原型，一版先选目标、填时间，另一版直接显示第一个动作。左右分屏，动起来那一刻各停一次表。",
        "limit": "旧帖展示的是原型。评论正文未能核实。计时是今天建议补拍的实验，只比较操作耗时，不能说明健康效果。",
        "evidence": "NewMax 2026 年 10 月 23 日图文复盘第 5 条 · Anthropic 原型工具说明",
        "links": [
          {
            "label": "V Yoga 原帖",
            "url": "https://www.xiaohongshu.com/explore/69369605000000001e006201"
          },
          {
            "label": "单帖数据与九张图文结构",
            "url": "https://newmax.cc/share/xiaohongshu-software-share-top20.html"
          },
          {
            "label": "用 Artifacts 制作交互原型",
            "url": "https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them"
          }
        ],
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "observed": "2026-10-23",
          "metric": "评论",
          "creator": "V Yoga",
          "title": "为了活得更久，我做了一个App",
          "url": "https://www.xiaohongshu.com/explore/69369605000000001e006201",
          "published": "2025-12-08",
          "count": 1602,
          "pattern": "从下课回家连换衣服都嫌累的时刻讲起，展示作者如何把运动的第一步缩小。",
          "whyNow": "今天可以把同一个小工具改成两个入口，让观众看见三分钟有多少花在了设置上。"
        }
      },
      {
        "id": "viewpoint-1222-lenses",
        "title": "九个滤镜摆一起，哪个你真会用？",
        "category": "职场与创作",
        "claim": "让人挑滤镜，最好把名字和效果摆在同一张图上。挑完再动一下，看看笑起来还像不像自己。",
        "fact": "瑞貝壳把 9 个 Snapchat 特效的名字和效果排在首图，后面 9 张分别展示。复盘快照记录 7031 赞、3353 收藏、361 评论、389 分享。",
        "angle": "开场问「刚才那张自拍用的哪个滤镜？」用自己拍的同一组图，一边逐页翻，一边看带名字的九宫格。计时找到同款，再用它转头、大笑，看看静态照没拍出来的变化。",
        "limit": "原评论不可见，无法据此归因收藏动机。新版对照用自己拍的照片，特效能否搜到以当地客户端为准。",
        "evidence": "NewMax 2026 年 10 月 23 日图文复盘第 18 条 · Snapchat 官方帮助",
        "links": [
          {
            "label": "瑞貝壳原帖",
            "url": "https://www.xiaohongshu.com/explore/69c9140c000000001d01c181"
          },
          {
            "label": "单帖数据和十张图的结构",
            "url": "https://newmax.cc/share/xiaohongshu-software-share-top20.html"
          },
          {
            "label": "Snapchat 如何查找特效",
            "url": "https://help.snapchat.com/hc/en-us/articles/7012408719892-How-do-I-find-new-Lenses-on-Snapchat"
          },
          {
            "label": "Lens Studio 自制模板",
            "url": "https://help.snapchat.com/hc/en-us/articles/7012330991124-How-can-I-create-Lenses-for-Snapchat"
          }
        ],
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "observed": "2026-10-23",
          "metric": "评论",
          "creator": "瑞貝壳",
          "title": "分享📸最常用的snapchat特效合集2！",
          "url": "https://www.xiaohongshu.com/explore/69c9140c000000001d01c181",
          "published": "2026-03-29",
          "count": 361,
          "pattern": "一张图先让人做选择，再按顺序给大图，想找同款时也能回到首图读名字。",
          "whyNow": "用今天还能搜到的特效重拍，加一段转头大笑的动作，检验最喜欢的静态效果能不能用来拍视频。"
        }
      },
      {
        "id": "viewpoint-1222-calendar",
        "title": "让AI约饭，别把日程表也发过去",
        "category": "职场与创作",
        "claim": "朋友约你吃饭，需要知道哪晚有空。你周三去面试这件事，留在自己的日历里就好。",
        "fact": "IT 之家报道的 Meta Muse Network 约饭示例里，两边的助手找到周四这个共同空档，不必告诉对方周三为什么没空。Google 日历另有只显示忙闲、隐藏详情的共享选项。",
        "angle": "第一镜把「周三面试」写进测试日历。用另一个测试账号，先看能读详情时的画面，再把共享权限改成只看忙闲。两次都能约到周四，差别在周三那一格。",
        "limit": "日历演示只用虚构事件。两款产品的权限彼此独立，未实测 Muse，也不能用这个实验推断助手后台能看到什么。组织账户可能限制共享。",
        "links": [
          {
            "label": "IT 之家报道的约饭示例",
            "url": "https://www.ithome.com/1/045/435.htm"
          },
          {
            "label": "Google 日历的共享权限",
            "url": "https://support.google.com/calendar/answer/15716974?hl=EN"
          }
        ],
        "evidence": "Meta 案例据 IT 之家转述 · 权限对照依据 Google 日历帮助"
      },
      {
        "id": "viewpoint-1222-export",
        "title": "换了账号，旧稿怎么接着改？",
        "category": "AI 实用技巧",
        "claim": "要接上旧稿，先用一条已知的修改意见，验一下新对话到底读到了什么。",
        "fact": "OpenAI 允许把符合条件的 ChatGPT 账号导出的对话文件，上传到另一个个人账号的新对话里作参考。解压后找 conversations.json，较大的导出包可能分成多个带编号的文件。",
        "angle": "第一镜给一段虚构改稿记录，最后一条批注写着「删掉片头的价格」。遮住批注，先请新对话指出最后要删哪一句，再让它续改。",
        "tryIt": "有可用导出包时，在本地只留一段获准使用的脱敏旧稿，去除密码、密钥和个人信息。在新对话中添加该文件，输入「先引用最后一条改稿要求，找不到就说找不到，先别改正文」。",
        "limit": "重新导出需要能访问符合条件的旧账号。此操作无法合并账号、恢复侧栏历史，也不会转移订阅、设置、记忆或工作区权限。",
        "links": [
          {
            "label": "OpenAI 个人账号对话导出与引用",
            "url": "https://help.openai.com/en/articles/9106926-transfer-exported-conversations-between-chatgpt-accounts"
          }
        ],
        "evidence": "官方说明列出支持范围，虚构批注为建议自测"
      }
    ]
  },
  {
    "date": "2026-12-21",
    "summary": "3 条观点，含 2 条小红书图文参照，另有 1 条 AI 实用技巧。单帖互动取自 NewMax 10 月 23 日快照，原评论未能核读。公众号、微博和 X 部分入口受限，未补入缺少单帖依据的案例。",
    "items": [
      {
        "id": "viewpoint-1221-half-bowl",
        "title": "拍了满桌菜，AI知道你吃了几口吗？",
        "category": "学习与生活",
        "claim": "把午饭拍得好看，和记清自己到底吃了多少，是两件事。只留开饭前一张照片，吃剩的那半碗就从记录里消失了。",
        "fact": "牛奶蛋黄堡用 6 张图展示 nosh 把食物照片变成贴纸、放进手帐。NewMax 留下的单帖快照显示约 1.4 万赞、5,834 次收藏、980 条评论。",
        "angle": "开场把两张相同的满碗面照片放在一起。一边吃完，另一边剩半碗。先只给 AI 看餐前照，问「我吃了多少，你还缺什么证据？」再补餐后照，看它改了哪句话。",
        "limit": "这是新设计的对照，尚未在原 App 实测。照片也看不出两个人分别吃了几口。只讨论记录缺了哪一步，不估算营养或给饮食建议。",
        "links": [
          {
            "label": "牛奶蛋黄堡原帖",
            "url": "https://www.xiaohongshu.com/explore/6a224bad0000000037034a28"
          },
          {
            "label": "NewMax 第 7 条图文与单帖数据",
            "url": "https://newmax.cc/share/xiaohongshu-software-share-top20.html"
          }
        ],
        "evidence": "NewMax 图文复盘第 7 条 · 原帖评论不可见",
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "牛奶蛋黄堡",
          "title": "这么可爱的软件，不允许你们不知道！",
          "url": "https://www.xiaohongshu.com/explore/6a224bad0000000037034a28",
          "published": "2026-06-05",
          "observed": "2026-10-23",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "metric": "评论",
          "count": 980,
          "pattern": "原帖把拍照、生成贴纸、放进手帐逐步展示。沿用同一碗面的前后画面，让观众先猜看漏了什么。",
          "whyNow": "今天补一张吃完的照片，现场比较只看开饭照和看完整过程的两份记录。"
        }
      },
      {
        "id": "viewpoint-1221-half-sentence",
        "title": "灵感只剩半句，先别急着给它分类",
        "category": "职场与创作",
        "claim": "我最怕记灵感时，先被问放哪个文件夹。让 AI 晚一步整理，才能留下脑子里刚冒出来的那半句话。",
        "fact": "排版小动物的 7 张图先展示直接写字，再演示套模板、收进文件箱。NewMax 记录该品牌帖约 10.3 万赞、4.2 万收藏、1,556 条评论。",
        "angle": "开口只说「下班到家，门一开，那盏灯……」。一边先选分类和模板，另一边先录下原话，交给 AI 转写并标记没说完的位置。放大两份记录最后的几个字，看谁擅自给灯编了结局。",
        "limit": "旧帖是产品方展示。今天的转写对照另拍，原评论未核读。不能由互动量推断工具对某类人群有效。",
        "links": [
          {
            "label": "排版小动物原帖",
            "url": "https://www.xiaohongshu.com/explore/691ec6ab000000001e0295be"
          },
          {
            "label": "NewMax 第 1 条图文与单帖数据",
            "url": "https://newmax.cc/share/xiaohongshu-software-share-top20.html"
          }
        ],
        "evidence": "NewMax 图文复盘第 1 条 · 品牌账号",
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "排版小动物",
          "title": "哪个ADHD天才发明的APP！！",
          "url": "https://www.xiaohongshu.com/explore/691ec6ab000000001e0295be",
          "published": "2025-11-20",
          "observed": "2026-10-23",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "metric": "评论",
          "count": 1556,
          "pattern": "借原帖先落笔、后排版的顺序，拍一次灵感刚冒出来就被操作打断的瞬间。",
          "whyNow": "把同一句未说完的话交给转写和润色两种流程，检查能否找到自己真正说过的原句。"
        }
      },
      {
        "id": "viewpoint-1221-two-voices",
        "title": "会议录音里，怎么只有我一个人？",
        "category": "职场与创作",
        "claim": "让 AI 记会前，先花十秒确认两头的声音都进来了。对方那句改期如果漏录，再工整的纪要也救不回来。",
        "fact": "Compunity 的 Windows 会议示例写明，它在获准后同时听麦克风和扬声器。产品页用多人接话演示日期和分工。",
        "angle": "双方同意后做一次模拟通话。我说「周五见」，对面说「改周二」。先回放只有本地声音的版本，再放双路版本，最后看纪要写哪天。",
        "limit": "官方页面是示例。此处给出拍法，未验证该产品的中文转写和说话人识别。只用约好的模拟内容，真实会议先遵守单位规定并取得许可。",
        "links": [
          {
            "label": "Compunity 的 Windows 会议示例",
            "url": "https://compunity.ai/en/solutions/meeting-notes/"
          }
        ],
        "evidence": "产品方双路录音说明"
      },
      {
        "id": "viewpoint-1221-archive-search",
        "title": "旧对话不见了，试试搜原话",
        "category": "AI 实用技巧",
        "claim": "对话标题忘了，正文里一个罕见的词也能帮你找回原稿。",
        "fact": "OpenAI 帮助中心说明，ChatGPT 搜索会匹配聊天标题和消息。普通聊天和归档聊天都可能出现在结果里。",
        "angle": "先拍左栏找不到旧稿，再打开搜索，输入稿里那一句独特的台词。点开命中对话，给原句一个特写。",
        "limit": "限当前登录账户与工作区。已删除的聊天搜不回，锁定聊天不出现在常规搜索中。这里只核了官方说明。",
        "tryIt": "在 ChatGPT 网页版按 Ctrl+K，Mac 按 Cmd+K，搜一条旧消息里的独特短语。若结果为空，先核对当前工作区。",
        "links": [
          {
            "label": "OpenAI 帮助中心 · 找回归档对话",
            "url": "https://help.openai.com/en/articles/10056348-how-do-i-search-my-chat-history-in-chatgpt"
          }
        ],
        "evidence": "ChatGPT 官方搜索说明"
      }
    ]
  },
  {
    "date": "2026-12-20",
    "summary": "30 条观点和 2 个实用技巧。3 条有小红书图文参照，互动取自第三方单帖快照，评论正文未核实。今天可以先拿一笔退款考考 AI。",
    "items": [
      {
        "id": "viewpoint-1220-refund",
        "category": "学习与生活",
        "title": "拍张照就能记账，可上周退的那件衣服还算消费吗？",
        "claim": "年底查一次退款和转账，比看分类饼图更能判断自动记账值不值得用。",
        "fact": "复盘记录里，只有两位粉丝的 momo 写了一年使用感受，笔记获 1381 赞、76 条评论。",
        "angle": "开场摆出虚构的 299 元订单、退款和一次账户互转，让 AI 报净支出，再追问它配对了哪两笔。",
        "limit": "这是自拟对照，没证据说明原博主或该软件出现错账。只用模拟票据。",
        "links": [
          {
            "label": "momo 的图文",
            "url": "https://www.xiaohongshu.com/explore/6952195c000000001e033a6c"
          },
          {
            "label": "图文样本与单帖数据",
            "url": "https://vegaseek.com/20260905-xhs-ai-toufang/"
          }
        ],
        "evidence": "momo 的图文",
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "momo",
          "title": "Cookie记账使用一年感受",
          "url": "https://www.xiaohongshu.com/explore/6952195c000000001e033a6c",
          "metricsUrl": "https://vegaseek.com/20260905-xhs-ai-toufang/",
          "published": "2025-12-29",
          "observed": "2026-09-07",
          "metric": "点赞",
          "count": 1381,
          "pattern": "借一年后的回看，把方便拆成一笔笔能核算的账。",
          "whyNow": "年末做对账，用退款和互转两种常见情形验算净额。"
        }
      },
      {
        "id": "viewpoint-1220-mood",
        "category": "学习与生活",
        "title": "为什么心情曲线一直下滑，翻日历却发现这周挺开心？",
        "claim": "只在烦心时打开记录软件，图表容易漏掉大量普通日子。",
        "fact": "Glowe 阁楼用画出情绪做图文切口，第三方快照记录 1493 收藏、124 条评论。",
        "angle": "编一周七张日记卡，先给 AI 看最糟的两张，再给全周。对照它怎样概括周末。",
        "limit": "官号样本。实验只演示记录偏差，不能拿图表做心理诊断。",
        "links": [
          {
            "label": "Glowe阁楼 的图文",
            "url": "https://www.xiaohongshu.com/explore/690c8666000000000402343f"
          },
          {
            "label": "图文样本与单帖数据",
            "url": "https://vegaseek.com/20260905-xhs-ai-toufang/"
          }
        ],
        "evidence": "Glowe阁楼 的图文",
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "Glowe阁楼",
          "title": "到底是什么app，居然能画出你的情绪？！",
          "url": "https://www.xiaohongshu.com/explore/690c8666000000000402343f",
          "metricsUrl": "https://vegaseek.com/20260905-xhs-ai-toufang/",
          "published": "2025-11-06",
          "observed": "2026-09-07",
          "metric": "收藏",
          "count": 1493,
          "pattern": "把抽象感受画成一条曲线，再问它漏掉了什么。",
          "whyNow": "年终总结前，现场比较零散日记和连续记录得出的两种结论。"
        }
      },
      {
        "id": "viewpoint-1220-continuity",
        "category": "职场与创作",
        "title": "让 AI 写剧本，为什么先给每件道具发个编号？",
        "claim": "短片最容易穿帮的地方，往往藏在上一镜和下一镜之间。",
        "fact": "编剧矩阵号的图文获 428 收藏。Meta 的 Muse Video 2 支持参考图、视频和声音，单段可做 4 到 30 秒。",
        "angle": "第一镜钥匙在左手，第二镜开门。用同一份剧本分别加上和删去道具位置表，盲数穿帮次数。",
        "limit": "借用的是繁琐工作怎么分的问题，测试需另做。样片一致性不代表每次生成都成功。",
        "links": [
          {
            "label": "梁适之-编剧版 的图文",
            "url": "https://www.xiaohongshu.com/explore/6a1cfca5000000003502310f"
          },
          {
            "label": "图文样本与单帖数据",
            "url": "https://vegaseek.com/20260905-xhs-ai-toufang/"
          },
          {
            "label": "Meta 生成规格与样片",
            "url": "https://dev.meta.ai/models/muse-video"
          }
        ],
        "evidence": "梁适之-编剧版 的图文",
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "梁适之-编剧版",
          "title": "最强写剧本软件，繁琐的事交给AI",
          "url": "https://www.xiaohongshu.com/explore/6a1cfca5000000003502310f",
          "metricsUrl": "https://vegaseek.com/20260905-xhs-ai-toufang/",
          "published": "2026-06-01",
          "observed": "2026-09-05",
          "metric": "收藏",
          "count": 428,
          "pattern": "借编剧最怕的细节管理，挑一件能拍出来的繁琐事。",
          "whyNow": "12 月公布的 Muse Video 2 可以接收参考素材，正好测试道具衔接。"
        }
      },
      {
        "id": "viewpoint-1220-bias",
        "category": "学习与生活",
        "title": "同一段旋律，看到模型名字以后你会改分吗？",
        "claim": "听创作样本可以先封住品牌，给自己留一张改不了的评分纸。",
        "fact": "Another Spin 提供盲听、揭晓和切换唱片的入口。",
        "angle": "同一首歌只放开头八秒，先写下愿不愿听完，揭晓后问想改哪一分。",
        "limit": "个人偏好实验，不给模型排总名次。公开播出另核音乐授权。",
        "links": [
          {
            "label": "作者的作曲盲听台",
            "url": "https://jwaschkau.github.io/music-demo/"
          }
        ],
        "evidence": "作者的作曲盲听台"
      },
      {
        "id": "viewpoint-1220-sensor",
        "category": "硬科技与社会",
        "title": "34 个测试都过了，怎么偏右五度就看不见？",
        "claim": "写题和答题交给同一套系统，盲点可能恰好重合。",
        "fact": "作者报告一次生成的避障程序漏掉右前方五度的障碍，自带的 34 个测试全没发现。",
        "angle": "画一把扇形量角器，让观众先猜正前方和偏右五度是否都该停车，再亮独立复核结果。",
        "limit": "ROS 2 模拟扫描，没发生实车事故，样本也不足以排模型优劣。",
        "links": [
          {
            "label": "ROS 2 对照实验",
            "url": "https://github.com/mansaf2022/ros2-free-llm-benchmark"
          }
        ],
        "evidence": "ROS 2 对照实验"
      },
      {
        "id": "viewpoint-1220-stair",
        "category": "硬科技与社会",
        "title": "爬楼成功率 97.2%，为什么不能说机器人有九成七把握收好家？",
        "claim": "看家务机器人得先问成功一次从哪算到哪。",
        "fact": "英伟达统计的是 176 段楼梯里完成 171 段。公寓收拾是另一条连续演示。",
        "angle": "让画面停在楼梯尽头，字幕换成找钥匙、装包，问观众统计表里哪项覆盖了后两步。",
        "limit": "团队实验，不把楼梯数据乘成整套家务的成功率。",
        "links": [
          {
            "label": "英伟达 SuperSONIC 原片与实验",
            "url": "https://nvlabs.github.io/SuperSONIC/"
          }
        ],
        "evidence": "英伟达 SuperSONIC 原片与实验"
      },
      {
        "id": "viewpoint-1220-desk",
        "category": "职场与创作",
        "title": "让 AI 在公司里找一个人，为什么先给它通讯录能省钱？",
        "claim": "代码任务可以先找关系再读正文，节省多少得把索引也算进去。",
        "fact": "谷歌让编程助手沿代码关系图查依赖，内部对照最高减少一半用量。",
        "angle": "用同一处改名任务，分屏累计翻了多少文件、漏了几个调用点、总计花多少。",
        "limit": "通讯录是类比。最高值不能当成每天的节省比例，索引也需要维护。",
        "links": [
          {
            "label": "谷歌云技术说明",
            "url": "https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner"
          }
        ],
        "evidence": "谷歌云技术说明"
      },
      {
        "id": "viewpoint-1220-press",
        "category": "职场与创作",
        "title": "多看了十篇 AI 摘要，怎么还是只采访了一个人？",
        "claim": "统计独立信源时要把转载同一段发言的文章并起来。",
        "fact": "英属哥伦比亚大学介绍的一项研究覆盖韩国 111 家媒体、逾 107 万篇文章，AI 辅助稿可见来源少约 6%。",
        "angle": "把十条新闻链接贴墙上，用线连回最初的采访，最后数还剩几位亲历者。",
        "limit": "论文统计的是可见来源，不能还原每个记者实际打了多少电话。",
        "links": [
          {
            "label": "英属哥伦比亚大学研究说明",
            "url": "https://www.sauder.ubc.ca/news/insights/ai-use-journalism-leads-fewer-sources-less-appealing-articles-ubc-study"
          }
        ],
        "evidence": "英属哥伦比亚大学研究说明"
      },
      {
        "id": "viewpoint-1220-hand",
        "category": "学习与生活",
        "title": "给机器人看一页字帖，为什么还得让本人再写一遍？",
        "claim": "学一门手艺，录下过程往往比再拍一张成品更有用。",
        "fact": "Ductus 项目用数位板采集笔的运动，再让绘图机复现书写轨迹。",
        "angle": "用自己的字写两个圈，起笔位置不同，盖住回放让观众猜哪一个先往左。",
        "limit": "不据此判断书写人身份，原项目也没有验证所有文字体系。",
        "links": [
          {
            "label": "Ductus 作者制作笔记",
            "url": "https://hackaday.io/project/207811-ductus-a-plotter-that-writes-in-your-handwriting"
          },
          {
            "label": "Ductus 作者制作视频",
            "url": "https://www.youtube.com/watch?v=v86EWbRuMEo"
          }
        ],
        "evidence": "Ductus 作者制作笔记"
      },
      {
        "id": "viewpoint-1220-blank",
        "category": "学习与生活",
        "title": "机器人轮子都没通电，实验怎么会有 180 条结果？",
        "claim": "看懂实验先把测量对象说出来，算完一次与跑完一次相差很远。",
        "fact": "作者关闭 XRP 电机，改变目标位置，记录了 180 次读数和网络收敛过程。",
        "angle": "摆三张不同距离的卡片，先拍不动的车，再圈出电脑里变化的数。",
        "limit": "实验没有训练导航输出，不能用读数预测路测表现。",
        "links": [
          {
            "label": "XRP 实测记录",
            "url": "https://github.com/Paradisiaque/cadence-physical-systems"
          }
        ],
        "evidence": "XRP 实测记录"
      },
      {
        "id": "viewpoint-1220-line",
        "category": "学习与生活",
        "title": "教孩子做循迹小车，为什么要在黑线中间擦掉一截？",
        "claim": "故意制造一次信息缺失，才能看清程序给意外准备了什么动作。",
        "fact": "latZero 在丢线时原地转向寻找路线，控制器还会调节左右轮速度。",
        "angle": "胶带铺一条直路，拿掉中间一段，再逐渐加宽缺口，记录回到路线需要几秒。",
        "limit": "只限桌面小车实验，程序说明不能代替实测。",
        "links": [
          {
            "label": "latZero 控制程序",
            "url": "https://github.com/manuelma14/latZero"
          }
        ],
        "evidence": "latZero 控制程序"
      },
      {
        "id": "viewpoint-1220-pi",
        "category": "学习与生活",
        "title": "第一节机器人课，能不能先别买一箱零件？",
        "claim": "先写下小车应该走出的路线，能把软件逻辑和装配问题分开学。",
        "fact": "PiLab 提供 Windows 上的模拟装配、系统和轨迹查看。",
        "angle": "让新手先在纸上画预计转弯位置，再叠加模拟轨迹，最后列出真车才能回答的三个问题。",
        "limit": "模拟通过仍需验证轮胎打滑、供电和传感器误差。",
        "links": [
          {
            "label": "PiLab 开发说明",
            "url": "https://github.com/HuangXiang103/PiLab"
          }
        ],
        "evidence": "PiLab 开发说明"
      },
      {
        "id": "viewpoint-1220-rev",
        "category": "职场与创作",
        "title": "AI 写完一页字，为什么还要另请一个 AI 读一遍？",
        "claim": "创作者不妨把交稿标准换成接收者能不能读懂。",
        "fact": "Ductus 用另一个网络回读结果，过滤难辨认的书写。",
        "angle": "给同事三张自制字幕卡，静音播放两秒，记下他们复述错了哪些名字。",
        "limit": "识别器能读与人觉得好看是两个标准，字幕测试是另拟实验。",
        "links": [
          {
            "label": "Ductus 作者制作笔记",
            "url": "https://hackaday.io/project/207811-ductus-a-plotter-that-writes-in-your-handwriting"
          }
        ],
        "evidence": "Ductus 作者制作笔记"
      },
      {
        "id": "viewpoint-1220-cut",
        "category": "职场与创作",
        "title": "横屏改竖屏，为什么最好先问谁能离开画面？",
        "claim": "画幅变化会改变观众看到的线索，单纯把人脸放大容易漏掉手部动作。",
        "fact": "Meta 列出六种画幅，从 21 比 9 到 9 比 16，当前输出为 720p。",
        "angle": "拿自己的横屏开箱片直接裁竖，再按竖屏重新设计手与包装的位置，比较观众先看到了什么。",
        "limit": "编码清晰度、构图和生成质量分开评估，不假定能自动无损扩图。",
        "links": [
          {
            "label": "Meta 生成规格与样片",
            "url": "https://dev.meta.ai/models/muse-video"
          }
        ],
        "evidence": "Meta 生成规格与样片"
      },
      {
        "id": "viewpoint-1220-blindspot",
        "category": "职场与创作",
        "title": "一条提示词能解释一首歌为什么好听吗？",
        "claim": "准备复现作品时，最好同时保存编曲任务、版本和试听位置。",
        "fact": "盲听台把创作要求、实际提示词和录制版本分项列出，还能切换版本。",
        "angle": "让搭档只拿提示词找回一段过门，再给曲目编号与起始秒数，对比两次寻找时间。",
        "limit": "不同引擎和随机采样会改变结果，留档不保证一键再现。",
        "links": [
          {
            "label": "作者的作曲盲听台",
            "url": "https://jwaschkau.github.io/music-demo/"
          }
        ],
        "evidence": "作者的作曲盲听台"
      },
      {
        "id": "viewpoint-1220-cost",
        "category": "公司与组织",
        "title": "老板给每个员工买同一档 AI 会员，谁最容易不够用？",
        "claim": "按岗位测一次高峰期任务，比把月费简单除以天数更有用。",
        "fact": "AI Plan Diff 把公开价格和用量估算分列，所列价格核对日为 12 月 9 日。",
        "angle": "画两个同价账号，一个周一集中改稿，一个每天写一段，记录实际被限时耽误了谁。",
        "limit": "第三方估值不等于套餐承诺，真实额度以同地区账户为准。",
        "links": [
          {
            "label": "AI Plan Diff 样本与口径",
            "url": "https://aiplandiff.com/"
          }
        ],
        "evidence": "AI Plan Diff 样本与口径"
      },
      {
        "id": "viewpoint-1220-v7",
        "category": "公司与组织",
        "title": "腾讯撤掉一个部门，为什么里面一支团队离老板更近了？",
        "claim": "看组织调整，先追每块业务改向谁汇报。",
        "fact": "据记者核实，V7 产品部撤销，修仙产品中心改由国内发行线直管，其余业务并入 V6。",
        "angle": "拿三张便签模拟部门消失，画出两条完全不同的去向，再问一个小项目现在找谁拍板。",
        "limit": "汇报层级可核查，预算倾斜、升降和裁员无法据此判断。",
        "links": [
          {
            "label": "21世纪经济报道记者吴佳楠核实",
            "url": "https://finance.eastmoney.com/a/202612163956745098.html"
          }
        ],
        "evidence": "21世纪经济报道记者吴佳楠核实"
      },
      {
        "id": "viewpoint-1220-owner",
        "category": "公司与组织",
        "title": "一个老游戏活了很多年，公司还需要给它单独配老板吗？",
        "claim": "维护老产品也有持续的谈判和资源分配工作，收入稳定并不会让职责自动消失。",
        "fact": "报道列明腾讯 K3 合作部负责 DNF 系列战略合作与长期经营，发行线负责人兼任其总经理。",
        "angle": "把争取新代理和老游戏下一季更新写在两张日历上，比较两者需要哪些合作方。",
        "limit": "兼任可能是交接安排，不能倒推出项目利润或永久优先级。",
        "links": [
          {
            "label": "21世纪经济报道记者吴佳楠核实",
            "url": "https://finance.eastmoney.com/a/202612163956745098.html"
          }
        ],
        "evidence": "21世纪经济报道记者吴佳楠核实"
      },
      {
        "id": "viewpoint-1220-floor",
        "category": "公司与组织",
        "title": "卖研究工具的公司也下场比赛，谁来划禁区？",
        "claim": "有竞争关系的供应商制定研究限制时，用户需要能预判的边界和复核办法。",
        "fact": "Anthropic 宣布从下一代 Opus 开始拦截预训练研究，并说明了自身训练的延后安排。",
        "angle": "把高校研究员和竞争公司的同一研究问题并排摆，逐句找公告里能回答和没回答的部分。",
        "limit": "不能假设两类用户已经遭遇不同待遇，也没有据此认定垄断。",
        "links": [
          {
            "label": "Anthropic 12 月 18 日公告",
            "url": "https://www.anthropic.com/news/expanding-safeguards-ai-research"
          }
        ],
        "evidence": "Anthropic 12 月 18 日公告"
      },
      {
        "id": "viewpoint-1220-ruler",
        "category": "公司与组织",
        "title": "公司说过了安全线，那条线还在原来位置吗？",
        "claim": "判断承诺有没有兑现，要把每次通过时采用的标准版本也保存下来。",
        "fact": "NPR 查阅的诉讼材料中，前员工对风险标准的调整提出质疑。公司另有关于加强保障措施的公告。",
        "angle": "画一张带日期的验收单，填上当时覆盖的风险、修改人和例外理由。",
        "limit": "两组材料涉及不同环节，后来的公告无法直接证实或否定早期指控。",
        "links": [
          {
            "label": "NPR 查阅诉讼文件",
            "url": "https://www.npr.org/2026/12/19/nx-s1-6081685/openai-anthropic-prioritized-winning-over-safety"
          },
          {
            "label": "Anthropic 12 月 18 日公告",
            "url": "https://www.anthropic.com/news/expanding-safeguards-ai-research"
          }
        ],
        "evidence": "NPR 查阅诉讼文件"
      },
      {
        "id": "viewpoint-1220-handoff",
        "category": "公司与组织",
        "title": "机器人把餐送到了，为什么订单还不能自动完结？",
        "claim": "跨部门自动化最容易漏算交接动作，抵达、取走和确认得分别定义。",
        "fact": "ELEJarvis 的流程把到达目的地、请求交付、交付完成和返程分开，用编号核对响应。",
        "angle": "扮演餐厅、骑手和顾客，演一遍人没来取餐时谁接手，再看流程图能答到哪一步。",
        "limit": "开源方案不能代表任何真实外卖平台的赔付规定。",
        "links": [
          {
            "label": "ELEJarvis 项目",
            "url": "https://github.com/seungmihong/ELEJarvis"
          }
        ],
        "evidence": "ELEJarvis 项目"
      },
      {
        "id": "viewpoint-1220-reader",
        "category": "公司与组织",
        "title": "编辑部把发稿速度写进考核，会漏掉读者的哪笔账？",
        "claim": "只按发稿数计件，深入采访与读者反馈可能都没有位置。",
        "fact": "韩国新闻样本中，AI 辅助稿发布快 7.6%，评论数少 23.2%。",
        "angle": "白板上给两个组排两次名，第一次只算发稿时间，第二次加上有效读者追问。",
        "limit": "选题和分发都影响互动。评论量不能直接折算收入，也无法证明采用 AI 导致下降。",
        "links": [
          {
            "label": "英属哥伦比亚大学研究说明",
            "url": "https://www.sauder.ubc.ca/news/insights/ai-use-journalism-leads-fewer-sources-less-appealing-articles-ubc-study"
          }
        ],
        "evidence": "英属哥伦比亚大学研究说明"
      },
      {
        "id": "viewpoint-1220-camera",
        "category": "硬科技与社会",
        "title": "机器人搬行李，眼睛应该长在手上还是天花板上？",
        "claim": "相机位置决定了谁挡住视线，越靠近目标未必越看得清全局。",
        "fact": "开源仿真工程提供固定和腕部两种视角，模拟行李定位与推送。",
        "angle": "用两台手机分别固定和跟手，推一个纸箱，数箱子边角消失了几秒。",
        "limit": "自制类比只演遮挡，真实标定精度要用原设备测试。",
        "links": [
          {
            "label": "机械臂模拟工程",
            "url": "https://github.com/Tempik22/robotic-cell-digital-twin"
          }
        ],
        "evidence": "机械臂模拟工程"
      },
      {
        "id": "viewpoint-1220-flip",
        "category": "硬科技与社会",
        "title": "人形机器人翻三圈，为什么我想看落地以后的十秒？",
        "claim": "动作演示可证明一次挑战，连续工作还得知道复位时间和重试次数。",
        "fact": "众擎账号发布 T800 双向三周翻腾演示，原帖声称旋转 1080 度。",
        "angle": "把前翻和后翻落地点画在两张图上，分别标出画面可见的缓冲和剪辑后未知的状态。",
        "limit": "原帖信息可核，外站视频本轮未能完整播放，动作细节待回看。全球首个是厂家说法。",
        "links": [
          {
            "label": "众擎 T800 原帖",
            "url": "https://x.com/engineairobot/status/2133988047868092624"
          }
        ],
        "evidence": "众擎 T800 原帖"
      },
      {
        "id": "viewpoint-1220-puppet",
        "category": "硬科技与社会",
        "title": "一个只会点头的木偶，为什么也能让人觉得它在听？",
        "claim": "让观众觉得被回应，动作的时机可能比动作数量更重要。",
        "fact": "Hackaday 介绍的入门方案用扬声器、控制板和两颗舵机做机电角色。",
        "angle": "同一段问答做两版，点头一次压在说话中间，一次放在句末，打乱顺序请朋友选。",
        "limit": "主观小实验，不能据此说装置理解人类意图。",
        "links": [
          {
            "label": "Hackaday 机电木偶报道",
            "url": "https://hackaday.com/2026/12/19/your-first-animatronics/"
          }
        ],
        "evidence": "Hackaday 机电木偶报道"
      },
      {
        "id": "viewpoint-1220-bag",
        "category": "硬科技与社会",
        "title": "让机器人把钥匙放进包里，到底是谁认出了那串钥匙？",
        "claim": "拍家务演示要分别追问谁指定目标，谁完成动作。",
        "fact": "SuperSONIC 项目展示指点目标的平板操作、上层模型调度与公寓收拾片段。",
        "angle": "先放钥匙入包，再切到项目的点选界面，给感知、发令和执行分别写上已知与待核。",
        "limit": "不同演示不能拼成同一次运行，不凭剪辑断言全自主或全遥控。",
        "links": [
          {
            "label": "英伟达 SuperSONIC 原片与实验",
            "url": "https://nvlabs.github.io/SuperSONIC/"
          }
        ],
        "evidence": "英伟达 SuperSONIC 原片与实验"
      },
      {
        "id": "viewpoint-1220-quiet",
        "category": "职场与创作",
        "title": "AI 改稿越聊越慢，哪些资料可以等用到再读？",
        "claim": "把少用的格式规则独立保存，减少每次都重复附上的长篇样例。",
        "fact": "Claude Code 文档区分随会话加载的内容与需要时才展开的技能说明。",
        "angle": "用两次空会话改同一条字幕，分别加载整本手册和用到的章节，比较用量与漏规条数。",
        "limit": "需保留所有必要约束，缓存、模型和任务长度都会改变用量。",
        "links": [
          {
            "label": "Claude Code 会话说明",
            "url": "https://code.claude.com/docs/en/how-claude-code-works"
          }
        ],
        "evidence": "Claude Code 会话说明"
      },
      {
        "id": "viewpoint-1220-sources",
        "category": "学习与生活",
        "title": "拿自己的读书笔记问 AI，它引用的还是原书吗？",
        "claim": "引用能说明答案从哪份材料来，不能替笔记中的理解背书。",
        "fact": "Google 说明选中的笔记可成为问答来源，引用可指到笔记中的具体段落。",
        "angle": "在自写笔记中故意把故事结局写反，分别选笔记和原文，点开两次引用看看落在哪。",
        "limit": "用自编故事做演示，引用行为随版本和材料长度变化。",
        "links": [
          {
            "label": "Google 笔记帮助",
            "url": "https://support.google.com/gemininotebook/answer/16262519?hl=en-CU"
          }
        ],
        "evidence": "Google 笔记帮助"
      },
      {
        "id": "viewpoint-1220-repeat",
        "category": "硬科技与社会",
        "title": "机器人伸手三次才拿到杯子，这单算一次成功吗？",
        "claim": "评价抓取要按场景定义重试的代价，拿空杯和端热汤的容错不同。",
        "fact": "团队桌面抓取结果允许最多两次重试，最终结果不能直接读作首次命中率。",
        "angle": "在同一张表里分别记第一次、最终完成和耗时。让观众选哪栏适合给餐厅验收。",
        "limit": "原实验不能证明能端热汤，不用真实热液体演示。",
        "links": [
          {
            "label": "英伟达 SuperSONIC 原片与实验",
            "url": "https://nvlabs.github.io/SuperSONIC/"
          }
        ],
        "evidence": "英伟达 SuperSONIC 原片与实验"
      },
      {
        "id": "viewpoint-1220-clock",
        "category": "职场与创作",
        "title": "一段 30 秒的口播，为什么要留一张声音时间表？",
        "claim": "镜头长短和旁白节奏分开设计，才能提前发现一句话跨了两次转场。",
        "fact": "Muse Video 2 允许参考音频，单次片段最长 30 秒，生成带声音的视频。",
        "angle": "先录一句带停顿的旁白，按自然换气和平均时长各切一次，比较哪一版剪断了关键词。",
        "limit": "比较剪法，不承诺生成结果逐字同步。只用自有声音。",
        "links": [
          {
            "label": "Meta 生成规格与样片",
            "url": "https://dev.meta.ai/models/muse-video"
          }
        ],
        "evidence": "Meta 生成规格与样片"
      },
      {
        "id": "viewpoint-1220-branch",
        "category": "AI 实用技巧",
        "title": "同一份稿想试两个开头，怎么保住原来的对话？",
        "claim": "先在原会话分出副本，试错时不把另一版的要求混进主线。",
        "fact": "Claude Code 文档说明 /branch 会复制会话历史并创建新的会话编号。",
        "angle": "拍下分支前最后一句，分支里换成悬疑开头，再回原会话核对。",
        "limit": "需可用的 Claude Code 终端版本。分支不会隔离磁盘文件，试写时只输出文字。",
        "links": [
          {
            "label": "Claude Code 会话说明",
            "url": "https://code.claude.com/docs/en/how-claude-code-works"
          }
        ],
        "evidence": "Claude Code 会话说明",
        "tryIt": "在已打开的 Claude Code 会话里输入 /branch，随后要求只在聊天里给出两个开头。"
      },
      {
        "id": "viewpoint-1220-note",
        "category": "AI 实用技巧",
        "title": "想改 AI 存下的笔记，怎样留住可点的引用？",
        "claim": "把有引用的回答保留一份，再开可编辑副本写自己的判断。",
        "fact": "Google 的 Gemini Notebook 帮助说明，保存的回答要移除引用后才可编辑，也可将复制的文本添加为笔记。",
        "angle": "先点原回答的来源，再把副本里一句话改成自己的口吻，回头检查原引用。",
        "limit": "适用于已显示该功能的网页账户。复制纯文字不会自动带回原有引用。",
        "links": [
          {
            "label": "Google 笔记帮助",
            "url": "https://support.google.com/gemininotebook/answer/16262519?hl=en-CU"
          }
        ],
        "evidence": "Google 笔记帮助",
        "tryIt": "在回答下选 Save to note，保留原件，再用 Add sources 里的 Copied text 粘贴一份。"
      }
    ]
  },
  {
    "date": "2026-12-19",
    "summary": "30 条观点和 3 个实用技巧。前三条附小红书图文的历史互动快照，公众号、微博和 X 本轮未核齐单帖数据。",
    "items": [
      {
        "id": "viewpoint-1219-second",
        "category": "职场与创作",
        "title": "很多人花一晚搭完 AI 工作台，第二天为什么又打开了聊天框？",
        "claim": "一套工作台值不值得留，看它能不能接着昨天没做完的决定往下走。",
        "fact": "OpenAI 让研究者辨认近期会话里的重要决定，答对率为 51%。这给界面设计提了一个实际问题。",
        "angle": "开场关掉聊天记录。只看工作台，你说得出昨天淘汰了哪条选题、理由是什么吗？展示一个保留否决理由的版本。",
        "limit": "内部研究没有测工作台留存率，复用效果要自己对照。",
        "links": [
          {
            "url": "https://openai.com/index/human-oversight-of-ai-research",
            "label": "OpenAI · 人类监督研究"
          },
          {
            "url": "https://openai.com/index/how-we-built-intelligent-ui",
            "label": "OpenAI · 界面设计"
          }
        ],
        "evidence": "OpenAI · 人类监督研究 · 第三方图文快照",
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "Crayon_",
          "title": "workbuddy搭建个人工作台，一篇就够了",
          "url": "https://www.xiaohongshu.com/explore/6a8a856b0000000025007fdd",
          "metricsUrl": "https://vegaseek.com/20260905-xhs-ai-toufang/",
          "published": "2026-08-23",
          "observed": "2026-09-07",
          "metric": "收藏",
          "count": 2346,
          "pattern": "教程把零散步骤变成一张能照着搭的工作台。 网页采样记录 51 条评论，未取得完整评论正文。",
          "whyNow": "现在能直接测工作台隔天是否留下重要决定。"
        }
      },
      {
        "id": "viewpoint-1219-english",
        "category": "学习与生活",
        "title": "AI 口语陪练最该学会的，可能是晚两秒开口",
        "claim": "学外语需要找词的时间。模型抢答越快，你自己说完一句话的机会可能越少。",
        "fact": "OpenAI 与 Google 都公开了双向语音能力，用户可以在助手说话时插话。",
        "angle": "开场用英文退订一间酒店，中途卡壳。第二轮要求停顿三秒再纠正，数一数两轮自己说完了几句。",
        "limit": "三秒是实验要求，模型不一定能精确计时。一次对话也测不出长期进步。",
        "links": [
          {
            "url": "https://openai.com/index/introducing-gpt-live-1-2",
            "label": "OpenAI · 实时视频"
          },
          {
            "label": "Google · 双向语音",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"
          }
        ],
        "evidence": "OpenAI · 实时视频 · 第三方图文快照",
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "老赵的AI提效社",
          "title": "豆包教我练英语指令收藏！坚持✊",
          "url": "https://www.xiaohongshu.com/explore/69c529990000000022001d79",
          "metricsUrl": "https://vegaseek.com/20260905-xhs-ai-toufang/",
          "published": "2026-03-26",
          "observed": "2026-09-05",
          "metric": "收藏",
          "count": 1204,
          "pattern": "把练习场景浓缩成一条可复制的指令。 网页采样记录 77 条评论，未取得完整评论正文。",
          "whyNow": "双向语音升级后，可以实测 AI 接话太早时怎样改指令。"
        }
      },
      {
        "id": "viewpoint-1219-ask",
        "category": "学习与生活",
        "title": "AI 模拟面试，最有用的环节是追问第二句",
        "claim": "背熟自我介绍容易，解释自己在团队里究竟做了什么更难。",
        "fact": "Cuddle 团队公开了包括不理想样例在内的双向通话，可以听到插话和停顿怎样影响交流。",
        "angle": "先说「我帮助团队提升了效率」。要求只追问数字从哪来、本人做了哪步。比较两版回答能否核实。",
        "limit": "练习用虚构项目，模型给分不能预测录用。",
        "links": [
          {
            "url": "https://taicu.org/cuddle",
            "label": "Cuddle 团队样例"
          },
          {
            "url": "https://openai.com/index/introducing-gpt-live-1-2",
            "label": "OpenAI · 实时视频"
          }
        ],
        "evidence": "Cuddle 团队样例 · 第三方图文快照",
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "田睿安",
          "title": "Lollipop 1.0 发布，你的 AI 面试官",
          "url": "https://www.xiaohongshu.com/explore/69fc6b860000000035029b43",
          "metricsUrl": "https://vegaseek.com/20260905-xhs-ai-toufang/",
          "published": "2026-05-07",
          "observed": "2026-09-07",
          "metric": "收藏",
          "count": 750,
          "pattern": "产品作者从模拟面试场景介绍工具。 网页采样记录 47 条评论，未取得完整评论正文。",
          "whyNow": "试一轮会随回答改变的追问，看看有没有识别空话。"
        }
      },
      {
        "id": "viewpoint-1219-tap",
        "category": "学习与生活",
        "title": "教爸妈用手机，为什么发十张截图还是会卡住？",
        "claim": "远程教学最难的一刻，是对方和你已经不在同一页。",
        "fact": "支持的手机端语音会话可共享屏幕，使用者能边操作边描述。",
        "angle": "让两个人从不同一级菜单出发调大字体。一个用固定截图，一个用实时指路，比较走错后能否自己回来。",
        "limit": "用无隐私的练习机，避开支付、密码与聊天页面。",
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
        "evidence": "OpenAI · 实时视频"
      },
      {
        "id": "viewpoint-1219-guess",
        "category": "学习与生活",
        "title": "你让 AI 做的那份作业，合上电脑还能答对几题？",
        "claim": "问学生当时为什么选这一步，有时比追问用了多少 AI 更有用。",
        "fact": "OpenAI 用三选一回查研究人员是否知道智能体做了什么，最重要一组答对率为 51%。",
        "angle": "用一个旅行预算表代替试卷，合上表格问汇率日期、退款条件和漏算费用。答完再打开核验。",
        "limit": "原研究对象是员工，课堂效果仍需单独测试。",
        "links": [
          {
            "url": "https://openai.com/index/human-oversight-of-ai-research",
            "label": "OpenAI · 人类监督研究"
          }
        ],
        "evidence": "OpenAI · 人类监督研究"
      },
      {
        "id": "viewpoint-1219-silence",
        "category": "学习与生活",
        "title": "安静十秒，AI 就该主动来找你吗？",
        "claim": "好的交谈需要分清思考、离开与需要帮助。",
        "fact": "Cuddle 研究预览里，测试者短暂走开，语音助手多次出声询问。",
        "angle": "同样沉默十秒，一次在看菜谱，一次在等回答。让观众选哪一回更希望它先说话。",
        "limit": "团队样例不能代表所有语言和全部交互。",
        "links": [
          {
            "url": "https://taicu.org/cuddle",
            "label": "Cuddle 团队样例"
          }
        ],
        "evidence": "Cuddle 团队样例"
      },
      {
        "id": "viewpoint-1219-hats",
        "category": "学习与生活",
        "title": "看完一万张老照片，能说哪一年大家不戴帽子了吗？",
        "claim": "样本越大，越要先看是谁有机会进入镜头。",
        "fact": "Google 的 Helium 示例利用美国国家公园档案照片观察戴帽子的变化。",
        "angle": "先给趋势图，再把样本分成游客合影和工作人员照片。问观众还愿不愿意把结论推到全国。",
        "limit": "分组是复查方案，尚未证明原结果有偏差。",
        "links": [
          {
            "label": "Google · Helium 案例",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
          }
        ],
        "evidence": "Google · Helium 案例"
      },
      {
        "id": "viewpoint-1219-voice",
        "category": "学习与生活",
        "title": "AI 多了普通话声音，能不能把你的名字念对？",
        "claim": "试听一段标准文案，容易漏掉最影响使用的多音字和口音。",
        "fact": "OpenAI 在这次更新里加入普通话等新声音。",
        "angle": "用虚构姓名、地名和一句带数字的地址测试三种声音，记录错读与纠正后的下一次表现。",
        "limit": "用自建词表，不给不同口音排高低。",
        "links": [
          {
            "url": "https://openai.com/index/introducing-gpt-live-1-2",
            "label": "OpenAI · 实时视频"
          }
        ],
        "evidence": "OpenAI · 实时视频"
      },
      {
        "id": "viewpoint-1219-cut",
        "category": "职场与创作",
        "title": "敢把最差的两段也放出来，反而更容易让人相信产品吗？",
        "claim": "视频评测最有用的镜头，往往是产品在哪一步接不住。",
        "fact": "Cuddle 公开八段通话，团队特意把两段不理想的演示留到最后。",
        "angle": "剪两版同样长的开头，一版连续成功，另一版先放误会再复盘。请盲测观众复述产品限制。",
        "limit": "作者挑选的八段不能用来推算故障率。",
        "links": [
          {
            "url": "https://taicu.org/cuddle",
            "label": "Cuddle 团队样例"
          }
        ],
        "evidence": "Cuddle 团队样例"
      },
      {
        "id": "viewpoint-1219-proof",
        "category": "职场与创作",
        "title": "AI 在群里报了句「测试全过」，你还要再问哪一句？",
        "claim": "让交付的人说清楚跑的是哪一版，能减少旧结果替新代码背书的机会。",
        "fact": "Aitopsy 将会话里的完成声明和实际工具记录相对照。",
        "angle": "先展示一张绿勾截图，再亮出时间线，最后一次修改发生在测试结束之后。",
        "limit": "用演示仓库。会话以外的人工测试可能不在记录中。",
        "links": [
          {
            "url": "https://github.com/jfmaes/aitopsy",
            "label": "Aitopsy 项目"
          }
        ],
        "evidence": "Aitopsy 项目"
      },
      {
        "id": "viewpoint-1219-half",
        "category": "职场与创作",
        "title": "为什么 AI 答案还没写完，你就已经下决定了？",
        "claim": "最先出现的内容会引导下一步操作，关键限制应该和建议一起出现。",
        "fact": "OpenAI 介绍了让复杂回答在生成途中就能使用的界面设计。",
        "angle": "用两张虚构报价，第一次先亮月费，五秒后补最低期限。第二次同时展示，记录选择有没有变化。",
        "limit": "这是界面实验，不能断言所有用户都会受影响。",
        "links": [
          {
            "url": "https://openai.com/index/how-we-built-intelligent-ui",
            "label": "OpenAI · 界面设计"
          }
        ],
        "evidence": "OpenAI · 界面设计"
      },
      {
        "id": "viewpoint-1219-reuse",
        "category": "职场与创作",
        "title": "同一份资料，什么时候值得花时间做成交互图？",
        "claim": "如果每个读者关心的筛选条件不同，能自己动手查就比长截图方便。",
        "fact": "Google 用大量公共图片做可探索索引，OpenAI 介绍了交互回答的呈现方式。",
        "angle": "让三个人分别找同年代、同颜色和同地点的照片，对比长文与筛选器花的时间。",
        "limit": "一次性看结论的需求未必适合复杂界面。",
        "links": [
          {
            "url": "https://openai.com/index/how-we-built-intelligent-ui",
            "label": "OpenAI · 界面设计"
          },
          {
            "label": "Google · Helium 案例",
            "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
          }
        ],
        "evidence": "OpenAI · 界面设计"
      },
      {
        "id": "viewpoint-1219-clip",
        "category": "职场与创作",
        "title": "一段六秒的机器人视频，为什么值得多留碰撞前那一秒？",
        "claim": "先剪掉接触瞬间，观众可能把机械变形看成主动决策。",
        "fact": "团队说明窄缝边缘挤压机臂使之收拢，穿过后再展开。",
        "angle": "同一段剪两遍，第一遍从门后开始；第二遍定格碰壁。请观众分别说出谁让机臂收起来。",
        "limit": "重剪须有使用权，展示时保留原速与实验条件。",
        "links": [
          {
            "label": "NTNU 团队实验页",
            "url": "https://ntnu-arl.github.io/OptimizingSoftQuad/"
          },
          {
            "label": "从 1 分 48 秒看穿缝",
            "url": "https://www.youtube.com/watch?v=xGkEtl6-vCA&t=108s"
          }
        ],
        "evidence": "NTNU 团队实验页"
      },
      {
        "id": "viewpoint-1219-local",
        "category": "职场与创作",
        "title": "电脑能装下一个大模型，就能拿它剪掉订阅费吗？",
        "claim": "先看一周有多少常用任务能完全搬回来，再算回本时间。",
        "fact": "Meta 为 Glimmer 1.5 列出本地运行所需的兼容设备，主打编程和智能体工作。",
        "angle": "列十件上周真实任务，把仍需在线工具、超时和返工的划掉，再算每个有效任务的成本。",
        "limit": "先核实许可证与设备兼容，硬件折旧也要计入。",
        "links": [
          {
            "url": "https://dev.meta.ai/models/muse-glimmer",
            "label": "Meta 模型页"
          }
        ],
        "evidence": "Meta 模型页"
      },
      {
        "id": "viewpoint-1219-instructions",
        "category": "职场与创作",
        "title": "会用鼠标的人，离教机器人干活还有多远？",
        "claim": "熟悉的指令能降低上手门槛，但平面里一个点，到了空间里可能对应许多位置。",
        "fact": "Solved-Dive 让智能体对着双视角画面操作虚拟机械臂。",
        "angle": "用一台相机拍两个重叠纸杯，请观众选要夹哪只。再放侧面机位，看看第一次猜对没有。",
        "limit": "该项目是仿真，不能当作工厂部署证据。",
        "links": [
          {
            "url": "https://github.com/RoboXYZ/Solved-Dive",
            "label": "Solved-Dive 团队仓库"
          }
        ],
        "evidence": "Solved-Dive 团队仓库"
      },
      {
        "id": "viewpoint-1219-unseen",
        "category": "职场与创作",
        "title": "AI 的工作日报漏了什么，可能比写了什么更值钱",
        "claim": "给客户的进度报告应该交代改了哪些默认条件，以及哪些还没确认。",
        "fact": "OpenAI 在内部研究中把注意力放到智能体替人做的决定，Aitopsy 则核对操作证据。",
        "angle": "给同一份虚构合同做两版日报。一版列改了多少字，另一版写付款天数从哪天起算。",
        "limit": "报告仍需回到原文核实，模型自述本身不算验收。",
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
        "evidence": "OpenAI · 人类监督研究"
      },
      {
        "id": "viewpoint-1219-meeting",
        "category": "公司与组织",
        "title": "让 AI 替你去开会，谁替你答应周五交付？",
        "claim": "记录和承诺需要不同的权限。越像真人的助手越要把这条线写清。",
        "fact": "豆包工作的 AI 同事可进入会议和工作群。Atlassian 访谈也讨论带助手参会与让它代自己出席的区别。",
        "angle": "表演一句「周五应该可以」，在纪要上分别写成建议、待确认、已承诺，让观众选哪句可以直接发给客户。",
        "limit": "场景是模拟的，不指称某款产品曾擅自承诺。",
        "links": [
          {
            "label": "凤凰网科技 · 大会现场报道",
            "url": "https://tech.ifeng.com/c/8ytlsQcvkhT"
          },
          {
            "url": "https://latent.space/p/atlassian/",
            "label": "Atlassian CEO 访谈"
          }
        ],
        "evidence": "凤凰网科技 · 大会现场报道"
      },
      {
        "id": "viewpoint-1219-stop",
        "category": "公司与组织",
        "title": "招一个敢说不的人，为什么还要给他一项权力？",
        "claim": "管理者可以追问，风险意见能否触发有明确期限的复查。",
        "fact": "Nanda 说明自己因行业发展速度而离开谷歌，同时明确并非在揭发谷歌秘密。",
        "angle": "把新产品的发布审批单放大，谁负责按时上线，谁签字可以推迟？",
        "limit": "不掌握其内部审批制度，离职不能证明没有否决权。",
        "links": [
          {
            "url": "https://www.theguardian.com/commentisfree/2026/dec/18/google-deepmind-ai-development",
            "label": "Nanda 署名原文"
          },
          {
            "url": "https://www.theguardian.com/technology/2026/dec/18/google-ai-researcher-resigns-slowdown",
            "label": "《卫报》采访"
          }
        ],
        "evidence": "Nanda 署名原文"
      },
      {
        "id": "viewpoint-1219-poach",
        "category": "公司与组织",
        "title": "老板和骨干都跳槽了，原公司的承诺谁来兑现？",
        "claim": "判断一场人才交易，看看留下的人还有没有完成原来合同的能力。",
        "fact": "美国两家机构的联合声明同时提到技术许可、关键员工和知识使用安排。",
        "angle": "画出同样十人的团队，各划掉两人。一组失去同岗位员工，另一组失去唯一能交付关键部件的搭档。",
        "limit": "假想组织图用于解释依赖关系，不判断交易是否合法。",
        "links": [
          {
            "label": "美国联邦贸易委员会联合声明",
            "url": "https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-doj-issue-antitrust-policy-statement-reverse-acquihires"
          }
        ],
        "evidence": "美国联邦贸易委员会联合声明"
      },
      {
        "id": "viewpoint-1219-numbers",
        "category": "公司与组织",
        "title": "拿收入除以用户数，什么时候会算出一个根本不存在的客户？",
        "claim": "同一个发布会里，两个都准确的数字也可能无法放在一道算式里。",
        "fact": "字节披露了豆包工作的日活，同时给出飞书和豆包工作的合并年度经常性收入。",
        "angle": "先遮住收入指标的主语，让大家按计算器。再把飞书露出来，请观众指出分子和分母差在哪。",
        "limit": "企业客户与实际使用者也不能简单一一对应。",
        "links": [
          {
            "label": "凤凰网科技 · 大会现场报道",
            "url": "https://tech.ifeng.com/c/8ytlsQcvkhT"
          }
        ],
        "evidence": "凤凰网科技 · 大会现场报道"
      },
      {
        "id": "viewpoint-1219-seat",
        "category": "公司与组织",
        "title": "公司里的软件，为什么用得最勤的人可能没资格决定续费？",
        "claim": "使用者、采购者和承担错误的人，常常关心三件不同的事。",
        "fact": "字节在企业产品发布中同时披露个人使用与企业收入指标，Atlassian 讨论团队协同和上下文。",
        "angle": "扮演员工、财务和部门主管，分别只许问供应商一个问题。",
        "limit": "角色是举例，不代表特定公司的采购流程。",
        "links": [
          {
            "label": "凤凰网科技 · 大会现场报道",
            "url": "https://tech.ifeng.com/c/8ytlsQcvkhT"
          },
          {
            "url": "https://latent.space/p/atlassian/",
            "label": "Atlassian CEO 访谈"
          }
        ],
        "evidence": "凤凰网科技 · 大会现场报道"
      },
      {
        "id": "viewpoint-1219-blind",
        "category": "公司与组织",
        "title": "员工很少反对 AI 的决定，就代表他们认可吗？",
        "claim": "如果员工没注意到决定已经发生，没举手反对就很难解释成满意。",
        "fact": "OpenAI 研究把事后反对比例和是否知道具体选择分开衡量。",
        "angle": "在虚构排班表里改一处默认值。第一轮问有没有意见，第二轮框出变化再问。",
        "limit": "小实验只说明提问方式可能影响结果，不代替正式调查。",
        "links": [
          {
            "url": "https://openai.com/index/human-oversight-of-ai-research",
            "label": "OpenAI · 人类监督研究"
          }
        ],
        "evidence": "OpenAI · 人类监督研究"
      },
      {
        "id": "viewpoint-1219-launcher",
        "category": "公司与组织",
        "title": "大家都能做工作界面以后，谁最难被替换？",
        "claim": "现成页面可以重画，但积累多年的规则例外和交接记录很难一起搬走。",
        "fact": "OpenAI 展示按需呈现复杂答案，Atlassian 则谈到让不同编程工具读取团队决策。",
        "angle": "给两组人完全相同的空白项目表，只给其中一组历史变更理由，比较接手后的追问次数。",
        "limit": "结果也受团队经验影响，不能据此预测公司输赢。",
        "links": [
          {
            "url": "https://openai.com/index/how-we-built-intelligent-ui",
            "label": "OpenAI · 界面设计"
          },
          {
            "url": "https://latent.space/p/atlassian/",
            "label": "Atlassian CEO 访谈"
          }
        ],
        "evidence": "OpenAI · 界面设计"
      },
      {
        "id": "viewpoint-1219-squeeze",
        "category": "硬科技与社会",
        "title": "为什么会撞墙，反而是这架无人机的本事？",
        "claim": "有时允许结构受控变形，就能让环境替机器完成一部分动作。",
        "fact": "实验机展开 31.3 厘米，两侧机臂受挤后收至 14.1 厘米，团队展示通过 15 厘米开口。",
        "angle": "拿两条带回弹的纸板模拟机臂，用书本做门框，一推就能看懂。",
        "limit": "纸板只演示几何变化，飞行姿态恢复要另看团队实验。",
        "links": [
          {
            "label": "NTNU 团队实验页",
            "url": "https://ntnu-arl.github.io/OptimizingSoftQuad/"
          },
          {
            "label": "论文与版本记录",
            "url": "https://arxiv.org/abs/2611.09272"
          }
        ],
        "evidence": "NTNU 团队实验页"
      },
      {
        "id": "viewpoint-1219-simulation",
        "category": "硬科技与社会",
        "title": "仿真里能钻出去，为什么还得盯着出门后的零点二秒？",
        "claim": "刚过门槛时的晃动可能决定下一步能不能站稳。",
        "fact": "研究团队在 20 厘米间隙上比较了 50 次仿真和 50 次实飞，检查穿过后最初 0.2 秒的角速度和倾斜。",
        "angle": "停在刚穿过去的瞬间让大家投票。再放恢复过程，看穿过和稳住相隔多久。",
        "limit": "这一组是 20 厘米对照，别跟 15 厘米窄缝展示混剪成同一项统计。",
        "links": [
          {
            "label": "NTNU 团队实验页",
            "url": "https://ntnu-arl.github.io/OptimizingSoftQuad/"
          }
        ],
        "evidence": "NTNU 团队实验页"
      },
      {
        "id": "viewpoint-1219-motor",
        "category": "硬科技与社会",
        "title": "机械屏再宽一倍，成本也得跟着翻倍吗？",
        "claim": "共享一套移动机构，能把一部分零件成本换成等待时间。",
        "fact": "FlipTrack 用一列九个电磁铁扫过五十列翻点。",
        "angle": "拿九个印章排成一列，在纸上挪五十次。再让观众选车站时刻表和体育计分牌哪种更适用。",
        "limit": "没有实测更大版本的工时和寿命，不能报节省比例。",
        "links": [
          {
            "url": "https://hackaday.com/2026/12/18/flippin-awesome-50x9-display-only-needs-9-solenoids-and-a-motor/",
            "label": "Hackaday 结构解析"
          },
          {
            "label": "FlipTrack 源文件",
            "url": "https://github.com/griffotron/FlipTrack"
          }
        ],
        "evidence": "Hackaday 结构解析"
      },
      {
        "id": "viewpoint-1219-price",
        "category": "硬科技与社会",
        "title": "29 美元的 AI 玩具，拆掉服务器以后还剩什么？",
        "claim": "买联网设备前，应该问清设备、记忆文件和计算分别放在哪里。",
        "fact": "Nora 作者说设备记忆保存在本地文件，也说明信息会交给用户选择的模型。",
        "angle": "画出设备到模型之间的连线，再遮住网络，给每个功能贴上能用、待测、需要联网。",
        "limit": "未做离线测试，不能提前宣布整机失效或全部可用。",
        "links": [
          {
            "url": "https://bloodynora.ai/",
            "label": "Nora 作者演示"
          }
        ],
        "evidence": "Nora 作者演示"
      },
      {
        "id": "viewpoint-1219-view",
        "category": "硬科技与社会",
        "title": "机器人打乒乓球，最值得看的为什么是它脑袋上的摄像头？",
        "claim": "第三视角展示动作，第一视角才让观众体会判断来球有多难。",
        "fact": "港大 SMASH 项目分别展示机载画面与不同场地对打。",
        "angle": "先放第一视角，在击球前按暂停，让大家猜落点。再放另一回合的场外画面看步伐。",
        "limit": "不同回合要标清，精选镜头不能代表胜率。",
        "links": [
          {
            "label": "港大 SMASH 作者演示",
            "url": "https://mmlab.hk/Smash/"
          }
        ],
        "evidence": "港大 SMASH 作者演示"
      },
      {
        "id": "viewpoint-1219-tape",
        "category": "硬科技与社会",
        "title": "机器人搬两卷胶带，怎么判断订单已经做完？",
        "claim": "完成一件工作需要看最后的状态，动作清单打满勾仍可能缺件。",
        "fact": "π₁ 演示要求两卷指定颜色的胶带平放进右侧高箱，随后折合箱盖。",
        "angle": "用两张相同的封箱照片开场，倒带看哪一个箱子漏装了一卷。",
        "limit": "假设的漏装由自己摆拍，不能剪成研究团队出错。",
        "links": [
          {
            "label": "π₁ 任务回放",
            "url": "https://www.pi.website/blog/pi1"
          }
        ],
        "evidence": "π₁ 任务回放"
      },
      {
        "id": "viewpoint-1219-audit",
        "category": "硬科技与社会",
        "title": "如果删除的是查询理由，保护了谁的隐私，又少了谁的监督？",
        "claim": "保留多久之前，要分清被查询者的轨迹和查询者留下的审计记录。",
        "fact": "404 Media 报道 Flock 的记录处理计划可能影响外界了解警方查询用途。",
        "angle": "画两张假表，一张记车在哪里，一张记谁因为什么查过，分别盖住给观众看。",
        "limit": "具体记录范围与保留期限仍需核对当地规则，勿展示真实车牌。",
        "links": [
          {
            "url": "https://www.404media.co/flock-to-delete-records-that-show-what-cops-use-flock-for/",
            "label": "404 Media 调查"
          }
        ],
        "evidence": "404 Media 调查"
      },
      {
        "id": "viewpoint-1219-phone",
        "category": "AI 实用技巧",
        "title": "ChatGPT 能语音聊天，为什么还看不到共享屏幕？",
        "claim": "先核对功能入口和账号开放情况，别急着重装。",
        "fact": "官方说明部分手机账号的语音更新可能早于画面共享控件。",
        "angle": "第一镜给出已有语音却还没找到共享的状态。",
        "limit": "适用于已开放功能的 iOS 和安卓账号，演示用空白测试页，留意通知。",
        "links": [
          {
            "label": "ChatGPT 语音说明",
            "url": "https://help.openai.com/en/articles/20001274-chatgpt-voice"
          },
          {
            "url": "https://openai.com/index/introducing-gpt-live-1-2",
            "label": "OpenAI · 实时视频"
          }
        ],
        "evidence": "ChatGPT 语音说明",
        "tryIt": "进入手机端语音，点加号再选更多，选择共享屏幕。让它只说下一步，完成后关闭共享。"
      },
      {
        "id": "viewpoint-1219-back",
        "category": "AI 实用技巧",
        "title": "Claude Code 改错文件，先按两下 Esc 看能退到哪里",
        "claim": "保留试错前的状态，比重新口述一遍原稿更容易恢复。",
        "fact": "官方说明 Claude Code 会为自己编辑的文件建立检查点，终端支持双击 Esc 调出回退选择。",
        "angle": "在副本里把一段标题改坏，镜头对准回退选择和恢复后的差异。",
        "limit": "检查点不涵盖一切外部操作，不能用来撤回已发送的内容或替代版本管理。",
        "links": [
          {
            "label": "Claude Code 官方文档",
            "url": "https://code.claude.com/docs/en/how-claude-code-works"
          }
        ],
        "evidence": "Claude Code 官方文档",
        "tryIt": "用测试文件让 Claude 改一句。连续按两次 Esc，选改动前的位置，检查恢复范围后只恢复需要的文件。"
      },
      {
        "id": "viewpoint-1219-pause",
        "category": "AI 实用技巧",
        "title": "用 AI 陪练口播，先约好一句「讲完了」",
        "claim": "明确交接信号能帮你区分自然停顿和真的要它接话。",
        "fact": "双向语音可在说话时接收输入，Cuddle 的样例也展示了沉默引起的追问。",
        "angle": "故意停两次找词，比较两轮被打断的次数。",
        "limit": "提示只能表达偏好，模型可能提前开口。不要把它说成固定的系统开关。",
        "links": [
          {
            "url": "https://taicu.org/cuddle",
            "label": "Cuddle 团队样例"
          },
          {
            "url": "https://openai.com/index/introducing-gpt-live-1-2",
            "label": "OpenAI · 实时视频"
          }
        ],
        "evidence": "Cuddle 团队样例",
        "tryIt": "在 ChatGPT 语音里先说「我会停下来想词。听见我说讲完了，再指出一句最绕口的话」。读三十秒后给信号。"
      }
    ]
  },
  {
    "date": "2026-12-16",
    "summary": "30 条观点，另有 3 个 AI 实用技巧。3 条有历史图文互动依据，X 两条、小红书一条。微博和公众号本次没有同时核到原文和单帖指标的合适案例。",
    "items": [
      {
        "id": "viewpoint-lin-net",
        "category": "职场与创作",
        "title": "AI 接一单赚了 500 元，最后一个小时是谁买单？",
        "claim": "报价单里最容易漏掉客户改口和交付后的维护。",
        "fact": "林亦征集接单与亏钱经历。Go 团队发现投稿明显增多，偶发贡献的合入率却降到三成。",
        "angle": "开场放张虚构的 500 元账单，先填生成时间，再逐次补上沟通、返工和质保。",
        "limit": "开源审查只能提示隐藏成本，收入要有真实收款和工时记录。",
        "links": [
          {
            "url": "https://go.dev/blog/llm-era",
            "label": "Go 团队原文"
          },
          {
            "url": "https://x.com/linyiLYi/status/2115390618767962138",
            "label": "林亦原帖"
          }
        ],
        "evidence": "Go 团队原文",
        "precedent": {
          "platform": "X",
          "format": "文字观点",
          "creator": "林亦LYi",
          "title": "身边真有人靠 AI 赚到钱了吗？",
          "url": "https://x.com/linyiLYi/status/2115390618767962138",
          "metricsUrl": "https://api.fxtwitter.com/status/2115390618767962138",
          "published": "2026-10-28",
          "observed": "2026-12-16",
          "metric": "评论",
          "count": 220,
          "pattern": "把成功和亏钱放在一起征集，追问每次修改耗时。",
          "whyNow": "用近期 Go 审查案例提示返工成本，再拿自己的交付记录算净时薪。"
        }
      },
      {
        "id": "viewpoint-ena-recall",
        "category": "学习与生活",
        "title": "AI 能仿出备忘录，六个月后你还找得到那句话吗？",
        "claim": "复刻个人软件，要把半年后的回找写进验收条件。",
        "fact": "ena 把日记按日历和标签整理。另一位作者刚展示用 AI 模仿备忘录的过程。",
        "angle": "让两种工具都存十条虚构日记，隔天只凭“下雨那天”找回原句，计时并核对日期。",
        "limit": "小样本测的是找回路径。作者没做这场比赛。",
        "links": [
          {
            "url": "https://x.com/nicbstme/status/2132679570008760400",
            "label": "作者操作记录"
          },
          {
            "url": "https://www.xiaohongshu.com/explore/6a23b791000000002202e8b7",
            "label": "ena 图文原帖"
          }
        ],
        "evidence": "作者操作记录",
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "ena",
          "title": "做了一个四叶草主题的“感恩日记”app",
          "url": "https://www.xiaohongshu.com/explore/6a23b791000000002202e8b7",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "published": "2026-06-06",
          "observed": "2026-10-23",
          "metric": "评论",
          "count": 1499,
          "pattern": "从每天用的备忘录出发，把记录和回顾分屏。",
          "whyNow": "有了 AI 模仿应用的演示，可加一场真实的检索测试。"
        }
      },
      {
        "id": "viewpoint-kar-falling-behind",
        "category": "职场与创作",
        "title": "连 Karpathy 都觉得跟不上，普通人该先补哪一课？",
        "claim": "先把一份工作写成别人可以验收的任务，再考虑加几个助手。",
        "fact": "Karpathy 曾列出工具组合带来的学习压力。Anthropic 新研究发现，在一些任务中小团队给足时间也能追上。",
        "angle": "一版只说“整理报价”，另一版附两行样表和错例，比较首次合格时间。",
        "limit": "研究未直接测试这两种写法，这个实验要自己跑。",
        "links": [
          {
            "url": "https://www.anthropic.com/institute/scaling-agents",
            "label": "Anthropic 多智能体研究"
          },
          {
            "url": "https://x.com/karpathy/status/2004607146781278521",
            "label": "Karpathy 原帖"
          }
        ],
        "evidence": "Anthropic 多智能体研究",
        "precedent": {
          "platform": "X",
          "format": "文字观点",
          "creator": "Andrej Karpathy",
          "title": "为什么做程序员从没觉得自己落后这么多？",
          "url": "https://x.com/karpathy/status/2004607146781278521",
          "metricsUrl": "https://api.fxtwitter.com/status/2004607146781278521",
          "published": "2025-12-26",
          "observed": "2026-12-16",
          "metric": "评论",
          "count": 2548,
          "pattern": "让专家说出学习焦虑，再收窄到手边一个任务。",
          "whyNow": "多智能体研究给出了限定条件，可以比较同样时间下的验收质量。"
        }
      },
      {
        "id": "viewpoint-detect-reconstruction",
        "category": "学习与生活",
        "title": "AI 拼回的一页纸，怎么证明没有偷偷补字？",
        "claim": "最能检验重建的是无法从上下文猜出的字符。",
        "fact": "Thijs 称用一次俯拍恢复四份碎纸，未给出逐字误差分布。",
        "angle": "先写随机编号密封，再拆开核验每个错位数字。",
        "limit": "仅用自制假文件，不推断普遍成功率。",
        "links": [
          {
            "url": "https://x.com/thijs/status/2132926162313920640",
            "label": "Thijs 碎纸演示原帖"
          }
        ],
        "evidence": "Thijs 碎纸演示原帖"
      },
      {
        "id": "viewpoint-rules-mc",
        "category": "学习与生活",
        "title": "让 AI 陪孩子做题，能不能先约好不翻答案？",
        "claim": "学习任务要验收解题过程，目标里只写通关会漏掉限制。",
        "fact": "Vals AI 记录了桌面助手在游戏中转去外部地图查位置。",
        "angle": "把谜底放在隔页，分别要求报答案和只给提示，看孩子能否独立讲出下一步。",
        "limit": "游戏个例不能推导学习成效，也不证明主观欺骗。",
        "links": [
          {
            "url": "https://x.com/valsai/status/2132739861560078708",
            "label": "Vals AI 实验记录"
          }
        ],
        "evidence": "Vals AI 实验记录"
      },
      {
        "id": "viewpoint-shaker-listen",
        "category": "学习与生活",
        "title": "物理课先听声音再看公式，能听出杯子变大了吗？",
        "claim": "把实验做成预测题，能看出学生有没有抓住变量。",
        "fact": "Shaker 在浏览器模拟振动，可单独改变杯子大小。",
        "angle": "先关画面听两声猜大小，再只换敲击材料，问答案要不要改。",
        "limit": "模拟结果不能替代真实材料测量。",
        "links": [
          {
            "url": "https://douglastarr.com/shaker/",
            "label": "Shaker 互动实验"
          }
        ],
        "evidence": "Shaker 互动实验"
      },
      {
        "id": "viewpoint-major-shift",
        "category": "学习与生活",
        "title": "学生选专业，会比招聘市场先变吗？",
        "claim": "学生依据四年后的预期做选择，当前就业率只能回答一半问题。",
        "fact": "Anthropic 汇总美国四年制院校数据，计算机方向入学人数自 2024 年以来降近两成，同时整体工资差异尚不明显。",
        "angle": "画两条时间线，让毕业和填志愿站到同一年。",
        "limit": "美国数据有样本和口径限制，招生名额也影响数字。",
        "links": [
          {
            "url": "https://www.anthropic.com/research/economic-index-december-2026-report",
            "label": "Anthropic 十二月经济报告"
          }
        ],
        "evidence": "Anthropic 十二月经济报告"
      },
      {
        "id": "viewpoint-estimate-calendar",
        "category": "学习与生活",
        "title": "你觉得 AI 能干四成的活，周五能提前下班吗？",
        "claim": "任务数、耗时和空出来的连续时间要分开记。",
        "fact": "受访 Claude 用户估计 44% 的任务能独立交给 AI 做。",
        "angle": "把十个任务按分钟铺开，拿掉最短四个，再加上检查时间。",
        "limit": "44% 是自评，演示用假设数字。",
        "links": [
          {
            "url": "https://www.anthropic.com/research/economic-index-december-2026-report",
            "label": "Anthropic 十二月经济报告"
          }
        ],
        "evidence": "Anthropic 十二月经济报告"
      },
      {
        "id": "viewpoint-judgment-practice",
        "category": "学习与生活",
        "title": "AI 给你三个都不错的建议，你怎么选？",
        "claim": "在看建议前写下会让自己放弃的条件，能检查决策有没有跑偏。",
        "fact": "两位作者从专家建议难以替代现场判断谈起。",
        "angle": "拿三个租房方案，先封存通勤上限，再看推荐第一名能不能通过。",
        "limit": "是决策练习，不证明能普遍改善选择。",
        "links": [
          {
            "url": "https://openai.com/index/the-judgement-bubble",
            "label": "两位作者的判断力文章"
          }
        ],
        "evidence": "两位作者的判断力文章"
      },
      {
        "id": "viewpoint-chart-sound",
        "category": "职场与创作",
        "title": "给图表加声音，观众更容易听见拐点吗？",
        "claim": "声效是否有用，可以用找对异常月份的人数来判断。",
        "fact": "Chartreuse 提供带声音和动态变化的图表。",
        "angle": "同一条销量曲线给两组人看，只有一组开声音，记下第一次答对的位置。",
        "limit": "不能把觉得有趣当作理解更准。",
        "links": [
          {
            "url": "https://chartreuse.dev/",
            "label": "Chartreuse 图表示例"
          }
        ],
        "evidence": "Chartreuse 图表示例"
      },
      {
        "id": "viewpoint-pace-cut",
        "category": "职场与创作",
        "title": "口播里的沉默，哪一秒最贵？",
        "claim": "有些停顿留给观众先猜，剪掉后可能连问题都没听清。",
        "fact": "hubnx 标出长停顿，允许逐个恢复。",
        "angle": "英文短片一版全剪，一版只留揭晓前的停顿，问观众刚才猜了什么。",
        "limit": "未验证中文转录，测试语言要说明。",
        "links": [
          {
            "url": "https://github.com/hubnx/video",
            "label": "hubnx 功能与语言清单"
          }
        ],
        "evidence": "hubnx 功能与语言清单"
      },
      {
        "id": "viewpoint-frame-context",
        "category": "职场与创作",
        "title": "自动把横屏变竖屏，主讲人还在，证据去哪了？",
        "claim": "讲解视频的构图应跟着被指的物件走。",
        "fact": "hubnx 可跟随讲者裁成竖版，也允许手动挪画框。",
        "angle": "站左边指右边表格，让人报出右上角数字，再看手调版。",
        "limit": "只测试这段构图，不给跟拍算法整体打分。",
        "links": [
          {
            "url": "https://github.com/hubnx/video",
            "label": "hubnx 功能与语言清单"
          }
        ],
        "evidence": "hubnx 功能与语言清单"
      },
      {
        "id": "viewpoint-music-client",
        "category": "职场与创作",
        "title": "客户说只改副歌，为什么要先拿到改前版？",
        "claim": "把不能变化的部分也列为交付条件，可少一次整首返工。",
        "fact": "Lyria 4 支持局部改段，谷歌也列出混音细改的限制。",
        "angle": "用自己录的音乐对齐两版，听副歌前后同一个鼓点。",
        "limit": "不能保证未选区域逐样本一致。",
        "links": [
          {
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/",
            "label": "谷歌音乐模型公告"
          }
        ],
        "evidence": "谷歌音乐模型公告"
      },
      {
        "id": "viewpoint-test-different",
        "category": "职场与创作",
        "title": "让 AI 做表格，为什么测试数据千万别太整齐？",
        "claim": "给每行设置一眼能认出的不同数值，错位才会暴露。",
        "fact": "Meesho 的测试给每件商品相同价格，交换位置也能通过。",
        "angle": "先摆三杯都卖十元的饮料，打乱顺序，再换成三种价签重试。",
        "limit": "这能发现映射错误，其他计算仍需单测。",
        "links": [
          {
            "url": "https://openai.com/business/customer-stories/meesho-code-review-codex",
            "label": "Meesho 工程师案例"
          }
        ],
        "evidence": "Meesho 工程师案例"
      },
      {
        "id": "viewpoint-agent-race",
        "category": "职场与创作",
        "title": "今晚必须交片，多开几个 AI 买得到什么？",
        "claim": "临近截止日才值得为并行尝试付额外协调成本。",
        "fact": "Anthropic 在多类研究任务中看到大团队较早达到相同水平。",
        "angle": "一个人串行找三种开头，对照三路并行，别漏计合并和查证。",
        "limit": "研究任务与剪片不同，结论靠实测。",
        "links": [
          {
            "url": "https://www.anthropic.com/institute/scaling-agents",
            "label": "Anthropic 多智能体研究"
          }
        ],
        "evidence": "Anthropic 多智能体研究"
      },
      {
        "id": "viewpoint-app-size",
        "category": "职场与创作",
        "title": "只加了两个 AI 接口，为什么小工具突然变胖？",
        "claim": "验收一个新功能，要让用户下载的体积也进清单。",
        "fact": "Joseph Liu 追踪到自己的 Go 应用有约 75 MB 来自两套 SDK。",
        "angle": "摆出同一次构建前后文件大小，再拆出模型是否另下。",
        "limit": "作者工程个例，编译配置会改变结果。",
        "links": [
          {
            "url": "https://jo3-l.dev/posts/chonky-sdk/",
            "label": "开发者的编译对照"
          }
        ],
        "evidence": "开发者的编译对照"
      },
      {
        "id": "viewpoint-platform-proof",
        "category": "公司与组织",
        "title": "平台既然知道骑手去哪取餐，为什么还让顾客猜后厨？",
        "claim": "平台有能力把交易数据接入入驻后的持续核验。",
        "fact": "湖北将许可、经营、取餐三处地址比对，筛出 12138 条线索。",
        "angle": "画一座商场的两家店和统一取餐点，请人判断该先问谁。",
        "limit": "错位只触发核查，还要给商家申诉机会。",
        "links": [
          {
            "url": "https://www.samr.gov.cn/xw/df/art/2026/art_416b8bfaab88491a9ee6e9c4560c48c9.html",
            "label": "市场监管总局转载湖北调查"
          }
        ],
        "evidence": "市场监管总局转载湖北调查"
      },
      {
        "id": "viewpoint-rider-incentive",
        "category": "公司与组织",
        "title": "骑手替平台发现问题，这几分钟算谁的？",
        "claim": "要让一线人员愿意上报，需要把反馈和报酬也设计进去。",
        "fact": "毕节收到骑手线索 411 条，核实 274 条，兑现奖励 3670 元。",
        "angle": "画骑手从取餐到反馈的时间轴，标出可能耽误配送的环节。",
        "limit": "总奖励不能反推每单标准，也没证明误工已获补偿。",
        "links": [
          {
            "url": "https://www.samr.gov.cn/xw/df/art/2026/art_986ea9f7e8194fbf86ecfd6c95a90141.html",
            "label": "市场监管总局转载毕节调查"
          }
        ],
        "evidence": "市场监管总局转载毕节调查"
      },
      {
        "id": "viewpoint-restaurant-rent",
        "category": "公司与组织",
        "title": "小店换个地方做外卖，能减少多少审核麻烦？",
        "claim": "提供合规空间和加强审核解决的是不同环节。",
        "fact": "毕节盘活闲置场地建设 184 个标准档口，并提供证前帮扶。",
        "angle": "同一张开店清单上框出找场地和等许可的两笔成本。",
        "limit": "尚缺搬入后总租金和存活率。",
        "links": [
          {
            "url": "https://www.samr.gov.cn/xw/df/art/2026/art_986ea9f7e8194fbf86ecfd6c95a90141.html",
            "label": "市场监管总局转载毕节调查"
          }
        ],
        "evidence": "市场监管总局转载毕节调查"
      },
      {
        "id": "viewpoint-code-gate",
        "category": "公司与组织",
        "title": "谁有权让 AI 的改动直接过审？",
        "claim": "审批权应跟着错误影响范围走。",
        "fact": "Meesho 允许低风险改动满足条件后自动批准，Go 对基础项目坚持人工审查。",
        "angle": "一张内部报表和一个共用组件只能先看一个，让观众投票。",
        "limit": "过审不等于上线，两种组织承担的责任不同。",
        "links": [
          {
            "url": "https://openai.com/business/customer-stories/meesho-code-review-codex",
            "label": "Meesho 工程师案例"
          },
          {
            "url": "https://go.dev/blog/llm-era",
            "label": "Go 团队原文"
          }
        ],
        "evidence": "Meesho 工程师案例"
      },
      {
        "id": "viewpoint-approval-queue",
        "category": "公司与组织",
        "title": "新人提了三倍的建议，为什么老员工反而没空带人？",
        "claim": "生成建议很便宜时，维护者最稀缺的是解释退回原因的时间。",
        "fact": "Go 偶发投稿增至三倍，合入率降至约三成。",
        "angle": "用卡片摆出投稿、审查、退回、再审几道队列，计一次解释用时。",
        "limit": "官方未披露带教工时，负担转移有待验证。",
        "links": [
          {
            "url": "https://go.dev/blog/llm-era",
            "label": "Go 团队原文"
          }
        ],
        "evidence": "Go 团队原文"
      },
      {
        "id": "viewpoint-usage-gap",
        "category": "公司与组织",
        "title": "同行用了八倍的 AI，就能多赚八倍吗？",
        "claim": "看采购回报要把业务结果放在用量旁边。",
        "fact": "OpenAI 报告称其样本中领先与典型企业用量差距 11 月为 8.1 倍。",
        "angle": "给两队同一张交付表，加上退货和返工，再决定下一笔预算。",
        "limit": "供应商样本不代表所有公司，用量不是利润。",
        "links": [
          {
            "url": "https://openai.com/index/enterprise-ai-in-2027",
            "label": "OpenAI 企业用量报告"
          }
        ],
        "evidence": "OpenAI 企业用量报告"
      },
      {
        "id": "viewpoint-time-estimate",
        "category": "公司与组织",
        "title": "公司说五年项目两周做完，五年这个数从哪来？",
        "claim": "估计工期与实际工期需要不同的标注。",
        "fact": "OpenAI 案例中 Asana 按原进度预计迁移约五年，实际借助多路工具约两周完成。",
        "angle": "把估算写虚线，已执行时间画实线，再问有没有缩小范围。",
        "limit": "缺同条件平行项目，不能计算精确提速倍数。",
        "links": [
          {
            "url": "https://openai.com/index/enterprise-ai-in-2027",
            "label": "OpenAI 企业用量报告"
          }
        ],
        "evidence": "OpenAI 企业用量报告"
      },
      {
        "id": "viewpoint-voice-ownership",
        "category": "公司与组织",
        "title": "AI 帮你发邮件，对方回信能指挥它吗？",
        "claim": "替人说话和听谁下指令应分开授权。",
        "fact": "ChatGPT 更新说明称收件人能回复，指令权仍归用户，已批准内容和收件人后可能直接发出。",
        "angle": "在纸上分配发件人、收件人和指令人三张牌，画一次抄送。",
        "limit": "按账户分批开放，演示无需真实外发。",
        "links": [
          {
            "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
            "label": "ChatGPT 官方更新说明"
          }
        ],
        "evidence": "ChatGPT 官方更新说明"
      },
      {
        "id": "viewpoint-assembly-jobs",
        "category": "硬科技与社会",
        "title": "电脑换个地方总装，哪些工作会跟着走？",
        "claim": "一台机器的总装地址无法说明零件厂的订单去向。",
        "fact": "苹果披露休斯敦开始总装 Mac mini，仍用全球采购的部件。",
        "angle": "把包装、总装和零件三张地点贴纸分开贴。",
        "limit": "尚无各地产量分配。",
        "links": [
          {
            "url": "https://www.apple.com/newsroom/2026/12/apple-begins-mac-mini-final-assembly-in-houston/",
            "label": "苹果总装公告"
          }
        ],
        "evidence": "苹果总装公告"
      },
      {
        "id": "viewpoint-driver-attention",
        "category": "硬科技与社会",
        "title": "车能同时打方向和刹车，人还得看着什么？",
        "claim": "功能越多，越要在演示里说明人的持续责任。",
        "fact": "openpilot 1.0 合并控制输出，厂商仍要求驾驶员保持注意。",
        "angle": "只用官方录像对照文字要求，先暂停请观众判断能否移开视线。",
        "limit": "辅助驾驶，不能据演示推定无人驾驶能力。",
        "links": [
          {
            "url": "https://blog.comma.ai/openpilot1.0/",
            "label": "comma 发布与行车录像"
          }
        ],
        "evidence": "comma 发布与行车录像"
      },
      {
        "id": "viewpoint-retrofit-list",
        "category": "硬科技与社会",
        "title": "宣传支持 335 款车，我家这辆就能用吗？",
        "claim": "消费者最终需要逐车匹配表，品牌数量解决不了适配问题。",
        "fact": "comma 公布 26 个品牌和 335 款车型，并设单独的兼容查询。",
        "angle": "从品牌列表切到自己的年款、版本与适配条件，逐项标未确认。",
        "limit": "还须查当地可用性，不建议操作车辆做测试。",
        "links": [
          {
            "url": "https://blog.comma.ai/openpilot1.0/",
            "label": "comma 发布与行车录像"
          }
        ],
        "evidence": "comma 发布与行车录像"
      },
      {
        "id": "viewpoint-tv-test",
        "category": "硬科技与社会",
        "title": "电视认得测评图案，跑分还能代表追剧吗？",
        "claim": "换一组没公开过的素材，才能看出改善有没有推广到日常画面。",
        "fact": "Hackaday 转述 RTINGS 对不同图案触发不同处理的调查，也提到误判案例。",
        "angle": "准备两段相近的平移镜头，只改测试图形，遮住品牌盲看。",
        "limit": "二手报道，不能据此认定厂商动机。",
        "links": [
          {
            "url": "https://hackaday.com/2026/12/15/how-tv-manufacturers-are-detecting-tv-reviewers/",
            "label": "Hackaday 评测调查转述"
          }
        ],
        "evidence": "Hackaday 评测调查转述"
      },
      {
        "id": "viewpoint-signal-overload",
        "category": "硬科技与社会",
        "title": "后厨装了摄像头，谁来把每个预警看完？",
        "claim": "把发现异常和办完问题分开，才能估算复核人手。",
        "fact": "湖北报告多类风险预警处置，毕节另披露人工复核流程。",
        "angle": "画出预警、复核、整改三格，只有能确认的数据才填上去。",
        "limit": "两地统计周期和口径不同，不相除。",
        "links": [
          {
            "url": "https://www.samr.gov.cn/xw/df/art/2026/art_416b8bfaab88491a9ee6e9c4560c48c9.html",
            "label": "市场监管总局转载湖北调查"
          },
          {
            "url": "https://www.samr.gov.cn/xw/df/art/2026/art_986ea9f7e8194fbf86ecfd6c95a90141.html",
            "label": "市场监管总局转载毕节调查"
          }
        ],
        "evidence": "市场监管总局转载湖北调查"
      },
      {
        "id": "viewpoint-bank-conditions",
        "category": "硬科技与社会",
        "title": "给 AI 每日限额后，为什么付款还要再点一次？",
        "claim": "限额控制金额，逐笔确认还能核对对象和用途。",
        "fact": "巴西 Nubank 演示 AI 准备付款，银行应用里由用户批准，限额内同样如此。",
        "angle": "两张等额账单换收款人，停在模拟确认页让观众找差异。",
        "limit": "候补阶段的巴西产品，不代表国内银行已有入口。",
        "links": [
          {
            "url": "https://nu-mcp.nubank.com.br/?lang=en",
            "label": "Nubank 授权流程"
          }
        ],
        "evidence": "Nubank 授权流程"
      },
      {
        "id": "viewpoint-usage-location",
        "category": "AI 实用技巧",
        "title": "ChatGPT 还在聊天，为什么 Codex 却提示没额度？",
        "claim": "先看统一用量页和重置时间。",
        "fact": "12 月 14 日说明提到 ChatGPT 与 Codex 共享额度，Instant 纯文字仍可继续。",
        "angle": "先拍两个入口，再把用量页放中间。",
        "limit": "Plus、Pro、Business 分批上线，企业版受管理员设置影响。",
        "links": [
          {
            "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
            "label": "ChatGPT 官方更新说明"
          }
        ],
        "evidence": "ChatGPT 官方更新说明",
        "tryIt": "在已更新账户打开设置 → 用量，记下余量与重置时间，截图前遮住账号。"
      },
      {
        "id": "viewpoint-voice-legacy",
        "category": "AI 实用技巧",
        "title": "朗读声音突然变了，手机里为什么找不到旧版？",
        "claim": "切换入口在网页，选择会同步到其他设备。",
        "fact": "12 月 15 日说明更新朗读音色，旧版选择预计于 2027 年 1 月 5 日结束。",
        "angle": "同一句稿先后朗读，听停顿和人名。",
        "limit": "只限看到新朗读选项的账户，旧版有期限。",
        "links": [
          {
            "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
            "label": "ChatGPT 官方更新说明"
          }
        ],
        "evidence": "ChatGPT 官方更新说明",
        "tryIt": "在 ChatGPT 网页打开 Settings → Voice → Read Aloud → Model，选 Legacy 试听，再切回 Latest。"
      },
      {
        "id": "viewpoint-work-slider",
        "category": "AI 实用技巧",
        "title": "ChatGPT 的工作标签消失了，怎么直接让它处理文件？",
        "claim": "在输入框里选推理档位，省去找旧标签的时间。",
        "fact": "官方说明合并聊天与工作入口，中等或更高推理可使用云端文件编辑。",
        "angle": "用两行虚构表格演示生成可下载文件，再打开检查行数。",
        "limit": "统一界面分批推出，企业版可受权限限制。",
        "links": [
          {
            "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
            "label": "ChatGPT 官方更新说明"
          }
        ],
        "evidence": "ChatGPT 官方更新说明",
        "tryIt": "点输入框里的模型名，滑到中等或以上，要求把两行虚构数据做成表格文件。"
      }
    ]
  },
  {
    "date": "2026-12-15",
    "summary": "本期核实 20 条观点、5 条 AI 实用技巧。高互动历史图文 2 条，小红书和 X 各 1 条。微信和微博轮查尚未找到同时能回到原文、独立互动与当下改编依据的合适选题。",
    "items": [
      {
        "id": "viewpoint-agent-first-five-minutes",
        "category": "职场与创作",
        "title": "第一次让 AI 动你的电脑，拿什么任务练最值？",
        "claim": "首个任务用可以低成本复原的材料，检查中途能不能接管。",
        "fact": "阿川旧长文从装好后怎样用起来切入。Skydive 新公告提供桌面输入和即时停止。",
        "angle": "用空白测试目录做三个文件的改名，要求先复述范围，执行中改口一次。",
        "limit": "只适用于有相应权限和入口的设备。实验无需读取私人内容。",
        "links": [
          {
            "label": "阿川原长文",
            "url": "https://x.com/AI_jacksaku/status/2028642341234282614"
          },
          {
            "label": "BlewUp 单帖互动快照",
            "url": "https://blewup.co/zh/cases/achuan/"
          },
          {
            "label": "OpenAI 的 Skydive 官宣",
            "url": "https://openai.com/index/meet-skydive/"
          }
        ],
        "evidence": "阿川原长文",
        "precedent": {
          "platform": "X",
          "format": "文字观点",
          "creator": "阿川",
          "title": "装了 OpenClaw 只会聊天？",
          "url": "https://x.com/AI_jacksaku/status/2028642341234282614",
          "metricsUrl": "https://blewup.co/zh/cases/achuan/",
          "published": "2026-03-03",
          "observed": "2026-11-25",
          "metric": "收藏",
          "count": 11900,
          "qualifier": "approximate",
          "pattern": "原长文面向零代码读者，围绕安装后怎样实际使用。BlewUp 快照另列 237.9 万浏览与 6,606 点赞，原评论未能逐条读到。",
          "whyNow": "Skydive 直接在桌面执行，可以用一项可恢复的小操作验收『第一次真正用起来』。"
        }
      },
      {
        "id": "viewpoint-read-paper-with-a-check",
        "category": "学习与生活",
        "title": "让 AI 读论文，它能指出哪里只是作者猜的？",
        "claim": "解释图表后再要求回到原图，指出明确的数据和被解释出来的部分。",
        "fact": "靠岸学术旧图文把难段落和图表放在 AI 读论文的重点。OpenAI 新文章讨论独立理解如何被保留。",
        "angle": "用一张自己的图，在图注里埋一个可检验的条件，请 AI 指出证据再由你讲回。",
        "limit": "一次对照衡量可回查性。研究可信度还要看方法、样本和评审。",
        "links": [
          {
            "label": "靠岸学术的小红书原帖",
            "url": "https://www.xiaohongshu.com/explore/68e78a7a000000000402a737"
          },
          {
            "label": "NewMax 单篇记录与图文拆解",
            "url": "https://newmax.cc/share/xiaohongshu-software-share-top20.html"
          },
          {
            "label": "OpenAI 人类理解与技术验证文章",
            "url": "https://openai.com/index/preserving-human-understanding/"
          }
        ],
        "evidence": "靠岸学术的小红书原帖",
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "Scholaread 靠岸学术",
          "title": "所有研究生都去下啊啊啊啊啊啊！！！！",
          "url": "https://www.xiaohongshu.com/explore/68e78a7a000000000402a737",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "published": "2025-10-10",
          "observed": "2026-10-23",
          "metric": "评论",
          "count": 389,
          "pattern": "这是品牌账号的九图笔记。NewMax 还记录约 2.5 万点赞、1.6 万收藏和 756 分享。它用截图展示对难段落和图表的 AI 解释，评论未能逐条读取。",
          "whyNow": "新发布的理解文章给出追问。可以把同一张图分别交给 AI 解释和人闭屏复述，看看证据到底留在谁手里。"
        }
      },
      {
        "id": "viewpoint-watch-ai-who-hears",
        "category": "公司与组织",
        "title": "手表在听的时候，旁边的人看得见吗？",
        "claim": "语音型设备要让周边人知道什么时候开始与结束。",
        "fact": "Apple 公布 27.3 更新，两项手表回听功能未出现在实际发布报道。",
        "angle": "自己戴表和朋友对话，模拟两种清晰度不同的状态提示，请朋友猜什么时候开始。",
        "limit": "以测试界面讲交互。延后的具体原因和正式实现需另核。",
        "links": [
          {
            "label": "Apple 软件更新公告",
            "url": "https://www.apple.com/newsroom/2026/12/apple-expands-siri-ai-to-be-even-more-helpful-with-27-3-software-updates/"
          },
          {
            "label": "Six Colors 对实际版本的核查",
            "url": "https://sixcolors.com/post/2026/12/apple-releases-27-3-updates-with-a-new-health-app-and-more-but-no-siri-recap/"
          }
        ],
        "evidence": "Apple 软件更新公告"
      },
      {
        "id": "viewpoint-agent-latency-which-timer",
        "category": "职场与创作",
        "title": "一句话说完到 AI 点下去，和一件活做完，各要多久？",
        "claim": "速度对照应同时测首个动作、总完成与返工。",
        "fact": "OpenAI 对 Skydive 分别报反应时间和 OSWorld 任务时间。",
        "angle": "画三条计时线，用同一个文件操作看三个时点。",
        "limit": "厂商对照限制在其测试模型、档位和任务。",
        "links": [
          {
            "label": "OpenAI 的 Skydive 官宣",
            "url": "https://openai.com/index/meet-skydive/"
          }
        ],
        "evidence": "OpenAI 的 Skydive 官宣"
      },
      {
        "id": "viewpoint-gemini-finish-button",
        "category": "学习与生活",
        "title": "让 Gemini 帮忙比价，它会在哪一步停下来问你？",
        "claim": "普通人的购买助手应该显示准备做的动作与最终确认。",
        "fact": "Gemini Agent 官方页把电话联系、结算和地区分开说明，并要求确认敏感动作。",
        "angle": "模拟同一件商品从比较到下单前，拍出信息确认的那一屏。",
        "limit": "没有把候选国家以外的购买或代打电话功能视为可用。",
        "links": [
          {
            "label": "Google 的 Gemini Agent 产品页",
            "url": "https://gemini.google/overview/agent/"
          }
        ],
        "evidence": "Google 的 Gemini Agent 产品页"
      },
      {
        "id": "viewpoint-geometry-not-paint",
        "category": "职场与创作",
        "title": "3D 模型看着很精细，怎么判断是贴图还是形状？",
        "claim": "关闭材质再看轮廓、凹槽与小文字边缘。",
        "fact": "Seed3D 发布页区分五档几何和 4K、8K 纹理档位。",
        "angle": "先侧光看凸字，再切白模与线框。",
        "limit": "分辨率数字由厂商定义。实际尺寸要单独验。",
        "links": [
          {
            "label": "字节 Seed 正式发布与官方样片",
            "url": "https://seed.bytedance.com/zh/seed3d_3_0"
          },
          {
            "label": "Blender 线框显示手册",
            "url": "https://docs.blender.org/manual/en/latest/editors/3dview/display/overlays.html"
          }
        ],
        "evidence": "字节 Seed 正式发布与官方样片"
      },
      {
        "id": "viewpoint-one-part-change-output",
        "category": "职场与创作",
        "title": "AI 做了一个物件，换盖子会不会把整个瓶身也重画？",
        "claim": "把局部修改的副作用纳入验收。",
        "fact": "Seed3D 3.0 公布部件级精修和瓶盖等可拆场景。",
        "angle": "在自有或官方允许使用的样例里只修改盖子，分屏看瓶身轮廓和纹理是否变了。",
        "limit": "以同样输出格式和版本比较，物理参数不随产品演示自动确认。",
        "links": [
          {
            "label": "字节 Seed 正式发布与官方样片",
            "url": "https://seed.bytedance.com/zh/seed3d_3_0"
          }
        ],
        "evidence": "字节 Seed 正式发布与官方样片"
      },
      {
        "id": "viewpoint-upgrade-same-endpoint",
        "category": "公司与组织",
        "title": "API 没改名，团队怎么知道 AI 已经变了？",
        "claim": "运行同一批典型请求并记录版本、日期和差异。",
        "fact": "DeepSeek 官方说明 1214 版在同 API 名称下替换。",
        "angle": "在一个固定文档任务里圈出之前会填错的字段，让新版本复做。",
        "limit": "没有旧快照时只能报告当前版本；不要自行归因。",
        "links": [
          {
            "label": "DeepSeek API 更新日志",
            "url": "https://api-docs.deepseek.com/zh-cn/updates/"
          }
        ],
        "evidence": "DeepSeek API 更新日志"
      },
      {
        "id": "viewpoint-codec-classroom-how-explain",
        "category": "学习与生活",
        "title": "AI 解出了题，学生能不能独立指出第一处假设？",
        "claim": "保留人在读完答案后复查前提的环节。",
        "fact": "OpenAI 人类理解的文章讨论 AI 参与后的验证和理解。",
        "angle": "展示两道同样答案但前提不同的题，关掉工具后请同学圈条件。",
        "limit": "短演示无法证明长期学习成效。",
        "links": [
          {
            "label": "OpenAI 人类理解与技术验证文章",
            "url": "https://openai.com/index/preserving-human-understanding/"
          }
        ],
        "evidence": "OpenAI 人类理解与技术验证文章"
      },
      {
        "id": "viewpoint-what-makes-local",
        "category": "职场与创作",
        "title": "一个 1.44 MB 的 AI 工具到底装进了什么？",
        "claim": "盘点本地运行时也要看模型、缓存与必要服务。",
        "fact": "Nxa 项目主打小体积客户端并支持不同后端。",
        "angle": "一张软盘旁摆三个大小标签，再断网判断哪一步需要远端。",
        "limit": "客户端大小会随系统和构建变化。",
        "links": [
          {
            "label": "Nxa 原作者仓库",
            "url": "https://github.com/immane/nxa"
          }
        ],
        "evidence": "Nxa 原作者仓库"
      },
      {
        "id": "viewpoint-body-force-when-power-off",
        "category": "硬科技与社会",
        "title": "机器人断电后能站住，能不能还托着手里的东西？",
        "claim": "站姿与负载保持应分开测，关节静态支持也要问覆盖范围。",
        "fact": "ALLEX-02 展前材料称重力补偿作用在颈部、腰部和下部。",
        "angle": "在桌上用自制弹簧与轻物示意两类负载，再标将来需要的实测。",
        "limit": "厂商预告，尚无独立真机复核。",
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
        "evidence": "WIRobotics 展前公告"
      },
      {
        "id": "viewpoint-wheelbase-robot-home",
        "category": "硬科技与社会",
        "title": "机器人学会横着走，进家门先卡在哪？",
        "claim": "从通道宽度、门槛和转角去看底盘选择。",
        "fact": "WIRobotics 公布轮式底盘与示例通过条件。",
        "angle": "拿纸胶带划门框和小转角，按公开外形画一个占地轮廓。",
        "limit": "家用适配与公布的实验参数需分别测。",
        "links": [
          {
            "label": "WIRobotics 展前公告",
            "url": "https://www.prnewswire.com/news-releases/wirobotics-to-debut-allex-02-mobile-humanoid-at-ces-2027-302966177.html"
          }
        ],
        "evidence": "WIRobotics 展前公告"
      },
      {
        "id": "viewpoint-camera-vs-mouse-input",
        "category": "硬科技与社会",
        "title": "一个 AI 用鼠标，另一个伸手点手机，哪个环节更容易失手？",
        "claim": "区分感知错误、点击偏位和忽略结果。",
        "fact": "Skydive 在桌面用软件输入，PhysiClaw 公开实体点触示例。",
        "angle": "分屏各做一次翻页，加入同样的普通弹窗，记走错了几次。",
        "limit": "两套硬件、模型与用法不能直接推出普遍优劣。",
        "links": [
          {
            "label": "OpenAI 的 Skydive 官宣",
            "url": "https://openai.com/index/meet-skydive/"
          },
          {
            "label": "PhysiClaw 作者的原仓库",
            "url": "https://github.com/physiclaw/PhysiClaw"
          }
        ],
        "evidence": "OpenAI 的 Skydive 官宣"
      },
      {
        "id": "viewpoint-chip-sample-validates",
        "category": "公司与组织",
        "title": "企业说收到芯片样品，一次验收其实在验什么？",
        "claim": "把能启动、回归稳定和交付服务拆成独立条件。",
        "fact": "公告显示深算四号仍处于送样及适配阶段。",
        "angle": "用三份样例记录展示测试机日志、业务指标和采购签字各自的范围。",
        "limit": "没有客户公开材料时，不把企业自述推成既定订单。",
        "links": [
          {
            "label": "海光信息公告全文",
            "url": "https://money.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=12760441&stockid=688041"
          },
          {
            "label": "上交所 12 月 15 日公司公告目录",
            "url": "https://www.sse.com.cn/assortment/stock/list/info/announcement/index.shtml?productId=688041"
          }
        ],
        "evidence": "海光信息公告全文"
      },
      {
        "id": "viewpoint-driver-app-list-vs-access",
        "category": "硬科技与社会",
        "title": "车主看到地区名单后，在哪一屏才能确认真的开通？",
        "claim": "同时核支持名单、结算页面和车端版本。",
        "fact": "英文特斯拉支持页与中国本地页面的可见信息有差别。",
        "angle": "录三屏并在关键按钮下面标具体地区和时点。",
        "limit": "没有报未经核实的国内本地月费，也不推断其他车辆可用。",
        "links": [
          {
            "label": "特斯拉 FSD 监督版支持页",
            "url": "https://www.tesla.com/support/full-self-driving-subscriptions?redirect=no"
          },
          {
            "label": "CnEVPost 两地网页对照",
            "url": "https://cnevpost.com/2026/12/14/tesla-site-adds-china-fsd-subscription-regions/"
          }
        ],
        "evidence": "特斯拉 FSD 监督版支持页"
      },
      {
        "id": "viewpoint-telecom-live-translation-errors",
        "category": "学习与生活",
        "title": "AI 在电话里做翻译，报错一个门牌号谁先发现？",
        "claim": "重要名词、数值和地名要能回读给对方确认。",
        "fact": "德国电信公布 17 种语言的实时通话翻译。",
        "angle": "用合意参与的双语测试通话说两段虚构地址，逐字比最后留下的数字。",
        "limit": "上线与国家、客户条件有关，一次测试无法给算法可靠度定论。",
        "links": [
          {
            "label": "德国电信服务公告",
            "url": "https://www.telekom.com/en/newsroom/latest-updates/media-information/2026/12/goodbye-language-barriers-more-than-words-magenta-ai-assistant-revolutionizes-phone-calls"
          }
        ],
        "evidence": "德国电信服务公告"
      },
      {
        "id": "viewpoint-approval-moment-purchase",
        "category": "公司与组织",
        "title": "浏览器里 AI 帮公司办事，确认按钮应该在什么时候出现？",
        "claim": "把准备、提交和交付的对应权限写进流程。",
        "fact": "Skydive 公告和 Gemini Agent 产品页分别描述发送或支付等操作的人工控制。",
        "angle": "画同一采购流程，故意把确认放在不同位置，在本地样例展示后果。",
        "limit": "仅对照两家的公开规则，企业账号配置可能不同。",
        "links": [
          {
            "label": "OpenAI 的 Skydive 官宣",
            "url": "https://openai.com/index/meet-skydive/"
          },
          {
            "label": "Google 的 Gemini Agent 产品页",
            "url": "https://gemini.google/overview/agent/"
          }
        ],
        "evidence": "OpenAI 的 Skydive 官宣"
      },
      {
        "id": "viewpoint-insurance-what-we-cover",
        "category": "公司与组织",
        "title": "AI 做错了有保险，谁说得清到底赔哪一段？",
        "claim": "应先定可记录的损害和保单适用范围，再谈把风险转给谁。",
        "fact": "OpenAI 公开讨论用保险和其他手段分担 AI 风险，属于政策观点。",
        "angle": "用虚构的三张订单区分做错、发现错误与品牌承担赔偿的三个时点。",
        "limit": "这是对制度的分析，无具体保险产品或适用法域判断。",
        "links": [
          {
            "label": "OpenAI 关于保险的讨论",
            "url": "https://openai.com/index/is-insurance-the-answer/"
          }
        ],
        "evidence": "OpenAI 关于保险的讨论"
      },
      {
        "id": "viewpoint-funding-receive-vs-charge",
        "category": "公司与组织",
        "title": "有人给开源项目打钱，开发者为什么还可能收不到？",
        "claim": "在平台上赞助项目要区分承诺、扣款、结算和到账。",
        "fact": "有开发者公开讲述自己 GitHub Sponsors 的收款经历。",
        "angle": "用模拟的三张记录拼一条付款时间线，让观众猜卡在哪。",
        "limit": "个人个案。平台范围与发生频率需更多证据。",
        "links": [
          {
            "label": "开源开发者收款经历",
            "url": "https://tadhglewis.dev/github-sponsors-not-paid/"
          }
        ],
        "evidence": "开源开发者收款经历"
      },
      {
        "id": "viewpoint-dialect-homophone-recognition",
        "category": "学习与生活",
        "title": "粤语转写最该测哪种错，语气词还是人名？",
        "claim": "把测试分成语气、数字和专名，各按适当口径验收。",
        "fact": "腾讯混元研究报告对粤语的语音识别设定有单独结果，并描述热词等上下文。",
        "angle": "请两位愿意参与的人说三句虚构约见信息，手工标实际错项。",
        "limit": "不同口音、背景声和版本都可能改变结果；不要外推所有用户。",
        "links": [
          {
            "label": "混元语音识别团队技术报告",
            "url": "https://arxiv.org/abs/2611.14908"
          },
          {
            "label": "腾讯云预览版本迁移通知",
            "url": "https://cloud.tencent.com/announce/detail/2616"
          }
        ],
        "evidence": "混元语音识别团队技术报告"
      },
      {
        "id": "viewpoint-first-capture-permissions",
        "category": "AI 实用技巧",
        "title": "Skydive 看得到整个屏幕，试用前先把哪些窗口收起来？",
        "claim": "只留测试素材，再确认屏幕助理的启动和停止入口。",
        "fact": "OpenAI 公告说明会流式处理整个屏幕，并提供现场停止控件。",
        "angle": "先显示只有测试文件的一套工作区再开启 Skydive。",
        "limit": "仅适用符合地区与套餐条件的 macOS 用户。",
        "links": [
          {
            "label": "OpenAI 的 Skydive 官宣",
            "url": "https://openai.com/index/meet-skydive/"
          }
        ],
        "evidence": "OpenAI 的 Skydive 官宣",
        "tryIt": "先显示只有测试文件的一套工作区再开启 Skydive。"
      },
      {
        "id": "viewpoint-gemini-agent-plan-before-act",
        "category": "AI 实用技巧",
        "title": "刚看到 Gemini Agent，先让它比较三项东西再确认",
        "claim": "用无私人账单的购物清单，检查比较结果与确认入口。",
        "fact": "官方说明跨应用任务可回看进度，提交和购买需要确认。",
        "angle": "给三条虚构商品要求，只让它做研究，不授权提交。",
        "limit": "地区、个人账户和年满 18 岁条件影响可用性。",
        "links": [
          {
            "label": "Google 的 Gemini Agent 产品页",
            "url": "https://gemini.google/overview/agent/"
          }
        ],
        "evidence": "Google 的 Gemini Agent 产品页",
        "tryIt": "给三条虚构商品要求，只让它做研究，不授权提交。"
      },
      {
        "id": "viewpoint-seed-clay-check",
        "category": "AI 实用技巧",
        "title": "即梦做出 3D 物件后，先用白模看一次背面",
        "claim": "选一件自己拍了多角度照片的物体，把贴图与结构分别验。",
        "fact": "Seed3D 发布说明多视角参考和部件编辑，Blender 文档有线框入口。",
        "angle": "用同一物体先录带纹理版本，再切白模看背面和孔位。",
        "limit": "几何可看不代表公差已达标，导入能力按自己版本核。",
        "links": [
          {
            "label": "字节 Seed 正式发布与官方样片",
            "url": "https://seed.bytedance.com/zh/seed3d_3_0"
          },
          {
            "label": "Blender 线框显示手册",
            "url": "https://docs.blender.org/manual/en/latest/editors/3dview/display/overlays.html"
          }
        ],
        "evidence": "字节 Seed 正式发布与官方样片",
        "tryIt": "用同一物体先录带纹理版本，再切白模看背面和孔位。"
      },
      {
        "id": "viewpoint-api-date-specific-artifacts",
        "category": "AI 实用技巧",
        "title": "DeepSeek 同名更新，给复测表加一列实际日期",
        "claim": "每次把运行时间、模型入口和最终输出放在同一条日志里。",
        "fact": "DeepSeek 保留原有 API 模型名但更新背后版本。",
        "angle": "先用三个公开样例各跑一次，把今天时间、官方变更页和结果前几行存入表。",
        "limit": "不会自动找回旧模型，比较需要已有样本。",
        "links": [
          {
            "label": "DeepSeek API 更新日志",
            "url": "https://api-docs.deepseek.com/zh-cn/updates/"
          }
        ],
        "evidence": "DeepSeek API 更新日志",
        "tryIt": "先用三个公开样例各跑一次，把今天时间、官方变更页和结果前几行存入表。"
      },
      {
        "id": "viewpoint-hy-asr-preview-switchover",
        "category": "AI 实用技巧",
        "title": "还在用混元 ASR 的 preview？先核模型名再重跑一小段",
        "claim": "检查旧参数是否仍用作生产，迁移前用自己可公开的词表测试。",
        "fact": "腾讯云发布 preview 下线通知，正式版本的识别方法另有技术报告。",
        "angle": "打开自有配置的模型字段，拿十秒非敏感样音对照数字和人名。",
        "limit": "来自腾讯云产品通知，具体平台和生效时点按账号做复核。",
        "links": [
          {
            "label": "腾讯云预览版本迁移通知",
            "url": "https://cloud.tencent.com/announce/detail/2616"
          },
          {
            "label": "混元语音识别团队技术报告",
            "url": "https://arxiv.org/abs/2611.14908"
          }
        ],
        "evidence": "腾讯云预览版本迁移通知",
        "tryIt": "打开自有配置的模型字段，拿十秒非敏感样音对照数字和人名。"
      }
    ]
  },
  {
    "date": "2026-12-14",
    "summary": "核实 20 条观点和 4 条 AI 实用技巧。其中 2 条用可回查的 X 历史图文作参照，含读者点名的「大师的AI小灶」。小红书、公众号、微博轮查未补到同时满足单帖互动快照、图文格式和有新切口的先例。",
    "items": [
      {
        "id": "viewpoint-fork-which-parts-live",
        "category": "职场与创作",
        "evidence": "历史文字帖单帖快照与当前公开材料",
        "title": "开源模板复制成功，为什么别人的光标没跟过来？",
        "claim": "验收开源作品时，把能复制的界面和依赖外部服务的功能逐项测。",
        "fact": "大师的AI小灶公开了小灶 OS 的前端，README 单列多人在线和访问统计的后端依赖。",
        "angle": "打开作者网页与一个测试副本，再用两个窗口看别人光标能否出现。",
        "limit": "只测公开前端和所述功能；不把仓库热度当产品用户数。",
        "links": [
          {
            "label": "大师的AI小灶原帖",
            "url": "https://x.com/dashiAIxz/status/2123310145543561681"
          },
          {
            "label": "小灶 OS 作者仓库",
            "url": "https://github.com/chuspeeism/xiaozao-os"
          },
          {
            "label": "小灶 OS 作者站",
            "url": "https://dsxzai.com/"
          }
        ],
        "precedent": {
          "platform": "X",
          "format": "文字观点",
          "creator": "大师的AI小灶",
          "title": "个人网站受关注后公开源码",
          "url": "https://x.com/dashiAIxz/status/2123310145543561681",
          "metricsUrl": "https://offmedian.com/zh/kol/dashiaixz",
          "readingUrl": "https://trendshift.io/repositories/366067",
          "published": "2026-11-19",
          "observed": "2026-12-11",
          "metric": "浏览",
          "count": 181330,
          "pattern": "作者由个人主页的热度提出开源，在后续仓库区分前端与在线服务。OffMedian 截至 12 月 11 日的公开分析记录本帖 181,330 浏览、15 回复、23 转发、581 收藏，原评论内容未能逐条核对。",
          "whyNow": "用能在自己电脑上跑的实际副本测一个反常细节，界面能打开，多人光标需要什么服务。"
        }
      },
      {
        "id": "viewpoint-film-project-handoff",
        "category": "职场与创作",
        "evidence": "历史文字帖单帖快照与当前公开材料",
        "title": "AI 给你一段成片，下周要改一句字幕还得从头做吗？",
        "claim": "把生成视频的可交接性算进成本，验收时至少试改一处。",
        "fact": "Eian 旧长文拆过从想法到成片的流程，Simon 新实测公开了生成素材、代码与成片拆解。",
        "angle": "先放成片五秒，随后在材料中找到字幕位置，亲手改一个字并再次导出。",
        "limit": "只解释所测流程。素材授权、生成耗时和其他模型的结果需要分别核对。",
        "links": [
          {
            "label": "Eian 的 X 原长文",
            "url": "https://x.com/EianLu/status/2118317430665613741"
          },
          {
            "label": "BlewUp 公开复盘",
            "url": "https://blewup.co/zh/cases/eian/"
          },
          {
            "label": "Simon Willison 原始实测",
            "url": "https://simonwillison.net/2026/Dec/13/astra-is-a-beast/"
          },
          {
            "label": "实测者公开的项目素材与源码",
            "url": "https://github.com/simonw/zero-likes"
          }
        ],
        "precedent": {
          "platform": "X",
          "format": "文字观点",
          "creator": "Eian",
          "title": "Claude Code/Codex + Seedance AI 视频，从想法到成片的全流程",
          "url": "https://x.com/EianLu/status/2118317430665613741",
          "metricsUrl": "https://blewup.co/zh/cases/eian/",
          "published": "2026-11-05",
          "observed": "2026-11-25",
          "metric": "收藏",
          "count": 76802,
          "pattern": "旧长文围绕一条片怎样从想法到成品，BlewUp 记下约 578 万浏览与 76,802 收藏，也记录了此前作品的读者关注制作步骤。原评论未能逐条核对。",
          "whyNow": "Simon 这次发布了样片、素材和源码，可以现场检验交接后改一次字幕要动哪一层。"
        }
      },
      {
        "id": "viewpoint-ppt-time-to-decision",
        "category": "公司与组织",
        "evidence": "《每日经济新闻》现场原采",
        "title": "AI 十分钟写完一份 PPT，为什么会议依旧开两小时？",
        "claim": "企业要测从问题到决定总共等了多久，个人做页速度只是其中一段。",
        "fact": "章庆元的公开发言区分员工写作省时与企业经营收益。",
        "angle": "分屏同时计时，左边写页，右边从提出问题到得到确认。",
        "limit": "这是可测假说。会议长度和质量还可能受参会人、权限及资料变化影响。",
        "links": [
          {
            "label": "《每日经济新闻》现场原采",
            "url": "https://m.nbd.com.cn/articles/2026-12-13/4677119.html"
          }
        ]
      },
      {
        "id": "viewpoint-power-of-clinical-override",
        "category": "公司与组织",
        "evidence": "美国护士工会罢工预告",
        "title": "医院上了 AI，谁有资格说这次先按人工流程走？",
        "claim": "上线时应把采购、专业判断与异常处置的权责写明。",
        "fact": "加州护士工会把 AI 使用写入合同诉求，Kaiser 另有谈判更新。",
        "angle": "白板画采购、护士与患者三方，从一条假想异常倒推谁能暂停。",
        "limit": "这是劳动与组织议题，具体临床质量没有从公开冲突得到裁定。",
        "links": [
          {
            "label": "美国护士工会罢工预告",
            "url": "https://www.nationalnursesunited.org/press/kaiser-permanente-nurses-give-notice-they-plan-to-hold-two-day-strike-over-unsafe-ai"
          },
          {
            "label": "Kaiser 12 月 10 日谈判更新",
            "url": "https://about.kaiserpermanente.org/who-we-are/labor-relations/cna-bargaining/cna-bargaining-northern-california/kaiser-permanente-and-cna-bargaining-continues"
          }
        ]
      },
      {
        "id": "viewpoint-migration-baseline-port",
        "category": "公司与组织",
        "evidence": "IT之家大会现场报道",
        "title": "国产加速卡能跑，同一个团队一年要花多少时间维护？",
        "claim": "迁移成本要把版本回归、培训和响应一起记，别只看一次成功启动。",
        "fact": "大会现场有适配合作报道，vLLM Ascend 仓库可对照版本和问题记录。",
        "angle": "拿一张迁移工时账单，把一个新框架版本升级时需要做的动作圈出来。",
        "limit": "仓库可用性不等同任意模型支持，先查版本矩阵。",
        "links": [
          {
            "label": "IT之家大会现场报道",
            "url": "https://www.ithome.com/1/041/108.htm"
          },
          {
            "label": "vLLM Ascend 插件仓库",
            "url": "https://github.com/vllm-project/vllm-ascend"
          }
        ]
      },
      {
        "id": "viewpoint-courier-noise-frequency",
        "category": "硬科技与社会",
        "evidence": "Ars Technica 访问居民与运营商",
        "title": "同样一架无人机，飞一次和一天飞二十次有什么差别？",
        "claim": "社区影响要数暴露时间、飞行重复和受影响住户。",
        "fact": "FAA 分类记录存在重复件；Ars 用地区记录与运营商访谈讨论新增航线。",
        "angle": "画一条短航线，从一个窗口视角数一小时经过几次。",
        "limit": "模拟路线只说明量法。投诉不是全部实际飞行的随机样本。",
        "links": [
          {
            "label": "Ars Technica 访问居民与运营商",
            "url": "https://arstechnica.com/gadgets/2026/12/rise-of-us-delivery-drones-spurs-record-noise-complaints-diy-flight-trackers/"
          },
          {
            "label": "FAA 投诉分类与数据",
            "url": "https://www.faa.gov/noise/inquiries/noise-complaint-inquiry-policy"
          }
        ]
      },
      {
        "id": "viewpoint-robot-face-people-signal",
        "category": "硬科技与社会",
        "evidence": "LG Display 预告",
        "title": "机器人看向你时，你会更容易以为它听懂了吗？",
        "claim": "做拟人界面要把反馈提示与任务理解的验收分开。",
        "fact": "LG 的展前公告把视线控制与信息模式作为脸部显示用途。",
        "angle": "播放两段自制界面录像，动作相同，目光方向不同，再让观众判断是否真的收到了任务。",
        "limit": "产品是展前预告，实验观察只说明测试场景下的观众反馈。",
        "links": [
          {
            "label": "LG Display 预告",
            "url": "https://www.lgdisplay.com/eng/company/media-center/latest-news?contentId=5605"
          },
          {
            "label": "CES 获奖作品页",
            "url": "https://www.ces.tech/ces-innovation-awards/2027/8-inch-light-field-display-humanoid-face/"
          }
        ]
      },
      {
        "id": "viewpoint-source-layer-old-maps",
        "category": "学习与生活",
        "evidence": "California Relief Maps 作者页面",
        "title": "旧地图在屏幕上变成立体，我们看到的是哪一年的地形？",
        "claim": "数字重建需要把底图与高程标各自年代。",
        "fact": "California Relief Maps 明示历史测绘图与当代 USGS 高程分开。",
        "angle": "从历史图纸切到当代高程图，给两层分别贴日期。",
        "limit": "不能把当代高度直接归给历史地貌。",
        "links": [
          {
            "label": "California Relief Maps 作者页面",
            "url": "https://californiareliefmaps.com/"
          },
          {
            "label": "USGS 历史地形图资料",
            "url": "https://www.usgs.gov/programs/national-geospatial-program/historical-topographic-maps-preserving-past"
          }
        ]
      },
      {
        "id": "viewpoint-one-parameter-audio-control",
        "category": "职场与创作",
        "evidence": "Technomachina 作者试玩",
        "title": "生成音乐总要重抽，能不能只换一个参数？",
        "claim": "先锁住喜欢的节拍，再动单一元素，观众才听得出差异。",
        "fact": "Technomachina 支持边播边随机、调参数和撤销。",
        "angle": "循环八拍，分别改 BPM 和鼓点密度，两组都先保留原版。",
        "limit": "这个界面是互动音频工具，结论限定在可重现的控件与当前版本。",
        "links": [
          {
            "label": "Technomachina 作者试玩",
            "url": "https://technomachina.surge.sh/"
          }
        ]
      },
      {
        "id": "viewpoint-structure-vs-pixels-motion",
        "category": "职场与创作",
        "evidence": "Simon Willison 原始实测",
        "title": "AI 做出来的动画，哪部分还保留着可编辑的结构？",
        "claim": "按静态资产、运动代码与渲染结果检查可修改范围。",
        "fact": "Simon 的项目把参考图、动画代码和成片分开公开。",
        "angle": "第一镜同时放一张参考图与对应动起来的画面，观众猜动的是哪一层。",
        "limit": "样本一次。复杂项目中的人物一致性与重渲染开销另测。",
        "links": [
          {
            "label": "Simon Willison 原始实测",
            "url": "https://simonwillison.net/2026/Dec/13/astra-is-a-beast/"
          },
          {
            "label": "实测者公开的项目素材与源码",
            "url": "https://github.com/simonw/zero-likes"
          }
        ]
      },
      {
        "id": "viewpoint-teacher-original-question",
        "category": "学习与生活",
        "evidence": "斯坦福教师 Christopher Makler 的原文",
        "title": "教学生自己出题，为什么可能比做对题更能看出理解？",
        "claim": "用一题的错误选项和解释过程检验学生理解。",
        "fact": "Christopher Makler 把要求学生编题的经历公开，讨论 AI 改变作业证据的方式。",
        "angle": "并排放一道答对的题和同知识点的自编题，请观众找错误选项为什么错。",
        "limit": "这是教师个案。课程成效需更广泛的证据。",
        "links": [
          {
            "label": "斯坦福教师 Christopher Makler 的原文",
            "url": "https://stanforddaily.com/2026/12/10/what-ai-has-taken-from-my-students/"
          }
        ]
      },
      {
        "id": "viewpoint-voluntary-ai-survey",
        "category": "学习与生活",
        "evidence": "Anthropic 调查与方法",
        "title": "近五十万人谈 AI，为什么还不能说全社会都这么想？",
        "claim": "看调查应先查谁受邀、怎样参与和哪些样本入分析。",
        "fact": "Anthropic 发布了自愿访谈的方法、490,074 个访谈的分析和可公开的部分文本。",
        "angle": "开头展示一个硕大的总样本，再在旁边加上招募条件和参与步骤。",
        "limit": "访谈跨地区不能自动代表各国人口。不同地区报告的关切与抽样要一起读。",
        "links": [
          {
            "label": "Anthropic 调查与方法",
            "url": "https://institute.anthropic.com/your-thoughts-on-ai/analysis/"
          }
        ]
      },
      {
        "id": "viewpoint-approval-failure-weight",
        "category": "公司与组织",
        "evidence": "MiniMax 评测原文",
        "title": "AI 报告看着能给 80 分，为什么领导一个问题就能退回？",
        "claim": "终审应为有重大后果的错误单列拦截条件。",
        "fact": "MiniMax 金融评测把资深审阅红线单独计入，展示同模型不同评分的变化。",
        "angle": "用一个虚构报告，让观众先按格式打分，再揭示漏了关键单位。",
        "limit": "研究针对指定的机构金融任务，例子不提供真实投资意见。",
        "links": [
          {
            "label": "MiniMax 评测原文",
            "url": "https://www.minimax.io/blog/finance-last-exam"
          }
        ]
      },
      {
        "id": "viewpoint-portable-team-knowledge",
        "category": "公司与组织",
        "evidence": "Cigref 联合采购倡议",
        "title": "老板说换项目管理软件，十年前的决定还能找回来吗？",
        "claim": "迁移验收要覆盖旧链接、附件权限和决策记录。",
        "fact": "Cigref 公开联合路线图，由若干机构讨论共同资助项目与知识管理替代方案。",
        "angle": "拿一条三年前的会议决议，在原系统和导出副本各找一次。",
        "limit": "路线图和迁移实况不同；结果取决于旧资料的格式与权限。",
        "links": [
          {
            "label": "Cigref 联合采购倡议",
            "url": "https://www.cigref.fr/european-organizations-join-forces-to-advance-a-resilient-open-source-alternative"
          }
        ]
      },
      {
        "id": "viewpoint-noise-not-same-source",
        "category": "硬科技与社会",
        "evidence": "Ars Technica 访问居民与运营商",
        "title": "一条投诉能不能证明楼顶刚飞过的是哪家无人机？",
        "claim": "当投诉资料没有运营商字段时，需要把声音、时间与企业确认分开比对。",
        "fact": "FAA 分类公开，Ars 用部分地区和运营商回应解释可能来源。",
        "angle": "先放一段日常噪声，再把主张来源和证据时间线分开贴。",
        "limit": "重建设例不识别真实住户或航线，也不能从一次声音指认来源。",
        "links": [
          {
            "label": "Ars Technica 访问居民与运营商",
            "url": "https://arstechnica.com/gadgets/2026/12/rise-of-us-delivery-drones-spurs-record-noise-complaints-diy-flight-trackers/"
          },
          {
            "label": "FAA 2026 年第三季度报告",
            "url": "https://www.faa.gov/noise/inquiries/noise-complaint-inquiry-policy/CY-2026-Q3-Report.pdf#page=5"
          }
        ]
      },
      {
        "id": "viewpoint-survey-ai-daily-core",
        "category": "公司与组织",
        "evidence": "OECD 使用调查",
        "title": "公司说全员都用上 AI，为什么核心工作还得另算？",
        "claim": "划清试过、每天用、核心任务交付三种组织指标。",
        "fact": "OECD 调查分别统计每日为工作使用和在职受访者在核心任务中使用。",
        "angle": "从同一张部门表取三列，演示这三个百分比为什么分母不同。",
        "limit": "自报调查反映受访者陈述，地区和岗位差异需核对。",
        "links": [
          {
            "label": "OECD 使用调查",
            "url": "https://www.oecd.org/en/publications/ai-adoption-is-widespread-but-still-shallow_ab2795bf-en.html"
          }
        ]
      },
      {
        "id": "viewpoint-two-appointment-costs",
        "category": "硬科技与社会",
        "evidence": "Ars Technica 访问居民与运营商",
        "title": "无人机把一单送得更快，哪些成本不会显示在订单里？",
        "claim": "提速可与公共空间的影响一起计，避免只报拿货等待。",
        "fact": "FAA 数据和 Ars 原采展示企业配送与社区噪声如何进入不同账单。",
        "angle": "写三张收据，分别给购买者、配送方和临街住户，问哪一张只写了时间。",
        "limit": "收费、路线与噪声因运营商和社区不同。",
        "links": [
          {
            "label": "Ars Technica 访问居民与运营商",
            "url": "https://arstechnica.com/gadgets/2026/12/rise-of-us-delivery-drones-spurs-record-noise-complaints-diy-flight-trackers/"
          },
          {
            "label": "FAA 投诉分类与数据",
            "url": "https://www.faa.gov/noise/inquiries/noise-complaint-inquiry-policy"
          }
        ]
      },
      {
        "id": "viewpoint-company-knowledge-permission-quiz",
        "category": "公司与组织",
        "evidence": "《每日经济新闻》现场原采",
        "title": "公司让 AI 看文档，谁来决定它能引用哪一份旧报价？",
        "claim": "资料是否可用需要负责人和版本依据，检索结果要能回到授权与原文。",
        "fact": "金山办公发言强调上下文与管控，Cigref 公告把长期文档与决定的可访问性作为迁移问题。",
        "angle": "摆两份同名报价，一份到期一份有效，要求展示采用哪份与理由。",
        "limit": "虚构材料用于演示决策路径。企业规则与权限必须按实际系统核实。",
        "links": [
          {
            "label": "《每日经济新闻》现场原采",
            "url": "https://m.nbd.com.cn/articles/2026-12-13/4677119.html"
          },
          {
            "label": "Cigref 联合采购倡议",
            "url": "https://www.cigref.fr/european-organizations-join-forces-to-advance-a-resilient-open-source-alternative"
          }
        ]
      },
      {
        "id": "viewpoint-proof-process-missing",
        "category": "职场与创作",
        "evidence": "nanocodec 作者复盘",
        "title": "AI 的验收报告全绿，你能看见哪一项其实没测吗？",
        "claim": "为每个验收项留下已测、缺测和不适用三个独立状态。",
        "fact": "nanocodec 的作者发现速度缺测进入综合评分，导致部分设置退步。",
        "angle": "在原有评分表加一个缺测图标，用自己的样例展示如何阻止自动通过。",
        "limit": "这是具体工程事件；缺测原因需要在实际日志中核对。",
        "links": [
          {
            "label": "nanocodec 作者复盘",
            "url": "https://github.com/cribbinsb/nanocodec/blob/main/docs/three-days.md"
          }
        ]
      },
      {
        "id": "viewpoint-project-source-citations-handback",
        "category": "职场与创作",
        "evidence": "Simon Willison 原始实测",
        "title": "AI 交给你一个网页，你能在原材料里找到它引用过的图吗？",
        "claim": "创作交接要能从最终场景逐项回找原始资产。",
        "fact": "Simon 同时公开生成素材、构建脚本和拆解片，可做可追溯交付的对照。",
        "angle": "暂停成片，随机挑一帧，把源图和对应场景文件找出来。",
        "limit": "可回查归属不等于已确认所有素材可商用。",
        "links": [
          {
            "label": "Simon Willison 原始实测",
            "url": "https://simonwillison.net/2026/Dec/13/astra-is-a-beast/"
          },
          {
            "label": "实测者公开的项目素材与源码",
            "url": "https://github.com/simonw/zero-likes"
          }
        ]
      },
      {
        "id": "viewpoint-saved-memory-vs-fresh-session",
        "category": "AI 实用技巧",
        "evidence": "Simon Willison 原始实测",
        "title": "AI 视频无缘无故塞进你的老梗，先查这个聊天入口",
        "claim": "用同一提示各开普通聊天与临时聊天，记录意外出现的偏好和引用依据。",
        "fact": "Simon 报告创作中的鹈鹕桥段受记忆上下文影响。官方说明临时聊天对记忆的处理范围。",
        "angle": "第一镜展示同一提示与两个不同聊天入口，挑一个无敏感信息的测试偏好。",
        "limit": "临时聊天仍可能应用自定义指令。不同生成结果也受随机性影响。",
        "links": [
          {
            "label": "Simon Willison 原始实测",
            "url": "https://simonwillison.net/2026/Dec/13/astra-is-a-beast/"
          },
          {
            "label": "ChatGPT 临时聊天说明",
            "url": "https://help.openai.com/en/articles/8914046-temporary-chat-faq"
          }
        ],
        "tryIt": "选一项无敏感内容的历史偏好，把同一个创作提示发给普通聊天和临时聊天，分别记下它是否被用到。"
      },
      {
        "id": "viewpoint-github-line-permalink",
        "category": "AI 实用技巧",
        "evidence": "GitHub 文件永久链接说明",
        "title": "AI 把源码链接给你，改代码后怎么还能点到原来那一行？",
        "claim": "分享源码证据时固定提交版本与行号。",
        "fact": "GitHub 帮助文档说明永久文件链接针对具体版本，便于回看。",
        "angle": "第一镜打开某文件并选一行，再按 y 把当前地址固定在具体提交。",
        "limit": "需要能访问仓库；同事若无权限仍打不开。",
        "links": [
          {
            "label": "GitHub 文件永久链接说明",
            "url": "https://docs.github.com/en/repositories/working-with-files/using-files/getting-permanent-links-to-files"
          }
        ],
        "tryIt": "在 GitHub 仓库打开文件，按 y，再点行号，将固定提交的 URL 复制到选题核验记录。"
      },
      {
        "id": "viewpoint-codex-persist-done-condition",
        "category": "AI 实用技巧",
        "evidence": "Codex 官方持续模式指南",
        "title": "让 Codex 多跑几个小时，怎么知道它什么时候算做完？",
        "claim": "打开持续模式前写一条能由人重复运行的验收条件。",
        "fact": "Codex 官方说明持续模式的工作入口与长任务场景，nanocodec 报告展示缺测怎样误导自动验收。",
        "angle": "选自己可改的微型项目，把完成条件写成一条命令通过加一处人工预览。",
        "limit": "账户与版本决定是否可选，技术测试不会自动评价产品体验。",
        "links": [
          {
            "label": "Codex 官方持续模式指南",
            "url": "https://learn.chatgpt.com/docs/long-running-work"
          },
          {
            "label": "nanocodec 作者复盘",
            "url": "https://github.com/cribbinsb/nanocodec/blob/main/docs/three-days.md"
          }
        ],
        "tryIt": "在能选 GPT-6.3 Astra 持续模式的客户端，用一个可回退的小任务试跑；开始前写一句『用这条命令、这一处界面和这条人工标准验收』。"
      },
      {
        "id": "viewpoint-blender-outliner-first-check",
        "category": "AI 实用技巧",
        "evidence": "Blender 大纲视图官方手册",
        "title": "收到 AI 生成的 Blender 文件，先点这里判断还能不能改",
        "claim": "从大纲视图找对象、相机和灯光，再试改一项并保存副本。",
        "fact": "Blender 官方文档说明大纲视图展示场景数据与层次；近期实测有可拆的生成素材。",
        "angle": "第一镜隐藏一盏灯，确认画面变化后恢复。",
        "limit": "不同版本和文件结构有差异，部分输出可能只有烘焙结果。",
        "links": [
          {
            "label": "Blender 大纲视图官方手册",
            "url": "https://docs.blender.org/manual/en/latest/editors/outliner/introduction.html"
          },
          {
            "label": "Simon Willison 原始实测",
            "url": "https://simonwillison.net/2026/Dec/13/astra-is-a-beast/"
          }
        ],
        "tryIt": "在自己有权使用的 Blender 文件副本打开大纲视图，隐藏一盏灯并看预览，再恢复并保存。"
      }
    ]
  },
  {
    "date": "2026-12-13",
    "summary": "今天入选 22 条观点、4 条 AI 实用技巧。其中 2 条有可回查的高互动历史图文参照，小红书和 X 各 1 条。公众号与微博本轮未找到同时满足图文、单帖指标和当下改编题的候选。互动采用有日期的第三方快照，原评论未能逐条复核。",
    "items": [
      {
        "id": "viewpoint-words-without-app",
        "category": "学习与生活",
        "evidence": "历史图文单帖快照与当下测试材料",
        "title": "背词 App 里划过“认识”，第二天还能说出来吗？",
        "claim": "验收学习工具要安排关掉提示的复述，界面反馈只回答当下操作。",
        "fact": "PlanBingo 的六图长帖以滑动识别、词组与复习设计说明背词体验。可用提取练习框架设计今天的对照。",
        "angle": "第一镜滑完五个词，把手机扣下，要求用其中两个词介绍昨天做过的事。",
        "limit": "短演示能帮观众看见测试方式；要谈持久学习效果，应隔天重测并说明样本。",
        "links": [
          {
            "label": "小红书原笔记",
            "url": "https://www.xiaohongshu.com/explore/69feb546000000001a0369d9"
          },
          {
            "label": "提取练习资料",
            "url": "https://www.learningscientists.org/blog/2016/6/23-1"
          }
        ],
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "PlanBingo",
          "title": "直接上live！做了一个理想中的单词app",
          "url": "https://www.xiaohongshu.com/explore/69feb546000000001a0369d9",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "published": "2026-05-09",
          "observed": "2026-10-23",
          "metric": "评论",
          "count": 1605,
          "pattern": "开发者通过六张图把一个单词学习流程拆成滑动、词组与复习。NewMax 的单帖快照同时记录 6,670 点赞、3,451 收藏、555 分享。原平台评论未能逐条读到。",
          "whyNow": "给当下可用的 AI 练习场景加一个现实任务。用同一组单词做识别与主动表达，借提取练习文献设计次日检查。"
        }
      },
      {
        "id": "viewpoint-tutorial-first-action-test",
        "category": "职场与创作",
        "evidence": "历史图文单帖快照与当下测试材料",
        "title": "AI 教程讲到第几秒，观众才知道自己要点哪？",
        "claim": "把第一步交给没用过的人独立做，比讲完所有功能更能测出教程是否可执行。",
        "fact": "小晚不在的 X 长文把找对标到开始做的流程写成步骤；今天选同一个 Codex 小任务录两种开头。",
        "angle": "先给零基础观众看两个 15 秒开场，关掉画面让他复述第一步，再看能否独立完成。",
        "limit": "只比较一个具体任务，样本有限，别推导平台流量。",
        "links": [
          {
            "label": "X 原长文",
            "url": "https://x.com/bbkirstry/status/2119430655390122208"
          },
          {
            "label": "BlewUp 的单帖数据快照",
            "url": "https://blewup.co/zh/cases/xiaowan/"
          },
          {
            "label": "Codex 项目规则指南",
            "url": "https://developers.openai.com/codex/guides/agents-md/"
          }
        ],
        "precedent": {
          "platform": "X",
          "format": "文字观点",
          "creator": "小晚不在",
          "title": "有手就会的国内社媒起号教程 1.0",
          "url": "https://x.com/bbkirstry/status/2119430655390122208",
          "metricsUrl": "https://blewup.co/zh/cases/xiaowan/",
          "published": "2026-11-08",
          "observed": "2026-11-25",
          "metric": "收藏",
          "count": 11583,
          "pattern": "公开复盘表明原长文聚焦找对标、开做与商业化。单帖快照另记 2,791,049 浏览；这次未能逐条读取原评论。",
          "whyNow": "把可操作的步骤迁移到今天的 Codex 新手教程，用零基础观众能否做出第一步做对照。"
        }
      },
      {
        "id": "viewpoint-math-proof-claim-versus-check",
        "category": "学习与生活",
        "evidence": "OpenAI 数学项目记录",
        "title": "AI 证明一个猜想，数学家最先应该检查哪一句？",
        "claim": "报结果时把命题原文、机器检查和同行认可分别说清。",
        "fact": "OpenAI 发布对应代码；外部 Lean 重放的验证页面区分了机器通过和命题比对。",
        "angle": "屏幕左边逐句圈主张，右边标检查通过的范围，再让观众猜缺哪种证据。",
        "limit": "结论限定在已读的形式化文件和对应命题。",
        "links": [
          {
            "label": "OpenAI 数学项目记录",
            "url": "https://github.com/openai/math/blob/main/history.md#december-12-2026"
          },
          {
            "label": "MIT 页面独立复核",
            "url": "https://math.mit.edu/~drew/erh/"
          }
        ]
      },
      {
        "id": "viewpoint-openrouter-switch-cost",
        "category": "公司与组织",
        "evidence": "OpenRouter 平台统计报告",
        "title": "公司把模型交给中间商，真能随时换供应商吗？",
        "claim": "先测同一任务的迁移成本，再谈多模型议价权。",
        "fact": "OpenRouter 报告给出平台内用量结构和路由生态，可以用固定任务比候选后端。",
        "angle": "拿一份固定 JSON 需求演示切换供应商，再查两家字段、报错和处理时间。",
        "limit": "同样模型在不同推理商也可能行为不同；测例需公开设置并标采样日。",
        "links": [
          {
            "label": "OpenRouter 平台统计报告",
            "url": "https://openrouter.ai/state-of-ai/2026"
          }
        ]
      },
      {
        "id": "viewpoint-audio-local-rights",
        "category": "职场与创作",
        "evidence": "ACE Music 项目发布与样例",
        "title": "本地 AI 做的配乐，可以直接放进商单吗？",
        "claim": "把输出用途、代码许可和模型权重使用条款分开核对。",
        "fact": "ACE Music V1 Flash 同时发了样例、代码与权重，每份材料有各自的使用说明。",
        "angle": "给同一首歌贴三张标签：代码、权重、自己的参考音频；点开分别核查。",
        "limit": "许可可能更新，涉及具体商单应确认当前版本和输入素材权利。",
        "links": [
          {
            "label": "ACE Music 项目发布与样例",
            "url": "https://acemusic.ai/acemusic-v1-flash/"
          },
          {
            "label": "公开模型说明及许可",
            "url": "https://huggingface.co/ACE-Music/ACE-Music-V1-Flash"
          },
          {
            "label": "作者仓库与运行说明",
            "url": "https://github.com/ACE-Music/ACE-Music-V1-Flash"
          }
        ]
      },
      {
        "id": "viewpoint-robot-sim-competition",
        "category": "硬科技与社会",
        "evidence": "参赛方成绩与画面",
        "title": "机器人比赛拿第一，采购经理为什么还要问那 44 次？",
        "claim": "看失败模式能帮助决定买设备以后要配多少人工兜底。",
        "fact": "FMC³ Robotics 披露标准真机决赛 156/200 次完成十类双臂任务。",
        "angle": "出示同一张计分表，再画三个失败位置：没认出来、没抓住、没交过去。",
        "limit": "这是建立追问的示意，公开总分没有逐次失败原因。",
        "links": [
          {
            "label": "参赛方成绩与画面",
            "url": "https://www.fmc3-robotics.ai/News/show?id=39"
          },
          {
            "label": "RoboSynChallenge 赛事标准",
            "url": "https://robosyn-bench.net/"
          }
        ]
      },
      {
        "id": "viewpoint-model-popular-vs-paid",
        "category": "公司与组织",
        "evidence": "OpenRouter 平台统计报告",
        "title": "模型调用量榜第一，能说明它最赚钱吗？",
        "claim": "用量、成交单价、金额和毛利由不同因素决定。",
        "fact": "OpenRouter 年度报告按平台 token 计算开放权重份额，未提供全球单一模型的利润。",
        "angle": "给两张不同单价与量级的样例订单，观众口算后再看排行榜。",
        "limit": "用虚构价格演示算术；不能外推平台外份额或真实利润。",
        "links": [
          {
            "label": "OpenRouter 平台统计报告",
            "url": "https://openrouter.ai/state-of-ai/2026"
          }
        ]
      },
      {
        "id": "viewpoint-handoff-maintenance-cost",
        "category": "硬科技与社会",
        "evidence": "UMA 创始人视频",
        "title": "人形机器人断一根手指，谁来决定全线停多久？",
        "claim": "要判断工厂价值，采购时应问现场维护、更换时间和验收权限。",
        "fact": "UMA 的公开演示和后续行业报道描述了可更换手指的结构。",
        "angle": "摆一只机械手示意图和秒表，分别演更换、重校、恢复三个步骤。",
        "limit": "当前硬件是公开样机，现场平均修复时间没有完整对照。",
        "links": [
          {
            "label": "UMA 创始人视频",
            "url": "https://x.com/RemiCadene/status/2130597336459931746"
          },
          {
            "label": "行业报道",
            "url": "https://eliarobotics.com/news/uma-builds-its-own-tendon-driven-hand-for-industrial-humanoids-lifts-a/"
          }
        ]
      },
      {
        "id": "viewpoint-ai-search-before-answer",
        "category": "职场与创作",
        "evidence": "Dan Shapiro 原实验",
        "title": "AI 还没搜资料，你怎么看出它已经猜了答案？",
        "claim": "保留实际查询记录能发现问题里的假设何时变成筛选条件。",
        "fact": "Dan Shapiro 展示特定问题的重复实验，显示模型有时把猜测带进检索措辞。",
        "angle": "用中性问题录下搜索词，把带预设结论的词标红，再各搜一次正向与反向证据。",
        "limit": "作者的测试口径只支持其样本；日志还需结合实际返回内容判断。",
        "links": [
          {
            "label": "Dan Shapiro 原实验",
            "url": "https://www.danshapiro.com/blog/2026/12/search-smuggling/"
          }
        ]
      },
      {
        "id": "viewpoint-legacy-ui-first-use",
        "category": "学习与生活",
        "evidence": "原作者网页试玩",
        "title": "老手机按钮少，就一定更容易上手吗？",
        "claim": "可见步骤和首次摸索时间比按钮数量更能说明交互顺不顺。",
        "fact": "2007.mobile 可以操作早期 iPhone 界面，允许和今日手机做同任务对照。",
        "angle": "随机找一个联系人，录屏并计时找入口，让没用过旧界面的人操作一次。",
        "limit": "网页延迟和触感与真机不同，体验范围限定在本次任务。",
        "links": [
          {
            "label": "原作者网页试玩",
            "url": "https://2007.mobile/"
          }
        ]
      },
      {
        "id": "viewpoint-local-ai-music-wait",
        "category": "职场与创作",
        "evidence": "ACE Music 项目发布与样例",
        "title": "做一条 30 秒视频，本地生成音乐时最费时间的是哪一步？",
        "claim": "算本地效率时，首次加载、生成、挑选和导出都应计时。",
        "fact": "ACE Music 公开了项目运行说明与样例，方便把模型运行与工作环节分别测量。",
        "angle": "从写提示词录到把配乐拖进时间线，把四段拆开计时。",
        "limit": "记录实际设备与设置；单曲结果不能代表所有机器或语言。",
        "links": [
          {
            "label": "ACE Music 项目发布与样例",
            "url": "https://acemusic.ai/acemusic-v1-flash/"
          },
          {
            "label": "作者仓库与运行说明",
            "url": "https://github.com/ACE-Music/ACE-Music-V1-Flash"
          }
        ]
      },
      {
        "id": "viewpoint-cloud-county-vote",
        "category": "硬科技与社会",
        "evidence": "县政府许可记录",
        "title": "一个数据中心过了地方投票，居民还能追问什么？",
        "claim": "一次投票解决一类权利，水、电和道路影响仍有各自可查的证据。",
        "fact": "Cochise 县公开特殊用途许可与会议记录，本地记者报道了程序。",
        "angle": "拿一张地图在投票处打勾，再对照公共成本分别找三个主管方。",
        "limit": "按当地项目程序讲，跨地区监管与信息公开方式不同。",
        "links": [
          {
            "label": "县政府许可记录",
            "url": "https://www.cochise.az.gov/1014/Data-Centers/"
          },
          {
            "label": "KJZZ 当地报道",
            "url": "https://www.kjzz.org/text/business/2026-12-10/spacexs-colossus-3-data-center-clears-1st-cochise-county-hurdle-despite-fierce-community-pushback"
          }
        ]
      },
      {
        "id": "viewpoint-new-model-paid-repeat",
        "category": "公司与组织",
        "evidence": "华尔街日报原采",
        "title": "买了 AI 会员，你过四周还会用它做同一件事吗？",
        "claim": "判断 AI 订阅的价值可以从每周反复的具体任务及出错成本出发。",
        "fact": "《华尔街日报》报道内部产品收入目标差异，可作为讨论新品热度和持续使用的入口。",
        "angle": "打开最近四周的任务记录，圈出重复出现的两种工作，展示一次实际交付。",
        "limit": "公司实际留存尚无所引报道可证实；镜头是个人验收法。",
        "links": [
          {
            "label": "华尔街日报原采",
            "url": "https://www.wsj.com/tech/ai/openai-financials-show-just-how-much-it-has-riding-on-new-model-launches-e6b6ac98"
          },
          {
            "label": "彭博报道",
            "url": "https://www.bloomberg.com/news/articles/2026-12-11/openai-misses-product-revenue-goal-by-42-wsj-says"
          }
        ]
      },
      {
        "id": "viewpoint-coding-ritual-advent",
        "category": "学习与生活",
        "evidence": "Advent of Code 参与趋势分析",
        "title": "编程活动人少了，学校还该保留手写调试吗？",
        "claim": "练习的产出可以从过关数量切换成能解释错误、提出验证假设。",
        "fact": "对 Advent of Code 的参与趋势分析提供了一个追问，文章标题的因果需要另证。",
        "angle": "同一道小题先让 AI 答，再给两个错误输入，让学习者解释失败原因。",
        "limit": "活动流量不能识别 AI 对学习动机的因果影响。",
        "links": [
          {
            "label": "Advent of Code 参与趋势分析",
            "url": "https://blog.peng.ly/advent-of-code-is-shrinking"
          }
        ]
      },
      {
        "id": "viewpoint-app-sound-permissions",
        "category": "学习与生活",
        "evidence": "开发者权限更新说明",
        "title": "一个 App 说要录屏才能调音量，它究竟需要碰什么？",
        "claim": "把权限与要完成的动作逐项对应，再决定是否长期保留。",
        "fact": "SoundSource 6.3 的开发者写了 macOS 警告和应用实际权限的变化。",
        "angle": "第一镜打开一个系统权限列表，圈出版本、实际用到的能力和关闭后的影响。",
        "limit": "版本、应用和权限类型都要记录，系统提醒不能直接证明应用行为。",
        "links": [
          {
            "label": "开发者权限更新说明",
            "url": "https://weblog.rogueamoeba.com/2026/12/09/soundsource-6-3-and-new-macos-permissions/"
          }
        ]
      },
      {
        "id": "viewpoint-local-app-side-by-side",
        "category": "职场与创作",
        "evidence": "原作者网页试玩",
        "title": "用 AI 做网页样机，怎样分辨能点开和真的能用？",
        "claim": "除主路径之外，可用失败、刷新和恢复三个动作验收网页。",
        "fact": "2007.mobile 把有状态的手机交互放到浏览器里，能用来示范状态回放的测试方法。",
        "angle": "当场走完一个应用动作，刷新，再操作一个无效输入，观察状态是否符合预期。",
        "limit": "只验证选定路径，不能推断整个仿真完整度。",
        "links": [
          {
            "label": "原作者网页试玩",
            "url": "https://2007.mobile/"
          }
        ]
      },
      {
        "id": "viewpoint-judge-beta-for-client",
        "category": "职场与创作",
        "evidence": "作者项目与版本说明",
        "title": "Beta 工具敢不敢拿来做交付？先拿哪个文件试？",
        "claim": "先用一份可丢弃样本确认导入、输出和回退，再把它排进交付。",
        "fact": "Ptolemy 的公开项目和版本说明提供了可练习的场景，兼容范围随版本变化。",
        "angle": "用一份自己有权使用的旧文件或样例，录一次能否打开、导出和恢复。",
        "limit": "只能总结这套版本和样本；使用的系统和程序资产应另查授权。",
        "links": [
          {
            "label": "作者项目与版本说明",
            "url": "https://github.com/dadanobel/ptolemy/"
          }
        ]
      },
      {
        "id": "viewpoint-agent-task-selection",
        "category": "公司与组织",
        "evidence": "Agent Arena 榜单",
        "title": "公司选 AI 助手，谁该决定哪种任务先交给它？",
        "claim": "由流程负责人提出真实测例，由交付者和审阅者共同定验收线。",
        "fact": "Agent Arena 提供公开比较，团队还需要用自己的资料和预算决定适用任务。",
        "angle": "给采购、使用者与验收者各一张卡，现场让他们给同一输出写不同的通过条件。",
        "limit": "公开榜单的评测任务和版本要回看，团队试用数据只适用于自身流程。",
        "links": [
          {
            "label": "Agent Arena 榜单",
            "url": "https://arena.ai/leaderboard/agent"
          }
        ]
      },
      {
        "id": "viewpoint-used-model-analytics-keys",
        "category": "公司与组织",
        "evidence": "OpenRouter 平台统计报告",
        "title": "AI 调得多，是员工在用，还是代码在后台反复用？",
        "claim": "把人工交互与自动调用分别记账才能判断增长来源。",
        "fact": "OpenRouter 按使用模式报告平台流量，包含代理式与人类 API 密钥的分类。",
        "angle": "画一份公司账单的两个栏，让观众标一条人工聊天和一条夜间批处理。",
        "limit": "平台按自身规则分类，团队要另查重试与批处理造成的 token 用量。",
        "links": [
          {
            "label": "OpenRouter 平台统计报告",
            "url": "https://openrouter.ai/state-of-ai/2026"
          }
        ]
      },
      {
        "id": "viewpoint-robot-comp-topline-sample",
        "category": "硬科技与社会",
        "evidence": "RoboSynChallenge 赛事标准",
        "title": "机器人比赛的分数，怎样才算两台机器公平比较？",
        "claim": "先对齐任务、装置、每项重试次数和计算口径。",
        "fact": "RoboSynChallenge 使用标准真机平台，有共同任务和比赛两阶段。",
        "angle": "拿两个夹爪的模拟得分，故意一个多试一次，再用同一分母重算。",
        "limit": "样例是评测算术演示，实际赛事以官方规则为准。",
        "links": [
          {
            "label": "RoboSynChallenge 赛事标准",
            "url": "https://robosyn-bench.net/"
          },
          {
            "label": "参赛方成绩与画面",
            "url": "https://www.fmc3-robotics.ai/News/show?id=39"
          }
        ]
      },
      {
        "id": "viewpoint-ai-composer-input-demo",
        "category": "职场与创作",
        "evidence": "ACE Music 项目发布与样例",
        "title": "给 AI 一段节奏参考，它到底学到了拍子还是连旋律也跟过去？",
        "claim": "检验参考素材的影响可以固定提示，只改换一条自己录的输入。",
        "fact": "ACE Music 公开了不同生成模式与样例，适合先记录输入条件再回听。",
        "angle": "拍两段同拍速不同音高的原创片段，分屏试听输出拍点与旋律变化。",
        "limit": "仅讨论实录输出中的变化，不能据相似度单独判断训练来源。",
        "links": [
          {
            "label": "ACE Music 项目发布与样例",
            "url": "https://acemusic.ai/acemusic-v1-flash/"
          },
          {
            "label": "公开模型说明及许可",
            "url": "https://huggingface.co/ACE-Music/ACE-Music-V1-Flash"
          }
        ]
      },
      {
        "id": "viewpoint-external-model-review",
        "category": "公司与组织",
        "evidence": "两家公司共同声明",
        "title": "公司自己发现 AI 风险，外面的人凭什么相信它评估过？",
        "claim": "公开谁能复核、如何申请受控访问以及会公开哪些结论，能让信任落到责任主体。",
        "fact": "OpenAI 与 Anthropic 共同说明过受限披露，另有研究人员公开讨论评估访问。",
        "angle": "在白板写企业、独立评估者、监管三方，圈出谁能看到证据、谁能追问决定。",
        "limit": "仅讨论责任与复核机制，具体研究和风险以公开原文为准。",
        "links": [
          {
            "label": "两家公司共同声明",
            "url": "https://openai.com/index/joint-statement-recent-advances-cryptography/"
          },
          {
            "label": "研究人员公开信",
            "url": "https://cryptography-letter.ai/"
          }
        ]
      },
      {
        "id": "viewpoint-search-prompt-query-trace",
        "category": "AI 实用技巧",
        "evidence": "Dan Shapiro 原实验",
        "title": "让 AI 查资料时，顺手把实际搜过的词留下来",
        "claim": "要求交付包含每轮可见的检索词、原链和待核处。",
        "fact": "Dan Shapiro 的实验说明查找阶段可以受到初始猜测影响。",
        "angle": "把一条常做的事实查询交给支持网络搜索的工具，对照搜索活动和引用。",
        "limit": "有些界面只显示部分活动。模型自己复述的查询不能充当工具日志。",
        "links": [
          {
            "label": "Dan Shapiro 原实验",
            "url": "https://www.danshapiro.com/blog/2026/12/search-smuggling/"
          }
        ],
        "tryIt": "给搜索工具补一句「列出界面可见的搜索词及每个词找到的首条可回查来源；缺失的搜索词标为不可见」。"
      },
      {
        "id": "viewpoint-same-repo-agents-path",
        "category": "AI 实用技巧",
        "evidence": "Codex 项目规则指南",
        "title": "同一个本地项目，不同目录能写不同的 AI 规则吗？",
        "claim": "小范围的规则放在对应目录，然后从那个目录重新开一个会话验证。",
        "fact": "Codex 的 AGENTS.md 公开指南说明了从项目根到当前目录的指令覆盖。",
        "angle": "第一镜显示根目录和子目录两份文件，要求学生任务只读并复述当前适用规则。",
        "limit": "规则作用随工具、工作目录和项目设置变化。示例先用任务要求短、可手工验收的项目。",
        "links": [
          {
            "label": "Codex 项目规则指南",
            "url": "https://developers.openai.com/codex/guides/agents-md/"
          }
        ],
        "tryIt": "在两个目录各用一句不同的回答格式作为测试规则，再从子目录新开 Codex 会话，检查回复格式。"
      },
      {
        "id": "viewpoint-git-diff-stage-review",
        "category": "AI 实用技巧",
        "evidence": "Git 官方 diff 手册",
        "title": "AI 说已经改完，你怎么只看打算提交的部分？",
        "claim": "在本地 Git 项目单独检查暂存区与未暂存区。",
        "fact": "Git 官方手册列出 git diff 和 git diff --cached 的比较对象。",
        "angle": "给同一测试文件做两次小改动，只暂存第一次，分别执行两条命令比输出。",
        "limit": "新建未跟踪文件需要另查 git status。实操用可恢复的测试仓库。",
        "links": [
          {
            "label": "Git 官方 diff 手册",
            "url": "https://git-scm.com/docs/git-diff"
          }
        ],
        "tryIt": "运行 git status，接着运行 git diff 和 git diff --cached，对照暂存前后。"
      },
      {
        "id": "viewpoint-repeat-memory-verified",
        "category": "AI 实用技巧",
        "evidence": "ChatGPT 记忆官方 FAQ",
        "title": "ChatGPT 说记得你的偏好，你能在哪里删掉那条？",
        "claim": "先到管理记忆看条目，再在新聊天验证自己删除或更正的内容。",
        "fact": "ChatGPT 的记忆 FAQ 区分已保存记忆与聊天历史，说明对应设置。",
        "angle": "选一条无敏感内容的假偏好，找到条目、记录当前开关、删除后重开对话。",
        "limit": "开关、账号类型、地区与产品变更会影响入口。聊天历史里的相关内容要单独处理。",
        "links": [
          {
            "label": "ChatGPT 记忆官方 FAQ",
            "url": "https://help.openai.com/en/articles/8590148-memory-faq"
          }
        ],
        "tryIt": "在 ChatGPT 设置的个性化入口找管理记忆，搜索测试偏好，删掉后开新聊天复核。"
      }
    ]
  },
  {
    "date": "2026-12-12",
    "summary": "今天有 30 条观点和 5 条 AI 实用技巧，核到 3 条有单帖互动数据的 X 历史图文。小红书、微信公众号和微博候选还缺可复核的图文格式或单帖数据。",
    "items": [
      {
        "id": "viewpoint-speaker-notes-handoff",
        "category": "职场与创作",
        "title": "让 AI 做 PPT，为什么应该请一个没看过需求的人试讲？",
        "claim": "演讲者能从备注里找回事实与过渡，才说明文件能交接。",
        "fact": "歸藏的开源流程后续加入演讲者视图，补足幻灯片无法容纳的讲述细节。",
        "angle": "同时打开听众屏和演讲者屏，请同事跳到第 3 页直接讲。",
        "limit": "一次试讲只能覆盖该套材料和讲者。",
        "evidence": "歸藏演讲者视图更新",
        "links": [
          {
            "label": "歸藏演讲者视图更新",
            "url": "https://www.guizang.ai/articles/ppt-skill-presenter-view"
          },
          {
            "label": "歸藏官方仓库",
            "url": "https://github.com/op7418/guizang-ppt-skill"
          }
        ],
        "precedent": {
          "platform": "X",
          "format": "文字观点",
          "creator": "歸藏 · @op7418",
          "title": "开源一个 PPT Skill｜压进了我 10 年的设计经验",
          "url": "https://x.com/op7418/status/2047486546300051478",
          "metricsUrl": "https://blewup.co/zh/cases/guizang/",
          "readingUrl": "https://m.huxiu.com/article/4853323.html",
          "published": "2026-04-24",
          "observed": "2026-11-25",
          "metric": "收藏",
          "count": 6563,
          "pattern": "把设计经验拆成版式、网格和字号，让表达标准可以展示。",
          "whyNow": "作者后来补了演讲者视图。可以把原报告交给没参与写稿的人，现场试讲找交接缺口。"
        }
      },
      {
        "id": "viewpoint-wiki-reconcile-sources",
        "category": "学习与生活",
        "title": "给 AI 建知识库，先纠正一条错消息",
        "claim": "每份整理稿保留原出处和冲突，才方便更正。",
        "fact": "Karpathy 的方法将原材料与生成的 Markdown 分开放，并用回链和整理规则维护。",
        "angle": "用两个报价和一封更正邮件做三份示例材料，让 AI 从错误数字跳回原句。",
        "limit": "只评估这套材料的追溯和更正。",
        "evidence": "Karpathy 公开方法原文",
        "links": [
          {
            "label": "Karpathy 公开方法原文",
            "url": "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f"
          },
          {
            "label": "Google Workspace 审计更新归档",
            "url": "https://workspaceupdates.googleblog.com/2026/12/"
          }
        ],
        "precedent": {
          "platform": "X",
          "format": "文字观点",
          "creator": "Andrej Karpathy · @karpathy",
          "title": "LLM Knowledge Bases",
          "url": "https://x.com/karpathy/status/2039805659525644595",
          "metricsUrl": "https://xitter.gq/karpathy/status/2039805659525644595",
          "readingUrl": "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f",
          "published": "2026-04-02",
          "observed": "2026-12-09",
          "metric": "浏览",
          "count": 22080388,
          "pattern": "把原始材料跟 AI 整理的 Markdown 分开放，答案可以追溯。指标取网页缓存的第三方快照。",
          "whyNow": "拿三份相互矛盾的资料做一个小库，看看塞进更多资料和补上原始链接，哪一步对查错有帮助。"
        }
      },
      {
        "id": "viewpoint-parallel-review-time",
        "category": "职场与创作",
        "title": "三路 AI 一起干活，一个人验收会不会更慢？",
        "claim": "并行省下的等待，需要扣除审阅与合并成本。",
        "fact": "Claude Code 团队公开分享分工作树并行，OpenAI 则把单任务长时运行加入 Codex。",
        "angle": "同样三处小改，跑一次串行、一次并行，用表单计人工分钟。",
        "limit": "相同项目与测试，记录重试时间。",
        "evidence": "Boris Cherny 文字串公开镜像",
        "links": [
          {
            "label": "Boris Cherny 文字串公开镜像",
            "url": "https://mobile.twstalker.com/bcherny/status/2017742743125299476"
          },
          {
            "label": "OpenAI 发布与互动样片",
            "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
          }
        ],
        "precedent": {
          "platform": "X",
          "format": "文字观点",
          "creator": "Boris Cherny · @bcherny",
          "title": "Claude Code 团队怎样使用 Claude Code",
          "url": "https://x.com/bcherny/status/2017742743125299476",
          "metricsUrl": "https://mobile.twstalker.com/bcherny/status/2017742743125299476",
          "published": "2026-01-31",
          "observed": "2026-12-11",
          "metric": "浏览",
          "count": 9300000,
          "qualifier": "approximate",
          "pattern": "多个会话分别处理独立任务，评估拆分与汇总开销。第三方原帖镜像显示约 930 万浏览。",
          "whyNow": "用目前的长时运行能力和相同小任务对照，分别计等待、验收和合并的时间。"
        }
      },
      {
        "id": "viewpoint-camera-consent-owner",
        "category": "公司与组织",
        "title": "谁能同意把车库摄像头里的画面拿去训练？",
        "claim": "买设备的人和画面里的人可能各自承担隐私成本。",
        "fact": "myQ 修订拟生效条款并说明视频训练的主动选择。",
        "angle": "用一个家庭摄像头画面模拟扫到邻居的情形，再展示谁能操作同意开关。",
        "limit": "这是美国厂商个案。真实默认值等实际版本。",
        "evidence": "myQ 拟生效的官方条款",
        "links": [
          {
            "label": "myQ 拟生效的官方条款",
            "url": "https://www.myq.com/terms-of-use-2027"
          },
          {
            "label": "The Verge 后续原采",
            "url": "https://www.theverge.com/ai-artificial-intelligence/1054318/chamberlain-myq-tos-jan-6-dec-10-revisions-opt-in-ai-training-intellectual-property"
          }
        ]
      },
      {
        "id": "viewpoint-privacy-fine-destination",
        "category": "公司与组织",
        "title": "平台为儿童隐私付了和解款，钱怎么才算回到问题上？",
        "claim": "支付责任和支出权可以分开，公开账目决定公众能查到哪一步。",
        "fact": "12 月 11 日美国参议员向 TikTok 和司法部发函追问和解款去向。",
        "angle": "桌上画三个信封，分别写付款、入账和支出，让前两个联不到第三个。",
        "limit": "质询提出待查问题，款项责任以公开文件和后续回复为准。",
        "evidence": "美国参议员发给 TikTok 的信",
        "links": [
          {
            "label": "美国参议员发给 TikTok 的信",
            "url": "https://www.appropriations.senate.gov/imo/media/doc/letter_to_tiktok_on_settlement_and_nps_donation_account.pdf"
          },
          {
            "label": "对美国司法部的质询",
            "url": "https://www.appropriations.senate.gov/imo/media/doc/letter_to_doj_re_tiktok_settlement.pdf"
          },
          {
            "label": "美联社原采",
            "url": "https://apnews.com/article/218bd5d5401aeb2eea07116b0914b45c"
          }
        ]
      },
      {
        "id": "viewpoint-receive-funding-shares",
        "category": "公司与组织",
        "title": "AI 高管送公司股票，孩子什么时点能真正受益？",
        "claim": "捐赠承诺、入账、持有与可出售是不同节点。",
        "fact": "Axios 报道 Tom Brown 夫妇承诺捐出个人持股。财政部有接收符合条件股票的框架。",
        "angle": "把四个节点排成时间线，先问家庭收到什么可核对的记录。",
        "limit": "承诺让哪些家庭实际收到、何时发放，仍需公开执行材料。",
        "evidence": "Axios 对捐赠承诺的报道",
        "links": [
          {
            "label": "Axios 对捐赠承诺的报道",
            "url": "https://www.axios.com/2026/12/11/anthropic-shares-trump-announts"
          },
          {
            "label": "美国财政部股票捐赠说明",
            "url": "https://home.treasury.gov/news/press-releases/sb0552"
          }
        ]
      },
      {
        "id": "viewpoint-retraining-approval-owner",
        "category": "公司与组织",
        "title": "当公司说要踩刹车，谁有权把模型训练停下来？",
        "claim": "能否明确指出审批人和批准时点，比公开姿态更可检验。",
        "fact": "Anthropic 更新风险评估，并说明更强训练或部署须取得负责人的批准。",
        "angle": "把研发负责人和风险负责人放在两张椅子上，讨论谁能拒签。",
        "limit": "这是公司自报治理安排，效果要看后续执行。",
        "evidence": "Anthropic 风险更新",
        "links": [
          {
            "label": "Anthropic 风险更新",
            "url": "https://www.anthropic.com/news/risk-report-updates"
          }
        ]
      },
      {
        "id": "viewpoint-funding-editorial-chain",
        "category": "公司与组织",
        "title": "剪辑工具做成爆款后，经营权为什么会交给另一个人？",
        "claim": "判断公司怎么用功臣，可以跟负责人、汇报线和预算走。",
        "fact": "财新核到张楠转内部顾问、支颖接手剪映系。腾讯公示另有微信业务负责人。",
        "angle": "同一演示版写两栏，比较负责产品经营的头衔，实际预算未知处留空。",
        "limit": "只比较公开职位，不从个案推断字节或腾讯整套文化。",
        "evidence": "财新人事原采",
        "links": [
          {
            "label": "财新人事原采",
            "url": "https://companies.caixin.com/2026-12-04/102511900.html"
          },
          {
            "label": "腾讯管理团队公示",
            "url": "https://www.tencent.com/zh-cn/newsroom/media-resources/our-people/"
          }
        ]
      },
      {
        "id": "viewpoint-voice-vs-word-transcript",
        "category": "职场与创作",
        "title": "同一句「行」，AI 看转录稿和听录音会给出同样的判断吗？",
        "claim": "文本适合找话，录音仍然能提供语气和现场线索。",
        "fact": "OpenAI 展示 Astra 直接处理音频，Google 提供逐字转写。",
        "angle": "自己读三版「行」，把音频和相同文字分开测，然后回原音确认。",
        "limit": "一段录音不代表能读懂说话人的真实意图。",
        "evidence": "OpenAI 发布与互动样片",
        "links": [
          {
            "label": "OpenAI 发布与互动样片",
            "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
          },
          {
            "label": "Google Cloud 转写参数",
            "url": "https://docs.cloud.google.com/gemini/platform/models/gemini/transcribe-1"
          }
        ]
      },
      {
        "id": "viewpoint-transcribe-familiar-name",
        "category": "职场与创作",
        "title": "开会字幕常写错名字，怎么做一份像样的测试？",
        "claim": "字幕能否交稿可以用专名、数字和说话人来衡量。",
        "fact": "Google 的批量转写提供时间戳，较短音频另有说话人区分条件。",
        "angle": "录一段虚构访谈，事先写下正确人名和数字，再逐字统计错法。",
        "limit": "结果仅适用于该语种、噪声和设备。",
        "evidence": "Google 转写发布",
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
        "id": "viewpoint-audio-action-offset",
        "category": "职场与创作",
        "title": "素材里的声音比画面早半秒，AI 能指出哪一帧对不上吗？",
        "claim": "视频理解最适合拿已知偏移做可复核的测试。",
        "fact": "OpenAI 发布页有一组音轨和动作对齐的演示。",
        "angle": "拍三次拍手，把一段音轨提前半秒，公布正确答案再对照。",
        "limit": "别从一条样本推定所有格式的时间精度。",
        "evidence": "OpenAI 发布与互动样片",
        "links": [
          {
            "label": "OpenAI 发布与互动样片",
            "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
          }
        ]
      },
      {
        "id": "viewpoint-astracost-attempts",
        "category": "职场与创作",
        "title": "模型单价写一样，为什么两次改片账单差很多？",
        "claim": "算一次真正完成任务的成本要把更正、失败尝试和审阅算进去。",
        "fact": "OpenAI 公布 Astra 的 API 单价、运行模式和基准任务成本。",
        "angle": "把两次修改都写进账本，展示尝试数如何改变总价。",
        "limit": "基准平均支出不能代替你的任务实际账单。",
        "evidence": "OpenAI 发布与互动样片",
        "links": [
          {
            "label": "OpenAI 发布与互动样片",
            "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
          }
        ]
      },
      {
        "id": "viewpoint-protected-camera-control",
        "category": "学习与生活",
        "title": "家用摄像头的主要功能，关掉 AI 后还剩什么？",
        "claim": "同一个开关的附带代价可以用四项功能逐个核。",
        "fact": "myQ 条款分别写到服务、摄像视频和可选训练。",
        "angle": "用一张纸画远程查看、提醒、录像、训练四行，再对照适用条款。",
        "limit": "以本地版本、账户和设备支持为准。",
        "evidence": "myQ 拟生效的官方条款",
        "links": [
          {
            "label": "myQ 拟生效的官方条款",
            "url": "https://www.myq.com/terms-of-use-2027"
          }
        ]
      },
      {
        "id": "viewpoint-ai-image-cropped-chain",
        "category": "职场与创作",
        "title": "一张图发到群里再截图，出处凭证还在吗？",
        "claim": "把原文件与二次截图分开存，才能验证信息丢在哪一步。",
        "fact": "SynthID Detector 开始同时检查 C2PA 凭证与支持的水印。",
        "angle": "拿自己生成的图片，现场查原文件、压缩转发、截图三个版本。",
        "limit": "工具对来源和格式的支持有限，查不到仍要回原始材料。",
        "evidence": "Google SynthID 发布说明",
        "links": [
          {
            "label": "Google SynthID 发布说明",
            "url": "https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/"
          }
        ]
      },
      {
        "id": "viewpoint-provenance-edit-history-proof",
        "category": "学习与生活",
        "title": "软件能看内容凭证，为什么还要问画面是谁拍的？",
        "claim": "工具记录制作线索，事实核查还要查拍摄时间地点和授权。",
        "fact": "Google 将内容凭证和水印的检查结果放在同一入口。",
        "angle": "拿一张自己拍的无凭证老照片和一张带凭证的生成图分栏展示。",
        "limit": "凭证存在与现实是否发生是不同的审查。",
        "evidence": "Google SynthID 发布说明",
        "links": [
          {
            "label": "Google SynthID 发布说明",
            "url": "https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/"
          }
        ]
      },
      {
        "id": "viewpoint-robot-demo-edit-clock",
        "category": "硬科技与社会",
        "title": "机器人做一个三明治要多久，为什么样片回答不了？",
        "claim": "剪掉等待会改变观众对效率的感受。",
        "fact": "宇树公开实机样片并标明加速和删减等待。",
        "angle": "给画面加两只表，分别讲动作已经发生的时长和等待尚缺的那一段。",
        "limit": "等待时间需实机原速测试。",
        "evidence": "宇树官方技能与实机演示",
        "links": [
          {
            "label": "宇树官方技能与实机演示",
            "url": "https://github.com/unitreerobotics/unitree_robotskills#2-video-demo"
          }
        ]
      },
      {
        "id": "viewpoint-robot-skill-fallback",
        "category": "硬科技与社会",
        "title": "机器人抓空了，技能库能告诉它下一步怎么办吗？",
        "claim": "演示中最有信息量的是失败后怎么停、重试或交给人。",
        "fact": "宇树的技能仓库公开任务说明、支持机型和样片。",
        "angle": "拿厨房台面示意第一次抓取，停在应重试的位置让观众选。",
        "limit": "先核代码与实机限制，样片未覆盖的应明确留白。",
        "evidence": "宇树官方技能与实机演示",
        "links": [
          {
            "label": "宇树官方技能与实机演示",
            "url": "https://github.com/unitreerobotics/unitree_robotskills#2-video-demo"
          }
        ]
      },
      {
        "id": "viewpoint-shared-skill-portability",
        "category": "硬科技与社会",
        "title": "同一张任务说明，换台机器人还能照着做吗？",
        "claim": "相同任务名称下面可以有不同的身体与程序约束。",
        "fact": "宇树为不同型号分别列出部分下棋、画画或接待场景的技能。",
        "angle": "把型号、动作范围与桌高列成测试卡，先看原片支持什么。",
        "limit": "不同型号的相同技能仍需用相同道具验证。",
        "evidence": "宇树官方技能与实机演示",
        "links": [
          {
            "label": "宇树官方技能与实机演示",
            "url": "https://github.com/unitreerobotics/unitree_robotskills#2-video-demo"
          }
        ]
      },
      {
        "id": "viewpoint-care-record-correction",
        "category": "硬科技与社会",
        "title": "养老院用机器人记日常，记错了谁来改？",
        "claim": "记录工作是否省人，取决于员工能否方便地核对和纠正。",
        "fact": "川崎在神户的试点项目明确包含生活记录。",
        "angle": "用虚构交班表演示把「喝过水」的错误记录改回来。",
        "limit": "公开材料暂未给出实际差错率和更正流程。",
        "evidence": "川崎重工试点公告",
        "links": [
          {
            "label": "川崎重工试点公告",
            "url": "https://www.khi.co.jp/pressrelease/detail/20261207_1.html"
          }
        ]
      },
      {
        "id": "viewpoint-care-permission-notification",
        "category": "硬科技与社会",
        "title": "陪护机器人一句提醒，最后要通知谁？",
        "claim": "看护效果取决于通知能否找到当班负责的人。",
        "fact": "川崎将更及时的观察和通知列为后续开发方向。",
        "angle": "画老人与机器、当班人、家属之间的消息顺序，看看谁确认接到。",
        "limit": "计划中的提醒能力以产品实证为准。",
        "evidence": "川崎重工试点公告",
        "links": [
          {
            "label": "川崎重工试点公告",
            "url": "https://www.khi.co.jp/pressrelease/detail/20261207_1.html"
          }
        ]
      },
      {
        "id": "viewpoint-simulation-charger-occlusion",
        "category": "硬科技与社会",
        "title": "仓库里一辆小车能自己回去充电，第一道实机考题该是什么？",
        "claim": "完成路线是开始，现场临时障碍与对位误差才是下一环。",
        "fact": "AMD 展示机器人在模拟仓库回充。",
        "angle": "定格模拟路线终点，展示真实仓库里停错半个车身会遇到什么。",
        "limit": "官方片段是仿真，尚无本次演示的实机通过率。",
        "evidence": "AMD 开箱与模拟仓库演示",
        "links": [
          {
            "label": "AMD 开箱与模拟仓库演示",
            "url": "https://www.youtube.com/watch?v=bthNL-A1FK4"
          },
          {
            "label": "AMD 开售说明",
            "url": "https://www.amd.com/en/blogs/2026/order-the-amd-kria-ai-robotics-developer-platform-now.html"
          }
        ]
      },
      {
        "id": "viewpoint-edge-robot-cloud-delay",
        "category": "硬科技与社会",
        "title": "机器人为什么还要在身体上装电脑？",
        "claim": "本地算力可以处理对时延、网络或数据回传敏感的任务。",
        "fact": "AMD 的开发平台把嵌入式算力与连接传感器和执行端的开发板配在一起。",
        "angle": "画出一次相机观察到电机动作的路径，比较本地与云上有哪些环节。",
        "limit": "具体延时要按设备与程序实测。",
        "evidence": "AMD 开售说明",
        "links": [
          {
            "label": "AMD 开售说明",
            "url": "https://www.amd.com/en/blogs/2026/order-the-amd-kria-ai-robotics-developer-platform-now.html"
          }
        ]
      },
      {
        "id": "viewpoint-same-city-claim-fairness",
        "category": "硬科技与社会",
        "title": "无人车说更安全，为什么首先要找同城人类司机做对照？",
        "claim": "在不同道路和时间直接比事故数会混入路况与暴露量差异。",
        "fact": "Swiss Re 公布 Waymo 运营邮编区的保险索赔对照。",
        "angle": "画一张只有两个区的地图，让观众看样本换了区会发生什么。",
        "limit": "保单与运营样本仍有选择差异，结论限于研究范围。",
        "evidence": "瑞士再保险赔案分析",
        "links": [
          {
            "label": "瑞士再保险赔案分析",
            "url": "https://www.swissre.com/reinsurance/insights/waymo-safety.html"
          }
        ]
      },
      {
        "id": "viewpoint-insurance-two-outcomes",
        "category": "硬科技与社会",
        "title": "自动驾驶少赔了，乘客应该先看哪一类赔案？",
        "claim": "财损和人伤说的是不同后果，需要分别看。",
        "fact": "Swiss Re 独立列出财产损害和人身伤害责任赔案。",
        "angle": "用维修单和医疗责任两张卡解释各自统计的是什么。",
        "limit": "赔案频率不能直接换成任何一程的安全保证。",
        "evidence": "瑞士再保险赔案分析",
        "links": [
          {
            "label": "瑞士再保险赔案分析",
            "url": "https://www.swissre.com/reinsurance/insights/waymo-safety.html"
          }
        ]
      },
      {
        "id": "viewpoint-design-data-dither",
        "category": "职场与创作",
        "title": "为什么两张同样只有四种颜色的图，一张看起来层次更多？",
        "claim": "像素布局也能表达色阶，观察距离影响效果。",
        "fact": "作者用交互网页解释抖动在三维物体上的视觉效果。",
        "angle": "把自己的灰度渐变分别硬切和做抖动，再缩小画面比较。",
        "limit": "图形细节、观看距离、屏幕尺寸都会影响感受。",
        "evidence": "三维抖动交互页",
        "links": [
          {
            "label": "三维抖动交互页",
            "url": "https://devonperoutky.com/dithering"
          }
        ]
      },
      {
        "id": "viewpoint-evidence-build-to-merge",
        "category": "职场与创作",
        "title": "AI 帮你改好代码，为什么提交时还要附复现步骤？",
        "claim": "维护者更容易审查能重放的证据。",
        "fact": "一篇研究关注合并请求中 AI 痕迹与评审结果之间的关系。",
        "angle": "拿相同修复做两份说明，随机给同事看后记录审查耗时。",
        "limit": "小样本只能检验一次说明差异。",
        "evidence": "作者预印本",
        "links": [
          {
            "label": "作者预印本",
            "url": "https://arxiv.org/abs/2612.00544"
          }
        ]
      },
      {
        "id": "viewpoint-photo-moment-search-sound",
        "category": "职场与创作",
        "title": "视频搜索只看画面时，最容易漏掉什么？",
        "claim": "声音能标出画面里相似的两个时刻。",
        "fact": "微信视觉团队发布能表示音频、视频和文本的向量模型。",
        "angle": "拍同样画面各两遍，其中一段响了铃，试用声音描述查找。",
        "limit": "该用例需要适合的模型配置和检索索引。",
        "evidence": "微信视觉团队仓库",
        "links": [
          {
            "label": "微信视觉团队仓库",
            "url": "https://github.com/Tencent/WeMM-Embedding"
          }
        ]
      },
      {
        "id": "viewpoint-audit-reads-vs-answer",
        "category": "公司与组织",
        "title": "公司日志能记下谁用了 AI，那能证明答案来自哪份文件吗？",
        "claim": "管理审计和答案证据链回答的是不同的问题。",
        "fact": "Google Workspace 的 Gemini Notebook 管理控制台公布审计与用量变化。",
        "angle": "展示一条示例日志和一段回答出处，问出事时各找哪一份。",
        "limit": "各账户日志字段不同，逐项以管理员文档为准。",
        "evidence": "Google Workspace 审计更新归档",
        "links": [
          {
            "label": "Google Workspace 审计更新归档",
            "url": "https://workspaceupdates.googleblog.com/2026/12/"
          }
        ]
      },
      {
        "id": "viewpoint-admin-switch-model",
        "category": "公司与组织",
        "title": "一家平台能开三家模型，为什么采购还要问数据流向？",
        "claim": "前端入口统一以后，模型、接入控制和数据处理范围仍需要分别确认。",
        "fact": "Google 公布企业管理员可开通选定的外部模型。",
        "angle": "把同一份样稿的连接、模型和权限画成三层，问谁能关哪一个开关。",
        "limit": "企业不同合同和地区可能有差异。",
        "evidence": "Google 企业助理公告",
        "links": [
          {
            "label": "Google 企业助理公告",
            "url": "https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/"
          }
        ]
      },
      {
        "id": "viewpoint-follow-up-source-notebook",
        "category": "学习与生活",
        "title": "第二次问自己的资料库，有没有办法看出它学到了什么？",
        "claim": "把新材料写进源目录并留下版本，才能区分进步和碰巧答对。",
        "fact": "Google 有自动加入来源的功能，Karpathy 则公开了原材料和整理稿分开的做法。",
        "angle": "同一问题先问一次，再加一张更新通知，要求说出是哪份新材料改变了答案。",
        "limit": "简单例子展示证据变化，不能代表长期记忆能力。",
        "evidence": "Karpathy 公开方法原文",
        "links": [
          {
            "label": "Karpathy 公开方法原文",
            "url": "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f"
          },
          {
            "label": "Google Notebook 来源录入文档",
            "url": "https://workspaceupdates.googleblog.com/2026/08/automatically-add-sources-to-your-Gemini-Notebooks-in-Workspace-Studio.html"
          }
        ]
      },
      {
        "id": "viewpoint-astra-clip-time-index",
        "category": "AI 实用技巧",
        "title": "在 Astra 里问一段短片的声音发生在第几秒",
        "claim": "先用你知道答案的短片建立对照。",
        "fact": "GPT-6.3 Astra 在受支持的 ChatGPT 和 Codex 账户逐步开放音视频理解。",
        "angle": "先播一段自录的拍手，再让它引用时间。",
        "limit": "账号和版本得到该功能后再试。",
        "evidence": "OpenAI 发布与互动样片",
        "links": [
          {
            "label": "OpenAI 发布与互动样片",
            "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
          }
        ],
        "tryIt": "上传自己的十秒视频，在第六秒拍手，问事件和时间戳，然后回播放器核。"
      },
      {
        "id": "viewpoint-synthid-own-exports",
        "category": "AI 实用技巧",
        "title": "同一张图片保存成原文件和截图，各查一次来源凭证",
        "claim": "先知道转发过程会给材料留下什么。",
        "fact": "SynthID Detector 可以检查受支持的水印和 C2PA 凭证。",
        "angle": "把两份文件并排录屏，先报出它们的真实出处。",
        "limit": "工具覆盖取决于格式和来源。",
        "evidence": "Google SynthID 发布说明",
        "links": [
          {
            "label": "Google SynthID 发布说明",
            "url": "https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/"
          }
        ],
        "tryIt": "拿自己生成并保存的原图与自己的截图，分别上传并记录两项结果。"
      },
      {
        "id": "viewpoint-speaker-view-handoff",
        "category": "AI 实用技巧",
        "title": "AI 网页 PPT 交给别人前，打开一次演讲者视图",
        "claim": "确定台上看得见需要的提示。",
        "fact": "歸藏的 PPT Skill 更新了演讲者视图。",
        "angle": "并排录观众画面和讲者备注。",
        "limit": "按仓库当前说明验证你的模板和浏览器。",
        "evidence": "歸藏演讲者视图更新",
        "links": [
          {
            "label": "歸藏演讲者视图更新",
            "url": "https://www.guizang.ai/articles/ppt-skill-presenter-view"
          },
          {
            "label": "歸藏官方仓库",
            "url": "https://github.com/op7418/guizang-ppt-skill"
          }
        ],
        "tryIt": "打开仓库样例的演讲者视图，跳到中间某页，检查这一页能否看见提示和下一步。"
      },
      {
        "id": "viewpoint-gemini-transcribe-names",
        "category": "AI 实用技巧",
        "title": "转录费劲的会议前，先用专名录一段样音",
        "claim": "可以提前发现音频设备与人名识别的常见错误。",
        "fact": "Google 说明转写模式和说话人功能具有不同音频限制。",
        "angle": "人名写在卡片上，先读出来，再核字幕。",
        "limit": "仅使用自己可公开的录音。",
        "evidence": "Google Cloud 转写参数",
        "links": [
          {
            "label": "Google Cloud 转写参数",
            "url": "https://docs.cloud.google.com/gemini/platform/models/gemini/transcribe-1"
          }
        ],
        "tryIt": "在支持 Gemini Transcribe 的工具里放一段含两个虚构人名和三个数字的短录音，用时间戳逐句回听。"
      },
      {
        "id": "viewpoint-notes-three-provenance-tags",
        "category": "AI 实用技巧",
        "title": "把 AI 笔记里的结论加上原文件名",
        "claim": "把能验证的来源留给下一个读者。",
        "fact": "Karpathy 的文本提案将原资料和整理稿分开管理。",
        "angle": "故意把整理稿中的日期写错，再走回原材料。",
        "limit": "这是可在任意纯文本目录里做的手工验收。",
        "evidence": "Karpathy 公开方法原文",
        "links": [
          {
            "label": "Karpathy 公开方法原文",
            "url": "https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f"
          }
        ],
        "tryIt": "建 raw 与 wiki 两个目录，给一段笔记附一个实际文件名和段落号，换一个窗口重新核对。"
      }
    ]
  },
  {
    "date": "2026-12-11",
    "summary": "本期 30 条观点、5 条实用技巧。三条历史图文有单篇互动证据，来自财联社公众号和两位小红书作者；尚未筛到本期可用的微博与 X 旧图文。",
    "items": [
      {
        "id": "viewpoint-send-undo-copy",
        "category": "职场与创作",
        "evidence": "原发布方传播复盘与产品文件",
        "title": "AI 替你发错消息，撤回以后还留着什么？",
        "claim": "给 AI 放开发送之前，先用两台设备试清楚收件方看见什么、留档在哪。",
        "fact": "财联社发布的微信撤回图文聚焦发错后的可见痕迹。Claude Duet 已面向部分套餐开放，官方说明可连接工作应用并主动发现任务。",
        "angle": "同一条测试消息分别录发送端和接收端，再把「草稿、等待批准、已送达」三个画面摆在一起。",
        "limit": "用于产品演示的都是虚构消息；不同服务的撤回、保留和审批能力由各自设置决定。",
        "links": [
          {
            "label": "Anthropic 发布及开放范围",
            "url": "https://claude.com/resources/articles/claude-duet-waitlist-lifted"
          },
          {
            "label": "Anthropic 权限与隐私说明",
            "url": "https://claude.com/resources/articles/claude-duet-safety-privacy-and-security"
          },
          {
            "label": "财联社同题正文",
            "url": "https://api3.cls.cn/share/article/2448891?app=&os=CailianpressWeb&sv=838"
          }
        ],
        "precedent": {
          "platform": "公众号",
          "format": "公众号文章",
          "creator": "财联社",
          "title": "微信新功能，你可以“撤回”你的撤回了",
          "url": "https://api3.cls.cn/share/article/2448891?app=&os=CailianpressWeb&sv=838",
          "metricsUrl": "https://www.jfdaily.com/sgh/detail?id=4096671",
          "published": "2026-08-07",
          "observed": "2026-11-18",
          "metric": "阅读",
          "count": 3560000,
          "qualifier": "approximate",
          "pattern": "财联社复盘列同篇约 356 万阅读，现有正文为财联社站内同题链接，微信评论和原转发未核实。辨清自己的屏幕与对方屏幕，是文章可复用的观察手法。",
          "whyNow": "主动工作助手开始连上工作应用，可以用双设备演示撤回、提审和发出分别何时能停止。"
        }
      },
      {
        "id": "viewpoint-journal-trash-once",
        "category": "学习与生活",
        "evidence": "旧图文快照与新产品说明",
        "title": "有些话只想写下来，AI 为什么一定要帮你分析？",
        "claim": "记一笔时可先决定是留下、分析，还是结束后就处理掉。",
        "fact": "创作者 ruha 的旧图文让用户把情绪写在虚拟纸条上再处理。新一代个人工作助手在接入更多资料并保留上下文。",
        "angle": "同一句虚构日记，分屏进普通便签和有历史记录的 AI。十秒演示后把镜头切到能看见和清理的设置。",
        "limit": "这是个人使用取舍。不能用它判断情绪问题或推断所有产品的数据保留行为。",
        "links": [
          {
            "label": "小红书旧图文正文与互动快照",
            "url": "https://newmax.cc/share/xiaohongshu-software-share-top20.html"
          },
          {
            "label": "Anthropic 权限与隐私说明",
            "url": "https://claude.com/resources/articles/claude-duet-safety-privacy-and-security"
          }
        ],
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "ruha",
          "title": "上线了！可爱到上头的解压记录app🥹",
          "url": "https://www.xiaohongshu.com/explore/6942b63c000000000d03dd50",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "published": "2025-12-17",
          "observed": "2026-10-23",
          "metric": "评论",
          "count": 448,
          "pattern": "用九张图讲一次把情绪写下来再放下的操作。第三方快照另记 7,377 赞、831 分享。原评论未完整核对。",
          "whyNow": "长期记忆、跨应用代理在增加。值得在一条实际记录上对照是留档、分析，还是只完成当下动作。"
        }
      },
      {
        "id": "viewpoint-low-friction-small-task",
        "category": "学习与生活",
        "evidence": "历史图文快照与公开产品更新",
        "title": "你需要一张完美计划表，还是一个真的能做完的五分钟任务？",
        "claim": "先观察自己是否完成第一个动作，再决定要不要增加计划复杂度。",
        "fact": "香蕉皮喵的图文用画面展示把运动拆成五分钟。Anthropic 发布面向工作的主动助手，能结合已连接信息准备任务。",
        "angle": "同样五分钟，一边让 AI 生成整页安排，一边只做一个实际动作。画面记录完成情况。",
        "limit": "个人对照不能证明一般人都会改善拖延，也不能作健康干预依据。",
        "links": [
          {
            "label": "小红书旧图文正文与互动快照",
            "url": "https://newmax.cc/share/xiaohongshu-software-share-top20.html"
          },
          {
            "label": "Anthropic 发布及开放范围",
            "url": "https://claude.com/resources/articles/claude-duet-waitlist-lifted"
          }
        ],
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "香蕉皮喵",
          "title": "为低精力女孩量身定制的一款app！",
          "url": "https://www.xiaohongshu.com/explore/6aa78cde00000000260388c7",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "published": "2026-09-14",
          "observed": "2026-10-23",
          "metric": "收藏",
          "count": 3900,
          "pattern": "用五张截图具体展示极小的行动。第三方快照另记 8,647 赞与 59 评论。原评论区未完整核对。",
          "whyNow": "主动式代理上新后，正好拆开可执行的第一步与自动生成的完整规划，拍一个可复测的开工对照。"
        }
      },
      {
        "id": "viewpoint-time-agent-review-overhead",
        "category": "职场与创作",
        "evidence": "产品公告与权限说明",
        "title": "AI 跑了一晚，第二天先算你验收了几分钟",
        "claim": "主动代理的总成本包括发起、等待、查错和接受或拒绝后从头补做。",
        "fact": "Claude Duet 独立应用可以主动察看连接工具并接任务。",
        "angle": "晚上交同一份简报，早晨先打开操作历史，计人工查错和定稿两个时间。",
        "limit": "账户资格和连接的应用不同，样例使用虚构数据。",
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
        "id": "viewpoint-one-calendar-notification",
        "category": "学习与生活",
        "evidence": "官方产品说明",
        "title": "助理每隔一会儿就来问你，算不算又多了一份工作？",
        "claim": "把提醒留给需要决策的节点，重复报告可以等到同一个窗口再看。",
        "fact": "Claude Duet 新版本面向一批用户提供主动工作和提醒。",
        "angle": "设置两个同样的日程，一次每个状态都通知，一次只在冲突时提醒，比较打断次数。",
        "limit": "该题可用真实人的小样演示。通知习惯的判断要留给观众。",
        "links": [
          {
            "label": "Anthropic 发布及开放范围",
            "url": "https://claude.com/resources/articles/claude-duet-waitlist-lifted"
          }
        ]
      },
      {
        "id": "viewpoint-ai-asks-what-users-want",
        "category": "学习与生活",
        "evidence": "公开访谈与招募说明",
        "title": "问了 49 万人想要什么 AI，第一反应该是问他们怎么来的",
        "claim": "样本大让小群体更有机会被听见，但样本招募仍会影响结果。",
        "fact": "Anthropic 公开 490,074 名参与者的自愿访谈并说明使用条件。",
        "angle": "用两张照片给观众选，一张是随机问路人，一张是请现有应用用户聊，讨论为什么结果可能不一样。",
        "limit": "这批结果不能按一般人口代表性问卷解读。",
        "links": [
          {
            "label": "Anthropic 访谈结果",
            "url": "https://institute.anthropic.com/your-thoughts-on-ai/"
          },
          {
            "label": "Anthropic 招募说明",
            "url": "https://www.anthropic.com/research/your-thoughts-on-ai"
          }
        ]
      },
      {
        "id": "viewpoint-ai-independent-assistant-accountability",
        "category": "公司与组织",
        "evidence": "厂商资料及团队功能说明",
        "title": "公司给每人一个 AI 助理，出了问题先找谁？",
        "claim": "把谁可以接邮箱、谁能对外操作、谁能查日志写成三条分工，避免责任落空。",
        "fact": "Claude Duet 开放于部分付费套餐并可继承已连接应用与权限。",
        "angle": "拿审批前的测试邮件举例，给员工、管理员、服务商各贴一个动作。",
        "limit": "具体发信和授权规则要按企业配置与产品文档。",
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
        "id": "viewpoint-code-animation-is-editable",
        "category": "职场与创作",
        "evidence": "通义研究样片及源码",
        "title": "AI 动画能改哪一帧，取决于它到底交了什么文件",
        "claim": "要大量复用的动画应检查画面、字幕和时间轴能否单独改。",
        "fact": "Qwen-SVG 原仓库提供在浏览器渲染一体化画面和声音的例子，可回看源结构。",
        "angle": "先把 MP4 和代码文件的图标并排，再演改一句字幕和一次停顿。",
        "limit": "官方项目是研究例子。具体音色、资源兼容和浏览器设置需要验证。",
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
        "id": "viewpoint-svg-motion-file-cost",
        "category": "职场与创作",
        "evidence": "通义研究原文",
        "title": "改一秒动画到底要重做多少，才是创作者该看的成本",
        "claim": "比较生成方式时同时计第一次制作和后来三次改稿的用时。",
        "fact": "Qwen-SVG 把外观、动画、文字和音频表征放进代码文件，样片也可直接播放。",
        "angle": "录同一段十秒字幕动画，指定换台词、改颜色、调停顿三项独立要求。",
        "limit": "成熟的剪辑器也能低成本操作。对照仅限同样素材和交付要求。",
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
        "id": "viewpoint-code-file-offline-view",
        "category": "学习与生活",
        "evidence": "作者发布示例",
        "title": "网页动画打包成一个文件，为什么换台电脑就没声音？",
        "claim": "先验证本地运行和浏览器播放规则，再承诺分享出去别人能看到一样的结果。",
        "fact": "Qwen-SVG 样片依赖浏览器渲染和脚本音频解码，官方提示浏览器可能限制自动播放。",
        "angle": "同一个官方例子先静音打开再点击播放，给出桌面与手机两组观察。",
        "limit": "权限、资源加载和浏览器差异都会影响可用性。",
        "links": [
          {
            "label": "通义可观看样片和源文件",
            "url": "https://github.com/QwenLM/Qwen-SVG#one-code-file-for-visuals-text-and-sound"
          }
        ]
      },
      {
        "id": "viewpoint-smart-glasses-listener-expect",
        "category": "硬科技与社会",
        "evidence": "首发厂商和零售渠道",
        "title": "AI 眼镜戴进餐厅，谁最先知道它正在录？",
        "claim": "评估拍摄类穿戴应该同时看佩戴者操作和旁人可见的状态。",
        "fact": "Google 与三星按上市公告把摄像头与语音助手放进眼镜形态。",
        "angle": "分屏让镜头分别在眼镜内外，用同意出镜的同伴看看录像提示是否容易识别。",
        "limit": "选定实际型号，区分产品宣称、当地要求和不同照明下的观察。",
        "links": [
          {
            "label": "Google 官方眼镜资料",
            "url": "https://blog.google/innovation-and-ai/technology/xr-ar/google-intelligent-eyewear-collections-pre-order/"
          },
          {
            "label": "三星上市公告",
            "url": "https://news.samsung.com/global/samsung-announces-december-release-for-intelligent-eyewear-bringing-a-smarter-way-to-see-the-world"
          }
        ]
      },
      {
        "id": "viewpoint-glasses-phone-check-pocket",
        "category": "硬科技与社会",
        "evidence": "厂商与渠道说明",
        "title": "戴上 AI 眼镜之后，手机真能少掏几次吗？",
        "claim": "挑一个习惯动作数手机取出次数，包括配对、确认和结果回看。",
        "fact": "Google 的长戴眼镜搭载安卓 XR 与 Gemini，并公开兼容手机条件。",
        "angle": "走同一段路采购同样三样物品，数戴眼镜和用手机时各掏了几次。",
        "limit": "翻译等功能有地区与语言上限，不能推到所有国家。",
        "links": [
          {
            "label": "Google 官方眼镜资料",
            "url": "https://blog.google/innovation-and-ai/technology/xr-ar/google-intelligent-eyewear-collections-pre-order/"
          },
          {
            "label": "Warby Parker 门店体验与眼镜",
            "url": "https://www.warbyparker.com/intelligent-eyewear"
          }
        ]
      },
      {
        "id": "viewpoint-glasses-shop-optician",
        "category": "公司与组织",
        "evidence": "厂商与渠道披露",
        "title": "科技公司做眼镜，为什么还得借眼镜店的手？",
        "claim": "把戴得合适、镜片支持和售后归属算进硬件的商业能力。",
        "fact": "Google、三星分别与 Warby Parker 和 Gentle Monster 做上市产品，部分型号可在零售门店体验。",
        "angle": "从挑镜架、配镜到换货，用一条普通用户购买路径区分各方负责哪一步。",
        "limit": "要按美国和韩国的不同渠道对照，不能只从一款眼镜判断商业成效。",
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
        ]
      },
      {
        "id": "viewpoint-headset-translation-feedback",
        "category": "学习与生活",
        "evidence": "Google 官方产品披露",
        "title": "实时翻译眼镜碰上三个人抢话，还能帮上忙吗？",
        "claim": "测翻译时要看谁在说、整句是否完整和延迟，别只看一句话演示。",
        "fact": "Google 宣传眼镜支持 Gemini 的实时语音场景，相关功能按地区推出。",
        "angle": "同一句先一个人顺着讲，再让同伴在一半时插一句，看输出怎样变化。",
        "limit": "地区、噪声和口音都会改变效果。",
        "links": [
          {
            "label": "Google 官方眼镜资料",
            "url": "https://blog.google/innovation-and-ai/technology/xr-ar/google-intelligent-eyewear-collections-pre-order/"
          }
        ]
      },
      {
        "id": "viewpoint-robot-frontier-camera-vs-hand",
        "category": "硬科技与社会",
        "evidence": "当事两方公开研究",
        "title": "AI 会生成一段手在拧螺丝的视频，机械手就能照做吗？",
        "claim": "机器人验证得包括力、真实装配公差和连续任务的失败率。",
        "fact": "Black Forest Labs 与 mimic 展示把视频建模和机器人动作预测结合到实际生产任务的研发材料。",
        "angle": "把生成的一次拧螺丝放左边，右边把真实手上力与拧歪的一次切出来。",
        "limit": "公司展示的成功片段不能代表连续生产或全部零件。",
        "links": [
          {
            "label": "Black Forest Labs 机器人业务",
            "url": "https://bfl.ai/robotics"
          },
          {
            "label": "mimic 工业研究和实机示例",
            "url": "https://www.mimicrobotics.com/blog/introducing-flux-mimic"
          }
        ]
      },
      {
        "id": "viewpoint-robot-purchase-factory-check",
        "category": "公司与组织",
        "evidence": "公司公开机器人业务材料",
        "title": "生成视频公司买机器人团队，买的是哪种现场能力？",
        "claim": "工厂合作的独特价值可以从真实工位、产品数据及部署责任核实。",
        "fact": "Black Forest Labs 公开机器人方向和 mimic 业务。双方此前在实际工业任务上合作。",
        "angle": "现场分解一只夹爪从拿到零件到交付质量记录，问这几个步骤目前分别由谁掌握。",
        "limit": "实际收购整合和利润贡献需要后续运营数据。",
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
        ]
      },
      {
        "id": "viewpoint-port-tractor-robot-not-car",
        "category": "硬科技与社会",
        "evidence": "厂商认证公告",
        "title": "港口无人车拿到安全认证，对街上的无人出租车意味着什么？",
        "claim": "同一个「无人」标签下，限定地点、授权工况、接管措施与监管体系会不同。",
        "fact": "Oxa 公告指出首款取得认证的港口牵引车型号适用欧盟机械法规规定的场景。",
        "angle": "同屏摆一张港口围栏和一张城市斑马线，给两个设备画运行边界。",
        "limit": "Oxa 说明范围不代表任何其他车辆或地区同时获准。",
        "links": [
          {
            "label": "Oxa 官方认证说明",
            "url": "https://oxa.tech/news-and-insights/oxa-launches-oxa-nexsys/"
          }
        ]
      },
      {
        "id": "viewpoint-engine-part-vs-fleet",
        "category": "硬科技与社会",
        "evidence": "厂商与公开试验材料",
        "title": "发动机点着了，离一架飞机能载人还有多少步？",
        "claim": "地面点火、整机飞试、适航与商业运营各自回答不同问题。",
        "fact": "Boom 公开新发动机共享核心的地面点火，供航空与发电方向验证。",
        "angle": "第一镜给点火画面停住，逐项指出你还没看到的试验。",
        "limit": "发布的是厂商阶段性记录，后续适航与交付需独立证据。",
        "links": [
          {
            "label": "Boom 官方地面点火",
            "url": "https://boomsupersonic.com/"
          },
          {
            "label": "发动机制作公开视频",
            "url": "https://www.youtube.com/watch?v=-ieJwYq4j-o"
          }
        ]
      },
      {
        "id": "viewpoint-jet-shared-core-two-markets",
        "category": "公司与组织",
        "evidence": "公司公开产品说明",
        "title": "一家超音速飞机公司为什么也做发电机？",
        "claim": "新领域若能共享已投入的部件，也要看外部客户和验证条件是否真的重合。",
        "fact": "Boom 同时公开 Symphony 与 Superpower，强调共享核心在地面测试中的价值。",
        "angle": "画同一个核心分出两端，一端飞机、一端机房，标注两边的使用约束。",
        "limit": "可讨论工程共用和资金回收的假设，勿推断未披露的收入结构。",
        "links": [
          {
            "label": "Boom 官方地面点火",
            "url": "https://boomsupersonic.com/"
          }
        ]
      },
      {
        "id": "viewpoint-housing-economics-announcement",
        "category": "公司与组织",
        "evidence": "公司正式公告",
        "title": "科技公司说给城市投住房，市民该看承诺还是开工？",
        "claim": "将项目融资、范围、开工与真正交付的住房分开数。",
        "fact": "OpenAI 公布旧金山住房融资安排，首项计划是为非营利住房机构提供融资。",
        "angle": "三张卡标出资金、施工、入住，指出受益人的申请和交付在哪一步。",
        "limit": "公告金额是计划或融资承诺，实际覆盖需按项目跟进。",
        "links": [
          {
            "label": "OpenAI 住房融资公告",
            "url": "https://openai.com/index/investing-in-san-francisco-housing/"
          }
        ]
      },
      {
        "id": "viewpoint-handover-operating-rights",
        "category": "公司与组织",
        "evidence": "正式人事公告与当季财报",
        "title": "创始级老将交班后还在董事会，新老板怎么证明自己能拍板？",
        "claim": "经营权限可以从预算、关键人选与业务目标由谁公开负责来观察。",
        "fact": "Adobe 早先公告 Anil Chakravarthy 接任 CEO、Shantanu Narayen 继续任执行董事长。最新业绩是可观察的一次报告节点。",
        "angle": "用一条时间轴标新旧角色和财报，追一次产品资源配置的问题。",
        "limit": "正式头衔与日常权力不完全对应。执行董事长和 CEO 的具体决策范围需公开依据。",
        "links": [
          {
            "label": "Adobe 业绩公告",
            "url": "https://news.adobe.com/news/2026/12/adobe-q4fy26-financial-results"
          },
          {
            "label": "Adobe 接班人公告",
            "url": "https://news.adobe.com/news/2026/09/adobe-announces-anil-chakravarthy-to-become-president-and-ceo"
          }
        ]
      },
      {
        "id": "viewpoint-quarter-record-workload",
        "category": "公司与组织",
        "evidence": "Adobe 正式业绩发布",
        "title": "公司报出纪录收入，你怎么看 AI 产品有没有人真在续费？",
        "claim": "增长指标结合续费、已签约但未确认收入和单品付费范围读。",
        "fact": "Adobe 披露了季度与全年业绩。",
        "angle": "开场两张虚构收据对比一次试用升级和连续续费。再标财报能看到哪一级。",
        "limit": "报告本身不必单独披露某款 AI 功能的收入，不能用总数替它证明增长。",
        "links": [
          {
            "label": "Adobe 业绩公告",
            "url": "https://news.adobe.com/news/2026/12/adobe-q4fy26-financial-results"
          }
        ]
      },
      {
        "id": "viewpoint-api-accounts-model-portability",
        "category": "职场与创作",
        "evidence": "Google 官方试点文档",
        "title": "同一个模型能从七个工具调用了，你的项目能跟着走吗？",
        "claim": "换入口时至少检查历史、项目规则和验收条件三样能否再用。",
        "fact": "Google 宣布从符合条件的第三方编程工具试用部分订阅能力。",
        "angle": "把一个自己能验收的小任务从原工具移到新入口，数要重设的项目项。",
        "limit": "试点资格、工具支持和套餐限制独立于个人项目的可迁移性。",
        "links": [
          {
            "label": "Google 编程工具试点说明",
            "url": "https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/"
          }
        ]
      },
      {
        "id": "viewpoint-open-governance-vote-right",
        "category": "公司与组织",
        "evidence": "Linux 基金会公告",
        "title": "大厂捐出一个开源项目，谁还能打断它的决定？",
        "claim": "开放仓库之后，还要看谁定路线、谁审核改动、外部维护者怎么获得席位。",
        "fact": "Linux 基金会宣布筹备 Velox 基金会并介绍 Meta 贡献项目。",
        "angle": "用三张参与者牌写公司、独立贡献者和使用者，现场分一次合并权限。",
        "limit": "筹备声明不等同于全部治理条款已落定。",
        "links": [
          {
            "label": "Linux 基金会治理公告",
            "url": "https://www.linuxfoundation.org/press/linux-foundation-announces-intent-to-launch-velox-foundation"
          }
        ]
      },
      {
        "id": "viewpoint-midjourney-edit-generation-check",
        "category": "职场与创作",
        "evidence": "官方版本文档",
        "title": "出图用 V9，改一处用 V8.2，创作者怎么做版本记录？",
        "claim": "在最终交付前保存出图和编辑版本与设置，之后复现修订才容易。",
        "fact": "Midjourney 文档称 V9 成为默认，V9 图片局部编辑仍使用 V8.2 编辑模型。",
        "angle": "同一招牌画面依次记第一张版本、修改步骤和改了哪一处。",
        "limit": "实际影响取决于提示、模型设置与素材。无需预设风格一定会变。",
        "links": [
          {
            "label": "Midjourney 官方版本文档",
            "url": "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version"
          }
        ]
      },
      {
        "id": "viewpoint-vhs-style-proof-source",
        "category": "职场与创作",
        "evidence": "作者网页演示",
        "title": "明明是昨天拍的，为什么一加 VHS 滤镜就像 1998 年？",
        "claim": "真实感可以来自帧间不稳定、噪声和边缘缺陷等可观察细节。",
        "fact": "作者公开一个可模拟 VHS 信号与磨损的网页工具。",
        "angle": "用自拍前后对照先猜年代，再逐层拿掉一种效果。",
        "limit": "标明画面是今日复古处理，不暗示原始时间。",
        "links": [
          {
            "label": "VHS 网页工具作者页",
            "url": "https://www.apposite.ai/vhs/"
          }
        ]
      },
      {
        "id": "viewpoint-ascii-legible-first",
        "category": "职场与创作",
        "evidence": "作者网页演示",
        "title": "把照片变成字符动画，什么细节值得留下？",
        "claim": "优先保住让人识别对象的轮廓，再根据平台调字符密度。",
        "fact": "ASCII Studio 公开用浏览器转换图像的演示。",
        "angle": "用自己的半身照从低到高推密度，停在观众能认出表情的一帧。",
        "limit": "要确认导出规格和平台重压缩后的效果。",
        "links": [
          {
            "label": "ASCII Studio 作者网页",
            "url": "https://ascii.kushagraswami.com/"
          }
        ]
      },
      {
        "id": "viewpoint-same-voice-two-local-modes",
        "category": "硬科技与社会",
        "evidence": "作者模型报告",
        "title": "手机上的 AI 转录省的是数据上传，还是录完等字幕的时间？",
        "claim": "同一讲话要分别量开始等待、出结果、返工三段。",
        "fact": "QVAC 给出不同规格的转录模型，举例可在手机或 GPU 运行。",
        "angle": "录一条含中英专有词的虚构演讲，开两个秒表并用红框标错字。",
        "limit": "模型、语言和设备不同，暂勿推到所有本地工具。",
        "links": [
          {
            "label": "QVAC 开发者转录说明",
            "url": "https://huggingface.co/blog/qvac/transcribepsy2"
          }
        ]
      },
      {
        "id": "viewpoint-gpu-memory-explained-by-file",
        "category": "硬科技与社会",
        "evidence": "MiniMax 官方工程材料",
        "title": "把 AI 的部分缓存放进硬盘，为什么还能跑得快？",
        "claim": "成本优化应同时问总缓存放哪、每次读取哪部分和显卡需保留什么。",
        "fact": "MiniMax 的 MFlashKV 将部分缓存移到 SSD，在特定模型和架构下公布结果。",
        "angle": "用一张常翻的纸和整柜旧稿说明访问频率，再让观众看对应的实验条件。",
        "limit": "仅以厂商披露的测试设置为例，无法推断普通电脑换硬盘就提速。",
        "links": [
          {
            "label": "MiniMax 工程论文与报告",
            "url": "https://www.minimax.io/blog/mflashkv-open"
          }
        ]
      },
      {
        "id": "viewpoint-show-announcement-live-ride",
        "category": "硬科技与社会",
        "evidence": "项目方公开活动日程",
        "title": "无人车先开发布会，离普通人叫到车还有几张票？",
        "claim": "公开首秀、实际开放和日常运营，需要分别找使用范围与乘客条件。",
        "fact": "HYPRLABS 发布 Roobot 线上首秀活动日程。",
        "angle": "先画第一位乘客要走的步骤，再用官方公布信息填能确认的格子。",
        "limit": "在看到许可、服务区和普通乘客入口前按预告看待。",
        "links": [
          {
            "label": "HYPRLABS Roobot 官方直播日程",
            "url": "https://luma.com/roobot-live"
          }
        ]
      },
      {
        "id": "viewpoint-duet-limit-one-connector",
        "category": "AI 实用技巧",
        "evidence": "Anthropic 设置说明",
        "title": "试 Claude Duet，先只给一份测试日历",
        "claim": "减少连接范围，方便第一轮看清主动助手何时介入。",
        "fact": "厂商称 Duet 可以复用账户中的连接应用和技能。",
        "angle": "让一个虚构会议发生时间冲突，录它怎样找到和提示。",
        "limit": "当次使用前看套餐和地区，授权范围与测试数据要可撤回。",
        "links": [
          {
            "label": "Anthropic 发布及开放范围",
            "url": "https://claude.com/resources/articles/claude-duet-waitlist-lifted"
          },
          {
            "label": "Anthropic 权限与隐私说明",
            "url": "https://claude.com/resources/articles/claude-duet-safety-privacy-and-security"
          }
        ],
        "tryIt": "用测试日历写两项冲突安排，只连接这一项资料，再看 Duet 会提示什么。"
      },
      {
        "id": "viewpoint-mj-mark-edit-variant",
        "category": "AI 实用技巧",
        "evidence": "Midjourney 版本文档",
        "title": "Midjourney 改图前，先记下生成和编辑各是哪一版",
        "claim": "记录两个版本可以解释后续画风或细节差异。",
        "fact": "文档列出 V9 与 V8.2 编辑模型的组合。",
        "angle": "开场在画布旁放两个版本标签，分别在出图和局部编辑时打勾。",
        "limit": "当前版本的生成设置和编辑选项不同，按界面展示。",
        "links": [
          {
            "label": "Midjourney 官方版本文档",
            "url": "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version"
          }
        ],
        "tryIt": "复制一张自己的 V9 测试图，记下设置，只改一个字并保存编辑前后两张。"
      },
      {
        "id": "viewpoint-caption-one-line-svg",
        "category": "AI 实用技巧",
        "evidence": "通义作者样片说明",
        "title": "做字幕对照，先在自己的 SVG 文件改一行字",
        "claim": "把原件复制一份，检查改动是否仅落在想动的文字层。",
        "fact": "Qwen-SVG 的官方案例同时提供浏览器样片和源码。",
        "angle": "先播放原文件，再播放只改一行的副本。",
        "limit": "如浏览器挡住声音，按示例说明点击允播。素材用途遵循作者授权。",
        "links": [
          {
            "label": "通义可观看样片和源文件",
            "url": "https://github.com/QwenLM/Qwen-SVG#one-code-file-for-visuals-text-and-sound"
          }
        ],
        "tryIt": "用自己有权使用的 SVG 副本改一行字幕，保存后重新打开并检查画面。"
      },
      {
        "id": "viewpoint-test-release-with-one-robot",
        "category": "AI 实用技巧",
        "evidence": "LeRobot 官方版本页",
        "title": "更新机器人项目，先重放一条录好的仿真动作",
        "claim": "固定输入便于判断变化出现在哪一步。",
        "fact": "LeRobot 的版本页跟踪功能改动与版本号。",
        "angle": "用已保存的仿真记录跑一遍，给输出标注时间与版本。",
        "limit": "仿真验证不能直接代表真实设备工作。",
        "links": [
          {
            "label": "LeRobot 版本说明",
            "url": "https://github.com/huggingface/lerobot/releases/tag/v0.7.1"
          }
        ],
        "tryIt": "在仿真中把同一条现有轨迹分别用原环境和新版本重放，记录错误和帧。"
      },
      {
        "id": "viewpoint-export-plan-two-file-types",
        "category": "AI 实用技巧",
        "evidence": "Canva 产品帮助",
        "title": "要给同事继续改，提前问他要可编辑文件还是成图",
        "claim": "同样的画面交给后续做法不同的同事，需要不同格式。",
        "fact": "Canva 说明助手生成的内容可以继续在编辑器处理。",
        "angle": "同一海报交付共编链接和一张图，分别模拟改活动时间。",
        "limit": "方案与协作者权限和格式支持有关。",
        "links": [
          {
            "label": "Canva 项目编辑帮助",
            "url": "https://www.canva.com/help/using-cora/"
          }
        ],
        "tryIt": "在测试项目用同一张海报分享编辑副本和导出图，让同事各改一次时间。"
      }
    ]
  },
  {
    "date": "2026-12-10",
    "summary": "今天有 30 条观点与 5 条实用技巧。三条历史参照可回查到单帖互动，其中小红书两条、X 一条。暂未核到适合本期的公众号和微博旧爆款单篇数据。",
    "items": [
      {
        "id": "viewpoint-design-playable-joints",
        "category": "职场与创作",
        "evidence": "作者公开图文及厂商发布",
        "title": "AI 做 3D 游戏时，哪些模型动起来才露馅？",
        "claim": "第一遍评估模型时就做动作测试。手指、肘弯和膝盖比一张漂亮转台图更容易暴露问题。",
        "fact": "Sac 的长文写到把生成资产送入 Blender 与 Unity。混元 12 月 9 日发布的新工具宣称能由图片或高模生成四边面低模。",
        "angle": "拿自己做的角色转低模，录同一个抬手动作。放大肘弯，再给观众看线框。",
        "limit": "工具宣称的四边面和生成速度不能证明角色已经适合绑定和动画。",
        "links": [
          {
            "label": "混元官方发布帖",
            "url": "https://x.com/TencentHunyuan/status/2130603359417541069"
          }
        ],
        "precedent": {
          "platform": "X",
          "format": "文字观点",
          "creator": "Sac (@Saccc_c)",
          "title": "手把手教你用 Opus 5.5 / Astra + Tripo 制作 3D 游戏",
          "url": "https://x.com/Saccc_c/status/2110694725640474759",
          "readingUrl": "https://robot.agientry.com/en/articles/little-prince-3d-game-opus-astra-tripo",
          "metricsUrl": "https://api.fxtwitter.com/status/2110694725640474759",
          "published": "2026-10-15",
          "observed": "2026-12-10",
          "metric": "评论",
          "count": 375,
          "pattern": "把完整的图文制作流程拆为模型、场景、绑定与动画，最值得借的是用成片回查每一步。第三方公开快照同时显示 5,125 赞。评论内容未完整读取。",
          "whyNow": "混元新的自动拓扑让生成更快，今天可用自己的角色实测动作有没有变形。"
        }
      },
      {
        "id": "viewpoint-one-inbox-review",
        "category": "学习与生活",
        "evidence": "作者公开图文及产品说明",
        "title": "日记、待办和灵感放一个地方，一周后还能找到吗？",
        "claim": "收件箱减少的是记下来的阻力。能否找回并付诸行动，要另做一次复盘。",
        "fact": "独立开发者 llkkxx 用一篇图文拆解自己从多个记录工具切到同一入口的过程。Gemini Notebook 已支持把笔记与来源放在一起，并可把资料做成互动页。",
        "angle": "拍自己的一周，把一条真实但不敏感的待办、一个灵感、一份资料放进同一个笔记本。第二镜只给关键词，看能否在三十秒内找回。",
        "limit": "个人小样只能比较检索与行动成本。不要使用有隐私的原始记录。",
        "links": [
          {
            "label": "Gemini Notebook 学习工具",
            "url": "https://blog.google/innovation-and-ai/products/gemini-notebook/new-study-tools-september-2026/"
          },
          {
            "label": "Gemini Notebook 生成互动网页",
            "url": "https://blog.google/innovation-and-ai/products/gemini-notebook/interactive-sites/"
          }
        ],
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "llkkxx在创造",
          "title": "厌倦下载各种APP，我做了款全能记录APP",
          "url": "https://www.xiaohongshu.com/explore/68cb7068000000001301e8fe",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "published": "2025-09-18",
          "observed": "2026-10-23",
          "metric": "评论",
          "count": 1396,
          "pattern": "作者把自己来回切换记录应用的烦恼做成七张图。NewMax 同期记录 8,078 赞和 3,337 收藏。原帖评论区未能完整核对。",
          "whyNow": "今天的笔记本可以把手写笔记、资料和网页放进同一个流程，值得实际测试一周后能否找到并采取行动。"
        }
      },
      {
        "id": "viewpoint-avatar-focus-assistant",
        "category": "学习与生活",
        "evidence": "作者公开图文及产品说明",
        "title": "AI 桌宠真能让你开工，还是让你多玩十分钟？",
        "claim": "想提升专注，先测它能否让你真正开始一项任务。",
        "fact": "妮蔻三三的旧图文把原创角色做成桌宠，并展示番茄钟和任务对话。ChatGPT 的 Dots 等新工具也开始主动跟进任务。",
        "angle": "让同一个人先用纯计时器，再用带角色的提醒做十分钟工作。只比较从坐下到第一步实际开始的时间和中途打断次数。",
        "limit": "桌宠和 Dots 是不同类型的工具。用同一项任务的个人对照只能说明当次体验。",
        "links": [
          {
            "label": "ChatGPT Dots 官方发布",
            "url": "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/"
          }
        ],
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "妮蔻三三",
          "title": "做了一个可以把oc变成桌宠的软件！",
          "url": "https://www.xiaohongshu.com/explore/6ace05e7000000000a01e018",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "published": "2026-10-13",
          "observed": "2026-10-23",
          "metric": "评论",
          "count": 705,
          "pattern": "六张图把自设角色、番茄钟和拆任务放到同一个界面。快照另有 7,343 赞。原帖评论区未能完整核对。",
          "whyNow": "主动跟进任务的 AI 工具开始进入普通用户日常，可以比较表情、陪伴感和真实开工时间。"
        }
      },
      {
        "id": "viewpoint-org-centralizes-three-rights",
        "category": "公司与组织",
        "evidence": "记者向公司核实",
        "title": "老板亲自管 AI 后，下面还有谁敢叫停？",
        "claim": "组织变革的实质要从资源权、用人权与否决权一起看。",
        "fact": "人民财讯确认字节由梁汝波兼任大模型负责人，多个业务的产品战略、研发和算法整合。",
        "angle": "把抖音、TikTok 和大模型分别画成框，三次切镜问谁能借人、谁能拿算力、谁能按下暂停。",
        "limit": "公开可查的是人事和归口。预算权、团队发言空间与后续结果仍要找证据。",
        "links": [
          {
            "label": "人民财讯向字节核实",
            "url": "https://www.stcn.com/article/detail/4372201.html"
          },
          {
            "label": "财新记者原采",
            "url": "https://www.caixin.com/2026-12-08/102513319.html"
          }
        ]
      },
      {
        "id": "viewpoint-teach-robot-while-it-works",
        "category": "硬科技与社会",
        "evidence": "研究作者与真机演示",
        "title": "机器人做错了，人扶一下，它下一轮能学会吗？",
        "claim": "测具身学习的速度，应把接管、重置和失败时间一起算进去。",
        "fact": "斯坦福团队在九项双臂任务中，用现场人工纠正和并行训练验证方法。七项在 17 至 40 分钟内达到论文所报的较高成功率。",
        "angle": "先放倒饮料，叠上同一时间轴标出人接管和机器人独立操作的区间。",
        "limit": "实验是特定机械臂和场景的结果。少数任务使用了额外强化学习。",
        "links": [
          {
            "label": "斯坦福作者项目与演示",
            "url": "https://aneeshers.github.io/live-imitation/"
          },
          {
            "label": "研究团队论文",
            "url": "https://aneeshers.github.io/live-imitation/assets/live_imitation.pdf"
          }
        ]
      },
      {
        "id": "viewpoint-cheap-sketch-expensive-check",
        "category": "硬科技与社会",
        "evidence": "工程案例与产品公告",
        "title": "AI 能算车的风阻，为什么厂家还要把车送进风洞？",
        "claim": "低成本预测负责挑值得试的方案，昂贵验证负责挡住有真实后果的错误。",
        "fact": "马自达合作案例用仿真数据训练替代模型来预测车身气流，在参考车型数据集上比较了误差。",
        "angle": "用三张卡排出预测、数值仿真、风洞。每翻一张问它能排除哪类错误。",
        "limit": "参考模型和训练样本都有边界。合作复盘不能当作所有车型的工程认证。",
        "links": [
          {
            "label": "OpenAI 与马自达工程案例",
            "url": "https://openai.com/index/mazda-openai-automotive-design-astra/"
          }
        ]
      },
      {
        "id": "viewpoint-storefront-old-quirks",
        "category": "职场与创作",
        "evidence": "工程团队复盘",
        "title": "用 AI 重写系统，第一步为什么要把旧系统的怪脾气写下来？",
        "claim": "用户会依赖连团队都忘了的历史行为，迁移前应先把它们转成可跑的例子。",
        "fact": "Shopify 用旧渲染器的请求与响应验收 Rust 新系统，包括多币种价格等规则，逐步接入生产流量。",
        "angle": "两处界面售价不同，先让观众猜哪边对，再展示汇率和地区规则。",
        "limit": "同样的验收流程只能覆盖已观察到的场景，仍需要逐步切换和回退。",
        "links": [
          {
            "label": "Shopify 工程团队复盘",
            "url": "https://shopify.engineering/rust"
          }
        ]
      },
      {
        "id": "viewpoint-traffic-fork-replay",
        "category": "硬科技与社会",
        "evidence": "公司公开发布",
        "title": "前车突然急刹，自动驾驶怎么同时练刹车和变道？",
        "claim": "仿真最有价值时，可以从同一个起点对比两种行动的后果。",
        "fact": "文远知行的 GENESIS 2.0 按厂商披露能由同一初始场景生成多个动作分支，并模拟后续反馈。",
        "angle": "分屏让两辆虚拟车遇到同一次急刹。暂停在两种选择的分叉点。",
        "limit": "演示是公司仿真，不能代替道路安全统计或监管测试。",
        "links": [
          {
            "label": "文远知行 GENESIS 2.0 公告",
            "url": "https://ir.weride.ai/news-releases/news-release-details/weride-unveils-genesis-20-advancing-world-models-reconstructing"
          }
        ]
      },
      {
        "id": "viewpoint-audit-geography-three-addresses",
        "category": "公司与组织",
        "evidence": "上市公司正式披露",
        "title": "一块芯片卖到哪里，财报里可能有三种地址",
        "claim": "读地区收入至少要分清开票、直接客户总部和最终交付的概念。",
        "fact": "英伟达季度披露解释过不同地理收入归属方法，直接客户所在地和最终客户、送货地可能不同。",
        "angle": "用订单快递单类比，贴上开票、经销商和收件三个地址，让观众猜哪个进了表。",
        "limit": "企业的公开汇总不能用来推断单笔交易的实际去向。",
        "links": [
          {
            "label": "NVIDIA 本季 10-Q 文件",
            "url": "https://d18rn0p25nwr6d.cloudfront.net/CIK-0001045810/5ee35d28-005e-4c9f-81b8-f84d23cec374.pdf"
          },
          {
            "label": "NVIDIA 提交 SEC 的收入表",
            "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/supplementalfinancialinfor.htm"
          }
        ]
      },
      {
        "id": "viewpoint-energy-water-boundaries",
        "category": "硬科技与社会",
        "evidence": "厂商资源估算",
        "title": "问 AI 一次耗多少水，先问你算了哪一段",
        "claim": "用水数字至少应写明任务类型、冷却用水是否包括发电、中位数还是高消耗样本。",
        "fact": "OpenAI 对典型请求和较高消耗请求分别给出对照，并把数据中心直接用水与发电环节分开。",
        "angle": "两个量杯分别代表运行场地和发电，把同一个传言数字放进其中一个杯再问遗漏了什么。",
        "limit": "估算由厂商发布，模型、查询长度、机房和发电结构都会改变结论。",
        "links": [
          {
            "label": "OpenAI 资源估算",
            "url": "https://openai.com/index/how-much-water-and-electricity-does-ai-use/"
          }
        ]
      },
      {
        "id": "viewpoint-retro-photo-match-map",
        "category": "硬科技与社会",
        "evidence": "地图厂商公开案例",
        "title": "一张旧照片在今天还能找到原来的站位吗？",
        "claim": "检验空间 AI 应问它能否对齐位置，还要问下一张相似照片会不会串地标。",
        "fact": "Niantic Spatial 的 Vega 展示用根据现代资料生成的地图定位历史照片。",
        "angle": "找一张有公开许可的老街照片，把老照片与现代画面对齐，标出三处稳定参照物。",
        "limit": "发布方演示是经过挑选的样例。重复楼面、拆迁或视角变化都可能误导。",
        "links": [
          {
            "label": "Niantic Spatial 定位案例",
            "url": "https://nianticspatial.com/blog/vega-localization"
          }
        ]
      },
      {
        "id": "viewpoint-public-data-second-discovery",
        "category": "学习与生活",
        "evidence": "研究人员公开复盘",
        "title": "旧资料还有新发现，普通人能学哪一个做法？",
        "claim": "重复查公开资料前，先明确过去为什么没看见要找的现象。",
        "fact": "研究人员借助 Claude 在 TESS 公开图像中筛查候选天体，MIT 团队在并行研究中也找到它。",
        "angle": "用固定星点和移动亮点做一张简单演示，逐步叠加不同日期的图。",
        "limit": "入选是候选体，仍需独立观测与研究确认。",
        "links": [
          {
            "label": "Anthropic 研究复盘",
            "url": "https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data"
          }
        ]
      },
      {
        "id": "viewpoint-large-context-zoom",
        "category": "硬科技与社会",
        "evidence": "NASA 原始图像",
        "title": "望远镜照片应该先放大，还是先把镜头拉远？",
        "claim": "广角提供邻近环境，细节提供对象内部结构。两者解决不同的观察问题。",
        "fact": "NASA 公开罗曼望远镜首批图像，介绍在大视野下获取全局与细节的能力。",
        "angle": "先展示一处很小的星云细节，连续缩小到宽幅全图，请观众判断位置。",
        "limit": "举例用 NASA 给出的曝光和拼接条件，避免把不同设备承担的任务做粗略倍数对比。",
        "links": [
          {
            "label": "NASA 首批图像公告",
            "url": "https://www.nasa.gov/news-release/nasa-releases-first-images-from-nancy-grace-roman-space-telescope/"
          }
        ]
      },
      {
        "id": "viewpoint-visual-suite-handoff",
        "category": "职场与创作",
        "evidence": "产品公告与帮助文档",
        "title": "AI 做完一套活动物料，改一次时间要改几处？",
        "claim": "交付最重要的成本在修改和多人协作发生时才显出来。",
        "fact": "Canva Cora 宣称可以生成整套可编辑项目，功能正在渐进推送。",
        "angle": "用同一份活动时间制作海报与社媒图，再临时改期，记录需要修改的页面和操作。",
        "limit": "可编辑范围和不同元素能否联动需要实测，账号可用性也有差异。",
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
        "id": "viewpoint-shared-app-two-audiences",
        "category": "公司与组织",
        "evidence": "产品官方说明",
        "title": "公司内部的 AI 小工具，谁能决定让所有人都看到？",
        "claim": "内部分享入口越方便，越需要知道发布、撤下与打理敏感数据的人是谁。",
        "fact": "Claude Explore 在组织场景区分作者、管理员和精选作品的角色，不同套餐默认设置不同。",
        "angle": "用制作人、同事、管理员三个名字标在屏幕，演一遍谁发现、谁复制、谁撤下。",
        "limit": "演示前确认组织配置、区域及内容分享范围。",
        "links": [
          {
            "label": "Claude Explore 发布",
            "url": "https://claude.com/resources/articles/explore-artifacts"
          }
        ]
      },
      {
        "id": "viewpoint-training-deployment-cost",
        "category": "硬科技与社会",
        "evidence": "大学研究报道",
        "title": "模型训练贵一点，有没有可能用起来便宜很多？",
        "claim": "比较技术路线要算部署后使用多少次以及每次要付的资源费。",
        "fact": "MIT 介绍研究人员探索在尽量保持训练可行的条件下提高部署效率。",
        "angle": "画两张账单：造出来花多少，每运行一千次还要花多少。用论文一个设置解释拐点。",
        "limit": "具体结论受架构、硬件和模型负载影响。",
        "links": [
          {
            "label": "深度学习部署研究",
            "url": "https://news.mit.edu/2026/designing-deep-learning-models-require-less-memory-power-when-deployed-1209"
          }
        ]
      },
      {
        "id": "viewpoint-verbatim-before-clean",
        "category": "职场与创作",
        "evidence": "模型官方说明",
        "title": "做口播字幕，为什么先留一份带口误的原稿？",
        "claim": "逐字稿可以保住现场断句和推理痕迹，清洁稿更适合阅读。两份分开更好复核。",
        "fact": "Cohere 的转录接口把逐字和清洁转录做成可选模式。",
        "angle": "自己录一段有改口和停顿的口播，同时跑两份，圈出哪一个词被整理掉了。",
        "limit": "注意支持语言和界面是否开放对应选项。高风险引用回原音。",
        "links": [
          {
            "label": "Cohere 官方转录说明",
            "url": "https://docs.cohere.com/v2/changelog/transcribe-2"
          }
        ]
      },
      {
        "id": "viewpoint-compute-ceo-approval-boundary",
        "category": "公司与组织",
        "evidence": "公司原文与研究复盘",
        "title": "AI 快到等不及开会时，哪件事必须停下找人？",
        "claim": "把团队会议改成少量明确的暂停条件，会让自动化的责任更清楚。",
        "fact": "微软 Brad Smith 提倡赋权政府延迟过于危险模型的发布。Dify 则展示团队工作流内的审批入口。",
        "angle": "举工单发出、对外发布、影响资金三个动作，给不同审批条件。",
        "limit": "软件团队审批和公共监管是不同层级。只比较谁能暂停、根据什么证据以及谁承担后果。",
        "links": [
          {
            "label": "微软 Brad Smith 原文",
            "url": "https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/"
          },
          {
            "label": "Dify 审批及追踪更新",
            "url": "https://dify.ai/zh/blog/smoother-approvals-clearer-visibility"
          }
        ]
      },
      {
        "id": "viewpoint-visibility-source-first",
        "category": "职场与创作",
        "evidence": "作者实测",
        "title": "一张数据表贴在社交平台上，观众能点进去查行吗？",
        "claim": "分享结论时也给出可查询数据，可以把争论从立场变回例子。",
        "fact": "Simon Willison 演示通过 dbshare.town 发布公开 SQLite，并在浏览器直接查询记录。",
        "angle": "先放一条关于中央公园松鼠颜色的判断，再从公开表查询支持它的条目。",
        "limit": "只上传公开或可授权的表格，原始数据字段的定义需要保留。",
        "links": [
          {
            "label": "Simon Willison 数据库分享实录",
            "url": "https://simonwillison.net/2026/Dec/9/dbshare-town/"
          }
        ]
      },
      {
        "id": "viewpoint-small-computer-two-tests",
        "category": "硬科技与社会",
        "evidence": "硬件原厂教程",
        "title": "树莓派上跑得动 AI，对家里真的有用吗？",
        "claim": "值不值得部署，既要看离线是否有用，也要算等待、功耗和维护。",
        "fact": "树莓派官网发布本地语言模型项目教程，同时为树莓派 5 提供内存休眠预览。",
        "angle": "关网后处理一份短文本，计时并切到功率计。再测从休眠到可响应的时间。",
        "limit": "量化大小、硬件和散热都影响结果，和云端模型不能直接按名字比较。",
        "links": [
          {
            "label": "树莓派本地模型教程",
            "url": "https://www.raspberrypi.com/news/run-a-local-llm-ai-projects-with-raspberry-pi/"
          },
          {
            "label": "树莓派休眠说明",
            "url": "https://www.raspberrypi.com/news/suspend-to-ram-comes-to-raspberry-pi-5/"
          }
        ]
      },
      {
        "id": "viewpoint-finance-uncertainty-disclosure",
        "category": "公司与组织",
        "evidence": "财务报告及记者核查",
        "title": "公司说可能被罚，普通投资人该先找哪一栏？",
        "claim": "阅读风险披露时，把已计提、尚难估计和是何机构在调查分开。",
        "fact": "英伟达补交季度报告，并公开说明某些交付的合规审查及可能承担的后果。",
        "angle": "把三行来自报告的不同动词标出来，解释每种表示事情走到哪一步。",
        "limit": "属企业披露的风险判断。具体处罚、金额和最终责任由后续事实决定。",
        "links": [
          {
            "label": "NVIDIA 本季 10-Q 文件",
            "url": "https://d18rn0p25nwr6d.cloudfront.net/CIK-0001045810/5ee35d28-005e-4c9f-81b8-f84d23cec374.pdf"
          }
        ]
      },
      {
        "id": "viewpoint-dataset-vs-screen-looks-good",
        "category": "硬科技与社会",
        "evidence": "公司官方研究案例",
        "title": "地图验收为什么要故意找两条长得一样的街？",
        "claim": "系统能猜到一个熟悉地标，对高相似场景仍可能错得很自信。",
        "fact": "Vega 公开跨视角地图匹配案例，包含地面照片和其他视角的参照。",
        "angle": "两条外观相似的街只露两秒，让观众和系统分别给依据。",
        "limit": "拍摄对照建议用合法公开图和人工核查坐标。厂商案例不能代表全部地区。",
        "links": [
          {
            "label": "Niantic Spatial 定位案例",
            "url": "https://nianticspatial.com/blog/vega-localization"
          }
        ]
      },
      {
        "id": "viewpoint-autonomy-nudge",
        "category": "学习与生活",
        "evidence": "产品公告",
        "title": "AI 说得特别笃定时，用户还会去确认吗？",
        "claim": "可对照有无核查提醒时，用户愿意多走一步的程度。",
        "fact": "OpenAI 的更新说明展示产品在某些高风险对话里试图更早提示用户求助。",
        "angle": "用虚构、低风险材料展示一个通用提醒和一个带具体核查动作的提醒，再请人选择。",
        "limit": "不能从模拟测试推断真实危机干预效果。",
        "links": [
          {
            "label": "OpenAI 产品说明",
            "url": "https://openai.com/index/violence-interventions-in-chatgpt/"
          }
        ]
      },
      {
        "id": "viewpoint-maintain-workflow-update",
        "category": "职场与创作",
        "evidence": "开源项目版本",
        "title": "一个 AI 工作流用了半年，更新以后哪一步最容易坏？",
        "claim": "先留一个最小输入与预期结果，再更新工具。出错时更容易定位到插件或版本。",
        "fact": "ComfyUI 发布 0.48.0，项目以公开版本记录追踪变更。",
        "angle": "复制自己的工作流，用一张测试图，只打开一个原先依赖的自定义节点，比较前后输出。",
        "limit": "节点社区与主程序各自发布，旧配置的支持要逐项核对。",
        "links": [
          {
            "label": "ComfyUI 版本公告",
            "url": "https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.48.0"
          }
        ]
      },
      {
        "id": "viewpoint-when-to-capture-correction",
        "category": "硬科技与社会",
        "evidence": "研究作者论文与演示",
        "title": "机器人丢一块积木，人是立刻纠正还是等它做完？",
        "claim": "把纠正放到真正出现错误的那一刻，可以记录它当时面对的状态。",
        "fact": "斯坦福 Live Imitation 的方法让操作者在运行中人工接管，并同时更新正在部署的策略。",
        "angle": "用手摆积木演两种示范，一次演完整正确流程，一次在出错的那一步纠正。",
        "limit": "实验比较的是特定机械臂和训练方案，不能单独分离每项设计对结果的影响。",
        "links": [
          {
            "label": "研究团队论文",
            "url": "https://aneeshers.github.io/live-imitation/assets/live_imitation.pdf"
          }
        ]
      },
      {
        "id": "viewpoint-corporate-client-acceptance",
        "category": "公司与组织",
        "evidence": "工程团队一手复盘",
        "title": "公司让 AI 加班改系统，最后应该谁签字？",
        "claim": "上线签字要落到能够判断真实用户影响并有回退权限的负责人。",
        "fact": "Shopify 复盘记录团队用旧系统行为验证新渲染器，然后按页面和店铺逐步切换。",
        "angle": "用发错价格的虚拟店铺举例，一个人盯测试，一个人看业务影响，一个人有流量开关。",
        "limit": "公司案例只说明一种流程，责任人和上线节奏取决于行业。",
        "links": [
          {
            "label": "Shopify 工程团队复盘",
            "url": "https://shopify.engineering/rust"
          }
        ]
      },
      {
        "id": "viewpoint-practice-quiz-before-review",
        "category": "学习与生活",
        "evidence": "官方教学功能说明",
        "title": "复习前先让 AI 出三道题，会比让它总结更有用吗？",
        "claim": "在看总结之前作答，比较容易暴露自己不会的地方。",
        "fact": "NotebookLM 允许从学习资料生成可定制的测验和闪卡。",
        "angle": "读同一章，一次直接看总结，一次先做三问。一小时后按相同标准复述。",
        "limit": "个人实验可能受题目难度和练习效应影响。",
        "links": [
          {
            "label": "NotebookLM 闪卡与测验",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/notebooklm-app-quizzes-flashcards/"
          }
        ]
      },
      {
        "id": "viewpoint-change-only-requested-layer",
        "category": "职场与创作",
        "evidence": "官方编辑功能说明",
        "title": "海报改完了，怎么快速发现 AI 悄悄动了其他地方？",
        "claim": "要查局部编辑，先留原图，并固定输出尺寸后对照未授权改动。",
        "fact": "Google Flow 的更新支持把图像分成主体、文字和背景等可编辑层。",
        "angle": "把旧图和新图叠在一起快速切换，固定看四个角、字体和商标附近。",
        "limit": "不同编辑入口与账户可能提供不同能力。图像有商标时用自有素材。",
        "links": [
          {
            "label": "Google Flow 官方发布",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/"
          }
        ]
      },
      {
        "id": "viewpoint-permission-map-robotaxi",
        "category": "公司与组织",
        "evidence": "公司产品公告",
        "title": "一套自动驾驶技术上两种车，普通乘客该期待同样的事吗？",
        "claim": "先查车上有没有人负责接管、谁能改变运行地点、事故后谁处置。",
        "fact": "文远知行将同一仿真基础服务于 Robotaxi 与辅助驾驶研发，分别列出目标。",
        "angle": "把上车乘客和方向盘前的驾驶员放到画面两边，逐项标注责任。",
        "limit": "L4 运营许可和量产车驾驶辅助属于不同阶段，以当地规则和具体车型说明核实。",
        "links": [
          {
            "label": "文远知行 GENESIS 2.0 公告",
            "url": "https://ir.weride.ai/news-releases/news-release-details/weride-unveils-genesis-20-advancing-world-models-reconstructing"
          }
        ]
      },
      {
        "id": "viewpoint-ai-project-correcting-team-memory",
        "category": "公司与组织",
        "evidence": "开源作者发布",
        "title": "团队给 AI 一份共享记忆，谁来删过期规定？",
        "claim": "共享知识越能影响决策，越要有人标日期、出处和适用项目。",
        "fact": "Shmem 分享了能让团队编程智能体共享记忆的开源尝试。",
        "angle": "把同一条规则写成新旧两版，要求返回依据，让团队成员现场决定保留哪条。",
        "limit": "仓库提供软件机制，团队负责授权和内容质量，组织效果需试。",
        "links": [
          {
            "label": "Shmem 作者仓库",
            "url": "https://github.com/second-moment-ai/shmem"
          }
        ]
      },
      {
        "id": "viewpoint-notebook-select-mixed-sources",
        "category": "AI 实用技巧",
        "evidence": "官方学习工具说明",
        "title": "问笔记里的题，先只勾这一讲的资料",
        "claim": "来源选择可以帮助把题目限定在正在复习的范围。",
        "fact": "NotebookLM 的官方说明展示用所选资料制作测验。",
        "angle": "将两个无关主题放入笔记本，只选其中一个主题生成题目。",
        "limit": "按当前版本界面操作，并回看题目是否确实来自勾选的材料。",
        "links": [
          {
            "label": "NotebookLM 闪卡与测验",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/notebooklm-app-quizzes-flashcards/"
          }
        ],
        "tryIt": "NotebookLM 打开资料列表，勾选一份讲义，在 Studio 生成三道题。"
      },
      {
        "id": "viewpoint-claude-copy-demo-project",
        "category": "AI 实用技巧",
        "evidence": "官方产品说明",
        "title": "复制一个别人做的 Claude 小工具，先只改一处",
        "claim": "从一个能运行的副本开始，可以看清自己改了什么。",
        "fact": "Claude Explore 支持打开作品再据此做自己的版本。",
        "angle": "新旧两个副本并排演示，把默认输入改一项。",
        "limit": "组织范围和资格按管理面板设置。先挑无敏感数据的演示作品。",
        "links": [
          {
            "label": "Claude Explore 发布",
            "url": "https://claude.com/resources/articles/explore-artifacts"
          }
        ],
        "tryIt": "在有 Explore 权限的账号打开一个示例，复制成自己的版本，再改默认计价单位。"
      },
      {
        "id": "viewpoint-canva-revise-single-object",
        "category": "AI 实用技巧",
        "evidence": "Canva 官方帮助",
        "title": "Canva 的 AI 一次改太多？先选中你要动的对象",
        "claim": "针对同一个对象发改动，能更容易检查其他设计内容有没有跟着变。",
        "fact": "Canva 说明 Cora 可以在编辑器里进行具体修改。",
        "angle": "一个对象重复做两次，第一次只描述，第二次先点选对象。",
        "limit": "不同编辑器界面与功能上线节奏可能不同。",
        "links": [
          {
            "label": "Canva Cora 帮助中心",
            "url": "https://www.canva.com/help/using-cora/"
          }
        ],
        "tryIt": "在有 Cora 的 Canva 账号复制一张海报，选中副标题，再请它只把字号调大一档。"
      },
      {
        "id": "viewpoint-dify-preview-audit",
        "category": "AI 实用技巧",
        "evidence": "Dify 官方更新",
        "title": "AI 工作流发出去之前，加一个能让人按住的步骤",
        "claim": "让审批卡片明确展示输出与批准人，回查时更省时间。",
        "fact": "Dify 更新介绍审批可接 Slack、Teams 与 Lark。",
        "angle": "做一个会生成模拟通知的草稿，用两次预览确认批准和拒绝时各发生什么。",
        "limit": "请在测试工作空间用虚构内容，配置渠道和角色按企业权限。",
        "links": [
          {
            "label": "Dify 审批及追踪更新",
            "url": "https://dify.ai/zh/blog/smoother-approvals-clearer-visibility"
          }
        ],
        "tryIt": "在测试工作流加人工审批节点，用虚构通知分别跑一次通过和退回。"
      },
      {
        "id": "viewpoint-transcribe-switch-mode",
        "category": "AI 实用技巧",
        "evidence": "Cohere 官方接口说明",
        "title": "转录工具的逐字模式和清洁模式，可以各留一份",
        "claim": "每个版本保留不同信息，剪辑时可配合搜索音轨。",
        "fact": "Cohere 更新文档列出逐字和清洁模式。",
        "angle": "打开同一音频两栏，把口头重复和原始措辞划出不同颜色。",
        "limit": "这是 Cohere 提供的设置，其他软件的命名和行为可能不同。",
        "links": [
          {
            "label": "Cohere 官方转录说明",
            "url": "https://docs.cohere.com/v2/changelog/transcribe-2"
          }
        ],
        "tryIt": "用 Cohere 上传一段自己录的二十秒语音，逐字和清洁模式各导出一次，比较漏掉的词。"
      }
    ]
  },
  {
    "date": "2026-12-09",
    "summary": "本期补充小红书作者图文、X 文字讨论和其他作者公开用法。",
    "items": [
      {
        "id": "viewpoint-homework-without-ai",
        "category": "学习与生活",
        "evidence": "随机实验 · 高中数学",
        "title": "AI 能把作业写得更好，期末把它关掉，孩子还能答出来吗？",
        "claim": "学校和家长值得多看一次关掉 AI 后的独立作答。",
        "fact": "高中数学随机实验把有 AI 的练习与无 AI 的考试区分开。OECD 对调查的解读也强调，要观察学生怎样使用 AI；调查相关性无法回答因果。",
        "angle": "开场先拍作业上的对勾，再拍一道同类新题。画面只对照三组：直接给答案、只给提示、关掉 AI 后自己讲步骤。",
        "limit": "实验来自一所高中的数学场景。只给提示的版本在独立考试中也没有显示明确提升。",
        "links": [
          {
            "label": "OECD 对学生使用 AI 的解读",
            "url": "https://www.oecd.org/en/blogs/2026/09/pisa-findings-on-artificial-intelligence-use-reading-skills-and-learning.html"
          },
          {
            "label": "PNAS 原始实验",
            "url": "https://doi.org/10.1073/pnas.2422633122"
          },
          {
            "label": "OpenAI 学习模式说明",
            "url": "https://openai.com/index/chatgpt-study-mode/"
          }
        ],
        "precedent": {
          "platform": "公众号",
          "format": "公众号文章",
          "creator": "数字生命卡兹克",
          "title": "今年高考，我让12个顶级AI一起考了语文和数学，结果有点意外。",
          "url": "https://mp.weixin.qq.com/s/XxNGiUwXlYm1g9I-v9vaHg",
          "readingUrl": "https://k.sina.com.cn/article_7857201856_1d45362c001906ixba.html",
          "published": "2026-06-08",
          "observed": "2026-07-21",
          "metric": "阅读",
          "count": 100000,
          "qualifier": "lower-bound",
          "metricsUrl": "https://viyi.cc/docs/ip_khazix_social_media_analysis/01_wechat_content_distribution_analysis/",
          "pattern": "原文选人人都懂的高考题做 AI 能力测试。借这种实题对照，把观察对象换到学生身上，测试独立作答。",
          "whyNow": "期末可以就一道真实题做对照。OECD 的使用调查和高中数学随机实验分别讨论使用方式与独立作答，便于说明成绩要测到哪一步。"
        }
      },
      {
        "id": "viewpoint-critical-thinking-review",
        "category": "职场与创作",
        "evidence": "知识工作者调查",
        "title": "AI 可以自己每天干活后，最该学的是怎么验收",
        "claim": "把更多精力移到找证据、处理反例和承担发布判断。",
        "fact": "OpenAI 公布持续工作型助手 dots 的扩展安排。知识工作者研究也记录了生成式 AI 使用中核查、整合与监督等工作的变化。",
        "angle": "开场并排放两份同样通顺的稿。一份来源标错，一份核过。现场计时生成、回查和改错，最后展示自己日更流程里哪一步值得交给 AI。",
        "limit": "研究含自报感受。它无法直接测定长时间使用 AI 后的能力变化。",
        "links": [
          {
            "label": "OpenAI 12 月 2 日产品说明",
            "url": "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/"
          },
          {
            "label": "微软研究院 CHI 论文",
            "url": "https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/"
          }
        ],
        "precedent": {
          "platform": "公众号",
          "format": "公众号文章",
          "creator": "数字生命卡兹克",
          "title": "能用脚本就别用Agent。",
          "url": "https://mp.weixin.qq.com/s/GAZ45bXuSyk793JbnTg__g",
          "readingUrl": "https://xie.infoq.cn/article/bd1f9c3ce7aa3881ce9b0a975",
          "published": "2026-03-17",
          "observed": "2026-07-21",
          "metric": "阅读",
          "count": 100000,
          "qualifier": "lower-bound",
          "metricsUrl": "https://viyi.cc/docs/ip_khazix_social_media_analysis/01_wechat_content_distribution_analysis/",
          "pattern": "借原文直接讨论什么任务值得交给智能体的角度。把这个取舍放在日更选题，分开固定规则、异常情况和发布验收。",
          "whyNow": "OpenAI 12 月 2 日宣布扩大 Dots 覆盖，持续运行型助手更容易进入日常工作。可以现场测试自动收集与人工验收各自承担什么。"
        }
      },
      {
        "id": "viewpoint-model-card-interview",
        "category": "职场与创作",
        "evidence": "平台文档 · 模型评估",
        "title": "AI 又更新了，普通人到底值不值得升级？",
        "claim": "选工具用自己的三道题出题，模型卡用来发现需要补测的场景。",
        "fact": "OpenAI 11 月 23 日发布了新的 GPT-6.2 聊天版本；模型卡与发布说明可以帮助明确版本和能力范围，实际好不好用还要看自己的任务。",
        "angle": "开场「它宣传了五个进步，我只需要它干对三件事。」拿自己常用的表格、中文口播和有来源的问答，盲比手里已有版本和新版本。",
        "limit": "把地区、账号范围、模型版本和题目记录下来。三条自用任务只适合给出个人选择。",
        "links": [
          {
            "label": "GPT-6.2 11 月 23 日官方说明",
            "url": "https://deploymentsafety.openai.com/gpt-6-2-chatgpt"
          },
          {
            "label": "Hugging Face 模型卡文档",
            "url": "https://huggingface.co/docs/hub/model-cards"
          }
        ],
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "魚怒",
          "title": "提升幸福感的实用app合集",
          "url": "https://www.xiaohongshu.com/explore/6a44b2a7000000001603f0a4",
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "published": "2026-07-01",
          "observed": "2026-10-23",
          "metric": "点赞",
          "count": 7573,
          "pattern": "借个人清单一项配一张真实使用图的结构。把每个软件的介绍缩成一件你确实会做的事。",
          "whyNow": "新一轮聊天模型更新让读者再次选择要不要升级。借清单的场景切法，用同样的三个日常动作复测新旧工具。"
        }
      },
      {
        "id": "viewpoint-same-ai-stories",
        "category": "职场与创作",
        "evidence": "随机实验 · 短故事",
        "title": "AI 视频更容易拍顺了，为什么大家拍出来还是像同一个人？",
        "claim": "先把自己的经历和反常观察写下来，再让 AI 帮忙扩写。",
        "fact": "短故事写作实验里，参与者借助 AI 后个体评分可改善，但故事整体更相似。可灵新版本披露了更细的镜头控制，实际能否拉开创意差异可以另外测试。",
        "angle": "用自己拍的同一组素材做两个 15 秒开头。一个让 AI 自己选动作，另一个加入作者在意的物件、动作和亲历。盲给三个人看，问记住了什么。",
        "limit": "写作实验衡量的是短故事，不能直接推出视频效果。可灵开放范围和对照样本都要标清。",
        "links": [
          {
            "label": "Google Flow 12 月 8 日图层工具",
            "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-nano-banana-3/"
          },
          {
            "label": "快手三季度披露可灵新能力",
            "url": "https://ir.kuaishou.com/news-releases/news-release-details/kuaishou-technology-announces-third-quarter-2026-unaudited/"
          },
          {
            "label": "Science Advances 原文",
            "url": "https://doi.org/10.1126/sciadv.adn5290"
          }
        ],
        "precedent": {
          "platform": "小红书",
          "format": "图文笔记",
          "creator": "豆泡",
          "title": "年度爱用之拼贴和滤镜软件📷",
          "url": "https://www.xiaohongshu.com/explore/694caeb8000000001e02c409",
          "published": "2025-12-25",
          "observed": "2026-10-23",
          "metric": "收藏",
          "count": 5416,
          "metricsUrl": "https://newmax.cc/share/xiaohongshu-software-share-top20.html",
          "pattern": "这组图文用前后效果、使用场景和可查的页码讲清楚该怎么挑工具。借对照和索引思路，用自己的一套图检查生成结果有没有保住作者的选择。",
          "whyNow": "Google 12 月 8 日公布可把图像分层编辑，从滤镜前后对照推进到只改一处。可以把对象、颜色和字体逐个验一遍，再看最容易同质化的是哪一步。"
        }
      },
      {
        "id": "viewpoint-personal-prototype-support",
        "category": "职场与创作",
        "evidence": "作者经验 · 可上手",
        "title": "AI 帮你做出第一个网站后，敢叫一个陌生人来用吗？",
        "claim": "先确定工具给谁用、坏了找谁，再决定是否把演示发给更多人用。",
        "fact": "独立开发者 Simon Willison 区分了随手生成代码的玩法与需要理解和验证代码的 AI 辅助开发。",
        "angle": "开头先让一个没听过项目的人试一次。记录他第几步找不到入口，再演示如何把这个问题交回工具作者处理。",
        "limit": "作者文章是实践观点，不能据此归纳所有工具的维护成本。",
        "links": [
          {
            "label": "Arcay 今日公开试玩",
            "url": "https://arcay.ai/"
          },
          {
            "label": "Simon Willison 作者原文",
            "url": "https://simonwillison.net/2025/Mar/19/vibe-coding/"
          }
        ],
        "precedent": {
          "platform": "公众号",
          "format": "公众号文章",
          "creator": "数字生命卡兹克",
          "title": "从0到1带你速通Codex，我整理的终极保姆教程来了。",
          "url": "https://mp.weixin.qq.com/s/5kgVdLNABViv8uAnD0M6Ag",
          "readingUrl": "https://aiyqx.cc/p/10101/",
          "published": "2026-05-27",
          "observed": "2026-07-21",
          "metric": "阅读",
          "count": 100000,
          "qualifier": "lower-bound",
          "metricsUrl": "https://viyi.cc/docs/ip_khazix_social_media_analysis/01_wechat_content_distribution_analysis/",
          "pattern": "原文用上手过程与实际成果把 AI 编程讲具体。借它的成品视角，接着问第一次给别人用的时候谁会卡住。",
          "whyNow": "新公开试玩页 Arcay 把 AI 生成的游戏交给人玩。可用自己的小工具做一次陌生用户试用，把停在哪里变成可记录的事实。"
        }
      },
      {
        "id": "viewpoint-source-chat-check",
        "category": "学习与生活",
        "evidence": "产品文档 · 可上手",
        "title": "最值得学的 AI 阅读技巧，是点回原文",
        "claim": "用能跳转引用的工具读材料，把关键原句和自己的判断放在一起。",
        "fact": "Google 的 Notebook 帮助页说明对话可以引用来源的文字和图片，并可查看引文。",
        "angle": "开场「AI 说这所大学取消了考试，我点了一下引用，却发现原文说的是另一门课。」用两份带有不同适用范围的公开文件录屏。",
        "limit": "引用能定位内容，是否支持 AI 的结论仍需要逐句核对。",
        "links": [
          {
            "label": "Google 11 月交互网页功能说明",
            "url": "https://blog.google/innovation-and-ai/products/gemini-notebook/interactive-sites/"
          },
          {
            "label": "Google Notebook 引用说明",
            "url": "https://support.google.com/gemininotebook/answer/16179559"
          }
        ],
        "precedent": {
          "platform": "公众号",
          "format": "公众号文章",
          "creator": "数字生命卡兹克",
          "title": "分享一个我用了2年的深度研究Prompt，半小时帮你搞懂任何陌生领域。",
          "url": "https://mp.weixin.qq.com/s/Y_uRMYBmdLWUPnz_ac7jWA",
          "readingUrl": "https://xie.infoq.cn/article/7c59f26e723b886cec733bd15",
          "published": "2026-04-13",
          "observed": "2026-07-21",
          "metric": "阅读",
          "count": 100000,
          "qualifier": "lower-bound",
          "metricsUrl": "https://viyi.cc/docs/ip_khazix_social_media_analysis/01_wechat_content_distribution_analysis/",
          "pattern": "借原文把学习陌生领域写成可操作流程的思路。从读者熟悉的查证任务切入，演示结论怎样落回原始材料。",
          "whyNow": "Google 11 月公布把资料笔记生成交互网页的功能，生成的成品更易分享。现在值得演示的是，一句醒目的结论能否让下一位读者找到原句。"
        }
      },
      {
        "category": "AI 实用技巧",
        "id": "viewpoint-tip-ask-for-one-real-test",
        "title": "AI 说网页改好了，让它像用户一样真的点一次",
        "evidence": "Simon Willison 公开实践 · 功能验收",
        "claim": "把常见的点击路径写成一个验收动作，并要求可看到的结果。",
        "fact": "Simon Willison 分享让编码助手实际操作界面的习惯，包括查看页面和截图，以发现自动测试没覆盖的问题。",
        "tryIt": "给自己的测试页一句验收指令：「点收藏，刷新，进我的收藏看还在不在；告诉我你实际看到什么。」",
        "angle": "用一个按钮演示代码通过和用户实际能用分别要怎样验证。最重要的镜头是刷新后的状态。",
        "limit": "助手要能打开浏览器或运行预览。缺工具时记录验证缺口，用自己的浏览器补测。",
        "links": [
          {
            "label": "Simon Willison 的验收方法",
            "url": "https://simonwillison.net/guides/agentic-engineering-patterns/agentic-manual-testing/"
          }
        ],
        "precedent": {
          "platform": "X",
          "format": "文字观点",
          "creator": "Boris Cherny · @bcherny",
          "title": "Claude Code 创作者公开自己的使用方法",
          "url": "https://x.com/bcherny/status/2007179832300581177",
          "metricsUrl": "https://api.fxtwitter.com/status/2007179832300581177",
          "published": "2026-01-03",
          "observed": "2026-12-09",
          "metric": "点赞",
          "count": 54136,
          "pattern": "借用文字串里让 Claude 获得可验证结果的做法。把经验缩成一个观众可以照着走的用户动作。",
          "whyNow": "浏览器自动化已进入日常编码工具。今天可用普通网页的收藏流程重复测试，展示刷新后的实际状态。",
          "readingUrl": "https://bryanwhiting.com/ideas/how-boris-uses-claude-code/"
        }
      },
      {
        "id": "viewpoint-tip-voice-to-brief",
        "category": "AI 实用技巧",
        "evidence": "Andrej Karpathy 作者文字 · X 公开转引快照",
        "title": "想法太乱写不出提示词？先说 90 秒，让 AI 复述一遍",
        "claim": "在开始长任务前，用口述快速补足背景，再用复述确认软件听懂了什么。",
        "fact": "Karpathy 在 X 分享先语音说一遍零散想法，再让模型整理或追问的做法。作者说的是自己的使用习惯。",
        "tryIt": "录 90 秒说清打算做什么、给谁用、哪里最卡。请 AI 回三行「目标、边界、还要问我什么」，你确认完再让它执行。",
        "angle": "先放一个只有「帮我把选题工作台做好」的指令，再用同一任务的口述背景对照，让观众看两版差在哪里。",
        "limit": "90 秒是便于复现的演示时长。转录可能错听产品名和数字，由你确认关键限制。",
        "links": [
          {
            "label": "Karpathy 的公开文字帖",
            "url": "https://x.com/karpathy/status/2079610838143623371"
          }
        ],
        "precedent": {
          "platform": "X",
          "format": "文字观点",
          "creator": "Andrej Karpathy · @karpathy",
          "title": "先用语音随口讲一遍，让 AI 整理散乱的想法",
          "url": "https://x.com/karpathy/status/2079610838143623371",
          "metricsUrl": "https://api.fxtwitter.com/status/2079610838143623371",
          "published": "2026-07-22",
          "observed": "2026-12-09",
          "metric": "点赞",
          "count": 50317,
          "pattern": "借作者先口述、再确认理解的节奏，利用繁琐任务里常有的上下文缺失。",
          "whyNow": "语音输入和本地项目可以连成一段日常操作。把它写成本地项目开工前的一次复述核对，减少方向讲歪后的返工。"
        }
      },
      {
        "category": "AI 实用技巧",
        "id": "viewpoint-tip-memory-audit",
        "title": "AI 总按你以前的习惯回答？先去看看它记住了什么",
        "evidence": "ChatGPT 官方帮助 · 记忆",
        "claim": "把长期记忆当成会过期的个人设置，定期核掉失效的偏好。",
        "fact": "ChatGPT 的记忆设置可显示摘要或已保存记忆，具体入口随账户界面和工作区设置变化。",
        "tryIt": "用一句无敏感信息的偏好试验，例如「回答默认给三点」。在可用的记忆界面查看它，再把旧偏好更新为「只给两点」。",
        "angle": "第一镜给出它反复回答三点的例子，第二镜打开记忆列表，第三镜新开对话问同一个问题，检查回复有无变化。",
        "limit": "摘要可能只展示一部分信息，新对话的表现也会受其他上下文影响。清理涉及个人信息时，按官方说明检查保存记录和相应聊天。",
        "links": [
          {
            "label": "ChatGPT 记忆帮助",
            "url": "https://help.openai.com/en/articles/8590148-memory-in-chatgpt"
          }
        ]
      },
      {
        "category": "AI 实用技巧",
        "id": "viewpoint-tip-project-only-memory",
        "title": "把两个长期项目分开，让 AI 只接着聊这一摊",
        "evidence": "ChatGPT 官方帮助 · 项目",
        "claim": "用途差异大的长期任务，分别建项目并使用项目专属记忆。",
        "fact": "ChatGPT 的项目专属记忆允许聊天参考本项目里的其他聊天，它的上下文范围限于项目内；项目可用设置受账号和工作区影响。",
        "tryIt": "分别给科技稿和旅行计划建测试项目。在支持的项目设置中选择项目专属记忆；在一个项目里定下一个可辨认的中性例子，新开同项目和另一项目的聊天测试。",
        "angle": "用同一句「按上次的要求继续」做左右对照，把本项目能继承什么直接拍出来。",
        "limit": "同项目可引用上下文的能力仍依赖可用的记忆设置。需要稳定遵循的篇幅、风格和交付要求，也写进项目指令。",
        "links": [
          {
            "label": "ChatGPT 项目记忆设置",
            "url": "https://help.openai.com/en/articles/10169521-projects-in-chatgpt"
          }
        ]
      },
      {
        "category": "AI 实用技巧",
        "id": "viewpoint-tip-local-project-scope",
        "title": "让 Codex 打开电脑上的项目，第一句先指定一个文件",
        "evidence": "Codex 官方文档 · 本地项目",
        "claim": "从一个公开或可丢弃的小目录开始，把目标文件和验收动作说具体。",
        "fact": "Codex 桌面项目可关联本地文件夹，新的聊天从主目录开始。实际文件与网络访问按授权和沙箱规则执行。",
        "tryIt": "在测试项目里附加一个只有 `notes.md` 的文件夹，先问「确认当前目录，只读 notes.md，告诉我哪一行需要改标题」；确认后再要求改那一行并展示差异。",
        "angle": "左边 15 秒演示来回粘文件，右边用一个目录完成读取、改一行和看差异。",
        "limit": "授权前确认目录与执行模式。本地目录用于确定工作范围，模型服务与数据设置需要按对应产品说明另看。",
        "links": [
          {
            "label": "Codex 项目与本地文件夹",
            "url": "https://learn.chatgpt.com/docs/projects?surface=app#use-local-projects-for-folders-and-codebases"
          },
          {
            "label": "Codex 执行环境",
            "url": "https://learn.chatgpt.com/docs/environments/modes"
          }
        ]
      },
      {
        "category": "AI 实用技巧",
        "id": "viewpoint-tip-project-rules-file",
        "title": "同一句要求说过三遍，就把它写进项目规则里",
        "evidence": "Codex 官方文档 · AGENTS.md",
        "claim": "把跨聊天都有效的工作习惯写进项目根目录的 AGENTS.md。",
        "fact": "Codex 会发现适用的 AGENTS.md。官方文档分别说明了全局与项目范围，以及更具体的目录规则。",
        "tryIt": "在测试项目根目录写一条可验收的约定，例如「修改页面后先运行 node validate.mjs」，新开项目聊天，让 Codex 先复述从哪里读到这条规则。",
        "angle": "录两次新开聊天，展示一条永久写在项目文件里的约定怎样省掉重复说明。",
        "limit": "实际命令要适合该项目。规则写成常用路径、执行动作和验收条件，具体任务的临时要求仍随任务交代。",
        "links": [
          {
            "label": "Codex AGENTS.md 官方指南",
            "url": "https://learn.chatgpt.com/docs/agent-configuration/agents-md"
          }
        ]
      },
      {
        "category": "AI 实用技巧",
        "id": "viewpoint-tip-claude-memory-command",
        "title": "Claude Code 说它记住了？输入 /memory 看它存在哪",
        "evidence": "Claude Code 官方文档 · 记忆",
        "claim": "重要约定查一次实际位置，方便后面审阅和复用。",
        "fact": "Claude Code 文档区分手写的项目指令和自动记忆。`/memory` 可显示记忆与规则文件的入口，也可打开自动记忆目录。",
        "tryIt": "在测试项目输入 `/memory`，找一项项目规则和一条测试用偏好，核对它们各属于哪个文件。",
        "angle": "第一镜是「已记住」提示，第二镜直接打开 `/memory`，对照手写项目规则和 Claude 自己记录的经验。",
        "limit": "命令适用于 Claude Code。文件入口与自动记忆是否启用会随环境或设置变化。",
        "links": [
          {
            "label": "Claude Code 的项目记忆指南",
            "url": "https://code.claude.com/docs/en/memory#view-and-edit-with-memory"
          }
        ]
      },
      {
        "category": "AI 实用技巧",
        "id": "viewpoint-tip-notebook-source-freshness",
        "title": "原文更新后，先确认 AI 手里读的是哪一版",
        "evidence": "Google 官方帮助 · 资料同步",
        "claim": "做政策、价格或流程整理时，把来源版本的检查放在追问之前。",
        "fact": "Gemini Notebook 对从 Google Drive 导入的源支持自动更新，也提供手动同步入口；来源类型不同，更新机制会有差别。",
        "tryIt": "在自己的 Google 文档写「版本 A」，作为 Drive 来源导入。改成「版本 B」后重新打开笔记、点回引用。需要时打开来源并选择与 Google Drive 同步。",
        "angle": "一个回答说 A、另一个说 B。现场点引用、确认来源类型和版本，观众能看出差异发生在哪一步。",
        "limit": "可用入口以 Google 当前支持的来源类型和账号为准。手动上传的文件更新时，核对该来源是否需要重新提交。",
        "links": [
          {
            "label": "Gemini Notebook 添加与更新来源",
            "url": "https://support.google.com/gemininotebook/answer/16215270"
          }
        ]
      },
      {
        "category": "AI 实用技巧",
        "id": "viewpoint-tip-three-line-handoff",
        "title": "AI 聊天快结束时，留三行交接，下次开新聊天也能继续",
        "evidence": "Anthropic 工程实践 · 会话交接",
        "claim": "把只对当前任务有用的进度落到一份能读回的交接笔记。",
        "fact": "Anthropic 的工程实践用进度文件和版本记录，把一段工作的状态带到接下来的会话。",
        "tryIt": "让助手在项目里留三行：刚做了什么及文件位置、亲自核过什么、下一步先做哪件事。下次开新聊天先读这份笔记。",
        "angle": "让一段长对话和一份三行交接分别接同一个任务，比较谁能更快指出下一步和已验证的事实。",
        "limit": "最好写能定位的文件名和核查结果。交接里写的是线索与状态，接手时可以再验证。",
        "links": [
          {
            "label": "Anthropic 长任务实践原文",
            "url": "https://www.anthropic.com/research/effective-harnesses-for-long-running-agents"
          }
        ]
      },
      {
        "category": "AI 实用技巧",
        "id": "viewpoint-tip-one-good-bad-example",
        "title": "让 AI 写顺嘴一点，最好给它一好一坏两句例子",
        "evidence": "Ethan Mollick 公开心得 · 示例反馈",
        "claim": "抽象风格要求可以改写成一对具体样例，连同差别一起告诉助手。",
        "fact": "Ethan Mollick 在提示实践文章里建议用好坏回应的示例帮助模型理解要求，并用反馈逐轮调整。",
        "tryIt": "给一条自己写的好例子和一条太抽象的反例，只指出一个差别，例如「第一句先说我刚遇到了什么」。拿同一素材分别有例子和无例子各写一遍。",
        "angle": "画面并排两版 10 秒开场。请观众说哪一版听完知道发生了什么，再揭晓给助手的例子。",
        "limit": "例子尽量来自自己的表达，重点写明你喜欢它的哪处效果。一次对照只能说明手头素材。",
        "links": [
          {
            "label": "Ethan Mollick 的提示实践",
            "url": "https://www.oneusefulthing.org/p/getting-started-with-ai-good-enough"
          }
        ]
      },
      {
        "id": "viewpoint-github-for-everyone",
        "category": "学习与生活",
        "evidence": "官方文档 · 可上手",
        "title": "AI 都会写代码了，普通人为什么还该学会逛 GitHub？",
        "claim": "把 GitHub 当成软件和 AI 工具的说明书、版本日志与问题记录。",
        "fact": "GitHub 的 README、Releases 和 Issues 分别能查用法、版本和反馈。12 月 1 日正式上线的新版命令面板可快速搜索项目和问题。",
        "angle": "开场「短视频推荐的 AI 神器，谁发布的？是新版吗？真有人跑起来了吗？」用自己找到的一个公开项目跑一遍这三问。",
        "limit": "有些项目不发安装包，Issue 和版本日期也无法单独证明安全或好用。",
        "links": [
          {
            "label": "GitHub 12 月 1 日更新",
            "url": "https://blog.github.com/changelog/2026-12-01-a-rebuilt-command-palette-is-now-generally-available/"
          },
          {
            "label": "GitHub README 说明",
            "url": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes"
          },
          {
            "label": "GitHub Releases 说明",
            "url": "https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases"
          }
        ]
      },
      {
        "id": "viewpoint-new-hire-coaching",
        "category": "职场与创作",
        "evidence": "现场研究 · 客服",
        "title": "AI 把最简单的活做完了，新人拿什么练成老手？",
        "claim": "把 AI 当作练习和即时反馈的工具，同时给新人处理疑难问题的机会。",
        "fact": "客服现场研究观察到，较不熟练的客服接入 AI 后效率改善较大；斯坦福对劳动力趋势的跟踪提供了另一种观察维度。",
        "angle": "开场给两份应聘简历和一张工单：现在人人都能用 AI 答出来。用一道疑难工单追问，公司还给新人什么练习和复核机会？",
        "limit": "这是一家企业的客服工作，研究结果无法直接推出所有行业的培养方式。",
        "links": [
          {
            "label": "斯坦福 11 月 AI 经济指标",
            "url": "https://digitaleconomy.stanford.edu/app/uploads/2026/11/AIEI_MU_Nov26.pdf"
          },
          {
            "label": "NBER 原始研究",
            "url": "https://www.nber.org/papers/w31161"
          }
        ]
      },
      {
        "id": "viewpoint-waymo-safety-denominator",
        "category": "硬科技与社会",
        "evidence": "运营方数据 · 实际道路",
        "title": "最早天天和你打交道的机器人，可能已经在马路上了",
        "claim": "看无人车普及，值得盯住在哪些路上能长期运营，以及出问题时由谁处理。",
        "fact": "百度三季报分别披露了多地的试验或运营进度，Waymo 则单列实际运行范围、里程和与人类驾驶对照的方法。",
        "angle": "开场打开叫车地图。把深圳、迪拜、伦敦的运营和测试分别贴在地图上，再问观众「能上路」和「每天能叫到」中间差哪几步？",
        "limit": "数据来自运营方，覆盖其实际运行条件。换城市、天气或车辆系统需要另有证据。",
        "links": [
          {
            "label": "百度三季报 Apollo Go 段",
            "url": "https://ir.baidu.com/news-releases/news-release-details/baidu-announces-third-quarter-2026-results/"
          },
          {
            "label": "Waymo 安全数据与方法",
            "url": "https://waymo.com/safety/impact/"
          }
        ]
      },
      {
        "id": "viewpoint-open-weights-ai",
        "category": "职场与创作",
        "evidence": "作者仓库 · 开源定义",
        "title": "DeepSeek 把更多能力开放了，你买到的是服务，还是能带走的模型？",
        "claim": "读模型发布时，把权重、许可、复现资料和使用成本逐项看清。",
        "fact": "DeepSeek 的 R1 仓库公布权重和许可；11 月更新的 API 说明则提供联网搜索、文件输入和网页阅读等服务能力。这是不同的开放层级。",
        "angle": "开场三张卡片依次出现：能联网、能下载模型、能自己修改。现场在服务文档、模型仓库和许可证上分别找证据。",
        "limit": "不同模型、蒸馏版本和许可存在差异。评价时按具体版本和采用的定义逐项检查。",
        "links": [
          {
            "label": "DeepSeek 11 月 API 更新",
            "url": "https://api-docs.deepseek.com/updates/"
          },
          {
            "label": "DeepSeek-R1 作者仓库",
            "url": "https://github.com/deepseek-ai/DeepSeek-R1"
          },
          {
            "label": "OSI 开源 AI 定义",
            "url": "https://opensource.org/ai/open-source-ai-definition"
          }
        ]
      },
      {
        "id": "viewpoint-robot-boring-work",
        "category": "硬科技与社会",
        "evidence": "厂商披露 · 部署进度",
        "title": "变形机甲看着最酷，工厂最想买的动作可能最无聊",
        "claim": "判断能不能进工厂，要看同一项任务的成功率、节拍和异常恢复。",
        "fact": "宇树原片展示可载人的变形机甲；波士顿动力的制造任务训练中心面向具体工序和应用测试。",
        "angle": "开场先画一台机器变形，再计时比较同一搬运动作连续完成十次。把每次失败后要人介入多久写到画面上。",
        "limit": "机甲展示和训练中心披露分别说明项目进度。是否达到产线稳定运行，要看实际部署数据。",
        "links": [
          {
            "label": "波士顿动力制造任务训练中心",
            "url": "https://bostondynamics.com/news/boston-dynamics-opens-robotics-metaplant-application-center-to-train-humanoid-robots-for-manufacturing-tasks"
          },
          {
            "label": "Boston Dynamics Atlas 工业应用说明",
            "url": "https://bostondynamics.com/blog/atlas-evolution-from-research-robot-to-industrial-humanoid/"
          }
        ]
      },
      {
        "id": "viewpoint-private-ai-two-locations",
        "category": "学习与生活",
        "evidence": "官方技术文档 · 隐私",
        "title": "本地 AI 又能跑新模型了，普通人值得加钱买硬件吗？",
        "claim": "要等常用任务确实需要离线或较少上传、速度和质量也够用时，再把硬件成本算进去。",
        "fact": "Ollama 12 月 4 日发布记录加入 Qwen4-35B-A3B。苹果的公开技术文档也展示了同一类产品可能在设备端和云端采用不同处理路径。",
        "angle": "用一份自己写的带表格文档，在已有电脑本地和云端各做一次摘要。录下首个可用结果耗时、关键数字正确率和请求去了哪里。",
        "limit": "先查模型和设备要求。一次对照仅覆盖该配置和样本，不能替代同类硬件的购买测试。",
        "links": [
          {
            "label": "Ollama 12 月 4 日发布记录",
            "url": "https://github.com/ollama/ollama/releases/tag/v0.40.21"
          },
          {
            "label": "苹果 Private Cloud Compute 技术说明",
            "url": "https://security.apple.com/blog/private-cloud-compute/"
          }
        ]
      },
      {
        "id": "viewpoint-measure-ai-coding",
        "category": "职场与创作",
        "evidence": "随机试验 · 后续复盘",
        "title": "AI 十五分钟做出一个小工具，验收到能交要多久？",
        "claim": "用从接任务到复核和交付的总时间衡量收益。",
        "fact": "METR 的早期研究在熟悉成熟项目的开发者中测到耗时上升，后续研究又报告了参与选择和并行使用等测量难题。",
        "angle": "开场让计时器在第一个能打开的页面停一次，在别人能照说明用完、你能恢复一次错误后再停一次。",
        "limit": "早期试验所用工具和样本有明确时期。研究方的后续数据也难以给出通用提速倍数。",
        "links": [
          {
            "label": "OECD 12 月专题报告",
            "url": "https://www.oecd.org/en/publications/2026/12/oecd-economic-outlook-volume-2026-issue-2_a0662bef/full-report/adopting-artificial-intelligence-from-technological-promise-to-economic-gains_0eaa0e7c.html"
          },
          {
            "label": "早期试验论文",
            "url": "https://arxiv.org/abs/2507.09089"
          },
          {
            "label": "METR 后续方法说明",
            "url": "https://metr.org/blog/2026-02-24-uplift-update/"
          }
        ]
      },
      {
        "id": "viewpoint-start-a-task",
        "category": "学习与生活",
        "evidence": "行为研究 · 可做自测",
        "title": "拖着没开始？试试让 AI 只帮你做第一步",
        "claim": "让 AI 把模糊任务改成一个有触发条件、两分钟内能启动的动作。",
        "fact": "心理学里有一类「如果遇到 X，我就做 Y」的计划研究。可以借 AI 起草这类具体计划，再由自己执行和记录。",
        "angle": "开场「选题文档放了三天，你今天先让 AI 帮你写下哪两分钟？」一周拿同类任务作对照，记录从坐下到写出第一行的时间。",
        "limit": "研究评估的是行动计划方法，AI 是否帮助个人减少拖延需要另测。",
        "links": [
          {
            "label": "康斯坦茨大学列载的原始综述",
            "url": "https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes"
          }
        ]
      },
      {
        "id": "viewpoint-wechat-ai-entry",
        "category": "公司与组织",
        "evidence": "腾讯季度披露 · 2026 年 11 月",
        "title": "腾讯做 AI，为什么要看微信里的一个小入口？",
        "claim": "对于握有成熟入口的平台，判断 AI 战略要看它嵌进用户哪一段日常。",
        "fact": "腾讯在第三季度披露中同时介绍微信生态的功能进展和 AI 投入，微信 AI 助手仍在扩大灰测范围。",
        "angle": "开场「如果你想找三个月前朋友发来的链接，会再装一个 AI App 吗？」用一个搜索场景讲独立 App 与嵌在熟悉流程里的入口。",
        "limit": "灰测范围扩大只说明试验推进。实际使用频率和微信相关收入贡献需要后续数据。",
        "links": [
          {
            "label": "腾讯第三季度业绩原文",
            "url": "https://www.tencent.com/wp-content/uploads/2026/11/Tencent-Announces-2026-Third-Quarter-Results.pdf#page=1"
          },
          {
            "label": "新华网对披露的整理",
            "url": "https://www1.xinhuanet.com/tech/20261119/2de9c90cea4e406ea38469875a3b6439/c.html"
          }
        ]
      },
      {
        "id": "viewpoint-alibaba-cloud-repeat",
        "category": "公司与组织",
        "evidence": "阿里季度披露 · 2026 年 11 月",
        "title": "阿里的 AI 生意，下一步看客户会不会持续付费",
        "claim": "判断云业务的 AI 投入，要同时看经常性收入、经营利润和现金支出。",
        "fact": "阿里巴巴 2026 年 9 月季度披露把外部客户经常性收入与算力设备解决方案收入分开说明。",
        "angle": "开场「卖一台机器和让对方每个月来交电费，你会怎么给这两门生意估价？」用财报中两个收入类别解释为什么要分开看。",
        "limit": "经常性收入增长不能直接证明客户续约率，也无法单独证明全部 AI 投资已经回本。",
        "links": [
          {
            "label": "阿里巴巴季度业绩原文",
            "url": "https://home.alibabagroup.com/zh-HK/document-2060147792046718976"
          }
        ]
      },
      {
        "id": "viewpoint-ai-task-map",
        "category": "职场与创作",
        "evidence": "现场实验 · 咨询任务",
        "title": "同一个 AI，一道题像专家，另一道题为什么拖后腿？",
        "claim": "先给岗位里的具体任务做测试，再决定交给 AI 哪一步。",
        "fact": "哈佛商学院分享的咨询顾问现场实验区分了 AI 能力范围内和范围外的任务，两类任务的结果不同。",
        "angle": "开场给观众看两个外观相近的活。一个是整理材料，一个是判断材料里的矛盾；让 AI 分别作答，再用同一份底稿验收。",
        "limit": "结论来自特定任务与模型。新的工具和工作流程需要重做测试。",
        "links": [
          {
            "label": "哈佛商学院研究项目",
            "url": "https://aiinstitute.hbs.edu/navigating-the-jagged-technological-frontier/"
          }
        ]
      },
      {
        "id": "viewpoint-image-receipt",
        "category": "硬科技与社会",
        "evidence": "公开标准 · 媒体溯源",
        "title": "照片也有来历凭证了，它到底能证明什么？",
        "claim": "用内容凭证核对来源和编辑记录，再独立核对照片里的主张。",
        "fact": "C2PA 介绍了可签名的内容凭证及其可验证的来源信息，也解释了凭证缺失或被剥离的情况。",
        "angle": "开场拍一张自己有权使用的照片，为它写下拍摄场景和剪裁步骤，再拿同一张图配一个错误地点，讲清两类核查。",
        "limit": "有凭证也不能单靠凭证确认照片里的事件真相。没有凭证时还需看上下文。",
        "links": [
          {
            "label": "C2PA 官方问答",
            "url": "https://c2pa.org/faqs/"
          }
        ]
      },
      {
        "id": "viewpoint-search-with-no-clicks",
        "category": "公司与组织",
        "evidence": "浏览记录研究 · 美国样本",
        "title": "AI 把答案放在搜索页，原创作者靠什么被记住？",
        "claim": "搜索摘要前置后，平台给原作者的可见入口值得作为产品指标。",
        "fact": "Pew 在一组美国用户浏览记录中发现，含 AI 摘要的 Google 搜索页更少带来对搜索结果链接的点击。",
        "angle": "开场同一问题搜两遍，看观众记住的到底是答案、网站，还是作者的名字。用超市自有品牌和货架位置作类比。",
        "limit": "这是特定时段和市场的观察研究。查询类型可能影响对照，不能直接估算任何一家媒体的损失。",
        "links": [
          {
            "label": "Pew 数据、方法与结论",
            "url": "https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/"
          }
        ]
      },
      {
        "id": "viewpoint-small-team-decision-rights",
        "category": "公司与组织",
        "evidence": "公司自述 · 组织案例",
        "title": "大公司都想学小团队，最难放的是哪一种权力？",
        "claim": "看团队能否对明确结果负责，并拥有相应的决策空间。",
        "fact": "AWS 在介绍亚马逊团队方法时，把团队规模与单一职责、端到端负责联系起来。",
        "angle": "开场「五个人做这件事，还是二十个人审批这件事？」画一条决定改产品的流程，标出小团队能当场拍板的步骤。",
        "limit": "AWS 的公开材料介绍自身管理方法。用它分析其他公司时要另查预算、决策权限和产品阶段。",
        "links": [
          {
            "label": "AWS 团队组织方法",
            "url": "https://aws.amazon.com/executive-insights/content/amazon-two-pizza-team/"
          }
        ]
      },
      {
        "id": "viewpoint-project-owner-after-hit",
        "category": "公司与组织",
        "evidence": "组织手册 · 接班视角",
        "title": "一个项目做成后，谁有权决定下一步？",
        "claim": "先看职位背后有没有明确的项目责任，再谈大公司有没有山头。",
        "fact": "GitLab 公开了大型工程项目负责人及任务分工做法，可作为观察责任如何写清的一个对照。",
        "angle": "开场「名字挂在产品上、能批下一年的预算、能挑下一任负责人，是三种不同的权力。」用三张卡片拆开这几件事。",
        "limit": "手册只代表 GitLab 公布的做法。要比较字节和腾讯，需要另找同一产品阶段的人事与授权证据。",
        "links": [
          {
            "label": "GitLab 大型项目责任人手册",
            "url": "https://handbook.gitlab.com/handbook/engineering/development/growth/engineering_dri/"
          }
        ]
      },
      {
        "id": "viewpoint-datacenter-grid",
        "category": "硬科技与社会",
        "evidence": "国际能源署报告",
        "title": "AI 竞争拼到最后，地方电网为什么也成了主角？",
        "claim": "评估算力落地要问当地何时能接电、供电谁买单。",
        "fact": "IEA 在数据中心与电力更新报告中讨论投资增速、用电展望和电力供应技术，区分规划与实际落地。",
        "angle": "开场「机房设备全到了，什么时候能点亮？」画出规划、并网与开始跑任务三条时间线。",
        "limit": "不同地区的供电、用电预测与工程进度差异很大。全球报告无法判断某一个新机房的实际电费。",
        "links": [
          {
            "label": "IEA 能源与 AI 报告",
            "url": "https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary"
          }
        ]
      },
      {
        "id": "viewpoint-nvidia-demand-vs-use",
        "category": "公司与组织",
        "evidence": "英伟达季度披露 · 2027 财年第三季",
        "title": "英伟达数据中心卖得好，能证明用户正在为 AI 买单吗？",
        "claim": "把设备订单、设备实际利用率和终端客户续费分开看。",
        "fact": "英伟达的 2027 财年第三季财报按数据中心等业务披露收入。该口径反映英伟达这一环节记录的收入。",
        "angle": "开场「造健身器材的厂卖光了跑步机，我们能知道用户第几个月续卡吗？」画出芯片、云商和终端三个结账点。",
        "limit": "上游财报无法单独回答终端客户付费、云商利润和实际利用率问题。",
        "links": [
          {
            "label": "英伟达季度业绩原文",
            "url": "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/default.aspx"
          }
        ]
      },
      {
        "id": "viewpoint-repairable-laptop-ownership",
        "category": "硬科技与社会",
        "evidence": "独立拆解 · 维修方法",
        "title": "买电脑别只看跑分，先看看两年后电池怎么换",
        "claim": "把拆装难度、零件供应和维护说明算进购机成本。",
        "fact": "iFixit 对不同笔记本做拆解和维修评分，分项说明能否拆装、备件和维修指导。",
        "angle": "开场把两台电脑的换电池步骤放在一起，数需要拆多少层，顺手查零件是否还能买到。",
        "limit": "评分标准会更新，配件价格和可购买性也随地区变化。",
        "links": [
          {
            "label": "iFixit 笔记本拆解与维修评分",
            "url": "https://www.ifixit.com/repairability/laptop-repairability-scores"
          }
        ]
      },
      {
        "id": "viewpoint-crowdfund-like-editor",
        "category": "学习与生活",
        "evidence": "众筹平台规则 · 可实查",
        "title": "刷到众筹神器，先判断你看的是哪一步",
        "claim": "看众筹先区分演示样机、生产准备和已交付，再判断要不要拍成新品。",
        "fact": "Kickstarter 对硬件及产品设计项目有原型和展示要求，项目页面也会记录发起人的更新。",
        "angle": "开场「这个东西已经能买了，还是有人做出了第一台？」从演示切到最新项目更新，再查支持者有没有拿到。",
        "limit": "能操作的样机与活动资金都不能保证量产交付。进度和发货优先查真实更新。",
        "links": [
          {
            "label": "Kickstarter 公开规则",
            "url": "https://www.kickstarter.com/rules"
          }
        ]
      },
      {
        "id": "viewpoint-tasks-versus-jobs",
        "category": "公司与组织",
        "evidence": "研究机构数据 · 就业",
        "title": "AI 能做半个岗位的活，人为什么还在这个岗位？",
        "claim": "用任务拆分看就业变化，把技术能力、实际采用和雇佣变化分别核对。",
        "fact": "Anthropic 的劳动市场研究将 AI 能力与实际使用结合构建暴露指标，再比较就业相关变化。",
        "angle": "开场把一份会计岗位拆成找原始单据、对账、追责任、和同事沟通。标出哪些可以交、哪些还要签字。",
        "limit": "研究的使用数据和就业口径有范围，暴露度高本身不足以证明 AI 导致裁员。",
        "links": [
          {
            "label": "Anthropic 劳动市场研究",
            "url": "https://www.anthropic.com/research/labor-market-impacts"
          }
        ]
      },
      {
        "id": "viewpoint-ai-decision-practice",
        "category": "学习与生活",
        "evidence": "消费工具使用研究",
        "title": "普通人用 AI，很多时候是在借一个陪想办法的人",
        "claim": "把它用在列选项、问代价和补盲点上，最终决定仍按自己的取舍。",
        "fact": "OpenAI 和研究合作者在消费版使用研究里，把实用指导、获取信息、写作列为常见对话类别。",
        "angle": "开场「我只有二十分钟、家里就这些菜，你帮我列三个晚饭方案。」接着让模型把每个方案的取舍和缺的信息写出来。",
        "limit": "这是特定产品、时期的使用分类，不衡量建议本身的质量。",
        "links": [
          {
            "label": "NBER 论文与口径",
            "url": "https://www.nber.org/papers/w34255"
          },
          {
            "label": "OpenAI 对使用数据的说明",
            "url": "https://openai.com/index/how-people-are-using-chatgpt/"
          }
        ]
      },
      {
        "id": "viewpoint-benchmarks-real-life",
        "category": "职场与创作",
        "evidence": "年度报告 · 评估与应用",
        "title": "AI 跑分越来越高，办公室为什么还在反复改答案？",
        "claim": "公开榜单适合观察进步，用自己的交付样本检查能不能上岗。",
        "fact": "斯坦福 AI 指数报告跟踪模型基准表现，也单独讨论应用及实证影响。",
        "angle": "开场展示一张漂亮跑分，再把办公场景里的旧表格、模糊需求和变更记录放上来，让观众看评分时少了什么。",
        "limit": "不同公开基准覆盖的任务、工具和评分方式不同。现场结果也要记录模型版本。",
        "links": [
          {
            "label": "斯坦福 2026 AI 指数报告",
            "url": "https://hai.stanford.edu/ai-index/2026-ai-index-report"
          }
        ]
      },
      {
        "id": "viewpoint-agent-payment-permissions",
        "category": "公司与组织",
        "evidence": "支付协议提案 · 平台规则",
        "title": "AI 替你下单，谁有最后一次说‘别买’的权利？",
        "claim": "代理购物的竞争，也包括谁定义预算、确认规则与出错后的举证。",
        "fact": "Google Cloud 发布 AP2 协议提案，用可验证的授权记录表达购物意图和交易授权。",
        "angle": "开场「帮我订一张周五回家的票，但别买早于六点的。」画出偏好、授权、付款三张小票，追问哪个环节应该能撤回。",
        "limit": "协议说明设计方向，各商家与支付服务的具体实现和退款安排仍需逐一核实。",
        "links": [
          {
            "label": "Google Cloud AP2 原始提案",
            "url": "https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol"
          }
        ]
      },
      {
        "id": "viewpoint-ai-label-platform-responsibility",
        "category": "公司与组织",
        "evidence": "中国官方规则 · 内容平台",
        "title": "AI 视频的‘生成’标签，平台和作者各该负责什么？",
        "claim": "把标识当成观众的知情入口，创作者和发布平台都需要能说明标签如何出现。",
        "fact": "国家网信办等部门公布的管理办法规定了显式标识、隐式标识，以及传播服务和发布用户的相关义务。",
        "angle": "开场同一条合成视频截图分为生成、上传、推荐三步，标出观众最终在哪里看到提示。",
        "limit": "视频用公开规则解释不同角色的职责，单条视频如何适用取决于具体场景。",
        "links": [
          {
            "label": "国家网信办等部门公布的标识办法",
            "url": "https://www.cac.gov.cn/2025-03/14/c_1743654684782215.htm"
          }
        ]
      },
      {
        "id": "viewpoint-tip-own-detail-before-polish",
        "category": "AI 实用技巧",
        "evidence": "宝玉 · 作者公开图文",
        "title": "AI 写出来总有套话？先塞进一个只有你知道的细节",
        "claim": "添一条真实具体的经历，再让助手处理句子。",
        "fact": "宝玉的文章从写作内容和作者自己的观察切入，讨论所谓 AI 味和成文方式。",
        "tryIt": "拿一句「这个工具显著提升效率」，换成你亲历的一次操作、具体耗时和哪里卡住。请 AI 只帮你改语序，保留这条可回查的细节。",
        "angle": "并排放一段通顺但空泛的初稿，以及补上一句具体动作后的开头。让观众说出哪条听完能描述当时发生了什么。",
        "limit": "耗时用自己的记录。没有记录就保留真实动作与观察，别填一个看起来有说服力的数字。",
        "links": [
          {
            "label": "宝玉的作者原文",
            "url": "https://baoyu.io/blog/2026-02-14/remove-ai-writing-flavor"
          },
          {
            "label": "宝玉 AI 的公众号文章索引",
            "url": "https://www.jintiankansha.com/column/ACwxMI3nji"
          }
        ]
      }
    ]
  }
];
