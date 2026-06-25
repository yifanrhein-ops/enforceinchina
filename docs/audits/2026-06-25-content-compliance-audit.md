# EnforceInChina 网站内容与合规体检报告

审查日期：2026-06-25

审查对象：`/Users/yifan/SynologyDrive/ANLI/网站制作/enforceinchina`

审查结论：当前项目可以构建运行，但不建议直接上线。主要问题不是技术可用性，而是模板内容残留、主体身份混乱、虚构业绩/案例/评价、联系方式和隐私条款不真实，以及部分英文法律表述需要进一步核验。

## 一、必须优先处理的问题

### 1. 模板主体身份仍大量残留

网站多处仍以 `Carrington Law`、`Lexford`、`Lexington` 或虚构美国律所身份出现，容易造成境外客户误认，也会影响律所宣传合规。

重点位置：

- `src/components/global/Footer.astro:71`：页脚出现 `Carrington Law provides`，且该行存在明显残缺符号。
- `src/components/global/MegaMenu.astro:97-128`：大菜单仍写 `About Carrington Law`、`carrington@example.com` 和美国电话。
- `src/pages/offices.astro:62-65`：办公室页仍宣称 Carrington Law 在美国多地提供服务。
- `src/content/infopages/terms.md:5-12`：服务条款完全是 Lexington 产品条款。

建议：上线前全站统一为真实律所主体；如果暂时不想公开具体律所名称，应统一使用一个合规的英文品牌名，并在页脚标注真实执业主体。

### 2. 虚构律师团队信息风险高

`src/content/team/` 下 6 名团队成员均为模板律师/助理画像，包含美国法学院、美国州律师资格、虚构邮箱、虚构电话和虚构履历。

重点位置：

- `src/content/team/sarah-chen.md:2-24`
- `src/content/team/michael-rodriguez.md:2-25`
- `src/content/team/jon-sullivan.md:2-29`
- `src/content/team/emily-johnson.md:2-31`
- `src/content/team/lisa-thompson.md:2-30`
- `src/content/team/david-kim.md:2-31`

建议：上线前删除整个团队页，或替换为真实执业律师信息。真实信息至少应核验：律师姓名、职务、执业机构、执业证号或可公开资质、业务领域、联系方式、照片授权。

### 3. 虚构成功率、金额、案件结果不能上线

首页和案例页存在未经核验的量化业绩和代表案例。

重点位置：

- `src/components/landing/LandingStats.astro:5-11`：`200+ Enforcement Matters`、`95% Recognition Rate`、`$500M+ In Judgments Enforced` 等。
- `src/content/cases/*.md`：4 个案例均写有具体金额、法院、策略和结果。
- `src/pages/testimonials.astro:85-89`：`98% Success Rate`、`500+ Satisfied Clients` 等。

建议：除非能提供真实项目清单、客户授权、脱敏依据和内部核验记录，否则先全部下线。可替换为非量化、非承诺式表达，例如 “Experience in cross-border dispute resolution and China-related enforcement matters”。

### 4. 客户评价、荣誉、媒体报道均疑似模板虚构

客户评价、奖项、媒体报道、排行榜和 Logo Cloud 都属于高敏宣传内容，现有内容不可直接使用。

重点位置：

- `src/pages/testimonials.astro:17-90`：6 条客户评价和 4 个统计数据。
- `src/pages/awwards-and-recognitions.astro:15-186`：大量奖项和排名。
- `src/pages/press-and-media.astro`：媒体报道页面仍为 Carrington Law 内容。
- `src/components/testimonials/LogoCloud.astro`、`LogoCloud2.astro`：展示 New York Times、Reuters、Legal 500、Chambers、ABA 等标识。

建议：上线前删除 `Testimonials`、`Awards and Recognitions`、`Press and Media` 页面及导航入口；未来只有在有真实授权和可核验来源时再恢复。

### 5. 联系方式、办公室、表单和地图信息混乱

目前同一网站同时出现中国办公室、美国办公室、模板美国电话和不同邮箱，客户转化路径不可信。

重点位置：

- `src/components/global/Footer.astro:40-52`：北京、上海办公室信息。
- `src/pages/contact.astro:7-39`：纽约、洛杉矶办公室、模板电话和邮箱。
- `src/pages/offices.astro:11-42`：纽约、洛杉矶办公室和 Google Maps。
- `src/pages/free-consultation.astro:362-365`：咨询类型包含 `In-Person (New York Office)`。
- `src/pages/free-consultation.astro:469-478`：`press@carringtonlaw.com` 和美国电话。

建议：统一为真实联系路径。若暂时不公开地址，可保留邮箱和预约说明，删除地图、办公室页和美国电话。

### 6. 免费咨询和 “no charge” 表述需要谨慎

网站多处使用 `Free Consultation`、`No Cost Assessment`、`no charge, no obligation`。这类表述可以作为营销入口，但应避免让客户误解为正式法律意见、免费代理、结果承诺或已建立律师客户关系。

重点位置：

- `src/components/global/Cta.astro:31-33`
- `src/pages/free-consultation.astro:15-45`
- `src/pages/free-consultation.astro:107-117`
- `src/pages/free-consultation.astro:149-155`

建议：改为 `Preliminary Case Assessment` 或 `Initial Enquiry`；明确 “preliminary, conflict-check dependent, not legal advice, no attorney-client relationship unless separately agreed in writing”。

## 二、建议保留但需改写的内容

### 1. 业务方向是对的

以下业务模块与目标客户匹配，可以保留框架：

- `foreign-judgment-recognition.md`
- `arbitral-award-enforcement.md`
- `asset-preservation.md`
- `asset-tracing.md`
- `post-recognition-execution.md`
- `reciprocity-strategy.md`

但应逐项改写为更稳健的表达，减少 “generally pro-enforcement”、“predictable”、“reliable”、“aggressive enforcement” 等过度确定或过度进攻性措辞。

### 2. 博客文章有价值，但法律依据需核验

3 篇博客主题适合境外客户：

- U.S. judgment enforcement in China
- arbitral award enforcement under the New York Convention
- asset preservation in China

建议补充：

- 法律依据和规则来源；
- 中国法院管辖、送达、翻译、公证认证、保全担保等实际条件；
- “非个案法律意见”免责声明；
- 最近规则和案例的人工复核记录。

### 3. 页脚免责声明方向正确，但主体名错误

`src/components/global/Footer.astro:176-190` 已有较完整的法律信息免责声明，方向可以保留。但其中仍有 `Carrington Law`，并且需补充冲突检索、正式委托、保密性边界和跨境通信风险。

## 三、建议直接下线或隐藏的栏目

上线前建议先从导航和页面中隐藏：

- `Testimonials`
- `Awards and Recognitions`
- `Press and Media`
- `Press Releases`
- `Careers`
- `Newsletter`
- `Offices`
- 所有虚构 `Team` 成员
- 所有未经核验的 `Cases`

第一版网站建议只保留：

- Home
- Services / Practice Areas
- Insights
- About / Team（仅真实信息）
- FAQ
- Contact / Initial Enquiry
- Privacy / Terms / Disclaimer

## 四、技术与信息架构问题

### 1. RSS 仍是模板信息

`src/pages/rss.xml.js:4-8` 仍为 Lexington Themes，且抓取路径不匹配现有内容集合。

建议：要么删除 RSS，要么改为从 `src/content/posts` 生成。

### 2. 隐私政策和服务条款不可用

`privacy.md` 只有 California CCPA 片段；`terms.md` 是 Lexington 产品条款。两者均不适合作为中国律所境外客户网站的条款。

建议：重写为：

- Privacy Policy
- Terms of Use
- Legal Disclaimer
- Cookie Notice（如有追踪工具）

### 3. 表单目前只是前端表单

`contact.astro` 和 `free-consultation.astro` 中的表单没有看到提交后端或第三方服务配置。即使用户填写，也可能无法收到。

建议：上线前确认采用哪种收件方案，例如 Cloudflare Pages Forms、Formspree、EmailJS、后端 API 或直接 mailto。

## 五、第一轮整改建议

建议按以下顺序处理：

1. 全站删除 Carrington/Lexford/Lexington 及美国模板联系方式。
2. 暂时隐藏团队、案例、客户评价、获奖、媒体、招聘、新闻稿和办公室页面。
3. 将首页改成真实、克制的专业服务页，突出 “China counsel for recognition and enforcement of foreign judgments and arbitral awards”。
4. 将业务页改写为服务说明，不承诺结果，不虚构经验数字。
5. 重写 Contact/Initial Enquiry 页面，并确认表单能实际送达。
6. 重写 Terms/Privacy/Disclaimer。
7. 对三篇博客做法律依据核验和语气降风险。

## 六、上线前需用户确认的事实

- 真实律所英文名称、中文名称、是否允许公开。
- 负责该网站业务的真实律师名单、执业信息、头像授权。
- 是否公开北京/上海/其他办公室地址和电话。
- 联系邮箱是否使用 `info@enforceinchina.com`。
- 是否保留 `enforceinchina.com` 作为独立品牌，还是作为律所官网子品牌。
- 是否存在可公开的真实案例、客户评价、媒体报道或榜单荣誉。
- 是否提供免费初步评估；如果提供，边界和流程是什么。

