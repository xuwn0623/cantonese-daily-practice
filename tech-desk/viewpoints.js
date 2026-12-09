window.VIEWPOINT_EDITIONS = [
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
          "url": "https://www.xiaohongshu.com/explore/6a44b2a7000000001603f0a4?xsec_token=YBI5BtxvkJ1UltmEtWbpkxll0_mUGiabC1MdomfrcHNbk%3D",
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
          "url": "https://www.xiaohongshu.com/explore/694caeb8000000001e02c409?xsec_token=YBbd_NGuGbR0ejHPVrUpGYmy8HQ_yLeFwcPXxQVujAa1Y%3D",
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
