# 档案开放鉴定管理系统

> 项目地址：https://gitee.com/ccunc-hdd/dwvwvg ｜ 系统标识 `dwvwvg` ｜ 版本 1.0.0 ｜ 默认分支 `master`

档案开放鉴定管理系统面向各级国家综合档案馆、部门档案馆与机关档案室，把到期档案从全宗建账、案卷目录、逐件开放鉴定、开放报批批复，到开放目录公布与社会查档服务串成一条可复核的数据链。系统按《档案法》及其实施条例对到期档案开放与目录公布的要求设计，强调判定过程留痕、三级审核可追溯、开放状态可回写、统计口径可核对。本期建设 5 个子系统、19 个模块、16 项业务能力、8 条业务流程（30 个步骤）与 15 个重点页面，不做档案全文数字化加工、不做库房温湿度与实体借阅管理、不做全文检索引擎。

## 一、产品定位

目标客户是承担到期档案开放鉴定职责的档案馆与档案室；核心场景是保管期满档案的逐卷逐件判定：哪些可以开放、哪些涉及国家安全或者重大利益不宜开放、哪些涉及个人隐私或者知识产权需要控制使用。本期范围覆盖家底建账、鉴定作业、审核报批、开放利用与分析预警五段业务，范围外事项见工作区《系统需求分析说明书》边界章节。产品按慧点点智能开发平台底座的应用包交付，与开源平台底座合并后运行。

## 二、业务痛点

1. 家底不清：全宗、案卷、卷内文件三级目录分散在表格中，档号不唯一，到期档案无法快速定位。
2. 判定无据：逐件鉴定意见与理由没有结构化留痕，初审、复审、终审三级结论无法倒查。
3. 报批脱节：鉴定结论与开放报批单、批复回写分离，档案开放状态与对外目录不一致。
4. 利用受阻：社会查档、到馆预约与开放目录不同源，公众无法按公布目录申请，馆员重复核验。
5. 预警缺失：保管期满未鉴定档案没有清单，开放率、控制使用原因结构与全宗分布靠人工汇总。

## 三、产品能力

五个子系统按业务段划分：档案资源管理（全宗、案卷、卷内文件、保管期限与密级标准），开放鉴定业务（鉴定计划、任务、意见、专家），开放审核报批（开放报批、审核意见、批复归档），开放利用服务（开放目录、查档申请、到馆预约等），鉴定统计分析（进度、开放率、到期预警）。15 个重点页面承担按登录人过滤、按状态分流、跨模块聚合与图表列表混排四类场景。本期没有独立命名的智能体产品形态；AI 能力由慧点点智能开发平台底座提供，按口径问答、结构核对、质检拦截、生成与办理四类能力嵌入业务链路，既具备查询、比对与解读能力，也可在相应岗位人工确认下完成数据写入、业务办理与文件生成，涉及批复回写、目录发布与对外答复的结果由业务岗位最终确认。

## 四、产品优势

- 一条数据链：家底—鉴定—报批—开放—分析共用一套主数据，开放状态回写有据可查。
- 三级留痕：初审、复审、终审逐件记录意见与理由，判定过程可按档号倒查。
- 生成与在线结合：标准列表表单按字段属性生成，跨模块作业台用在线页面，权限与数据范围共用。
- 可配置可扩展：19 个模块的字段、流程、统计口径随馆内规定调整，不必改写页面代码。
- 双交付：`2 份源码 · 1 个底座`，既交付应用系统源码，也交付 AI 智能开发平台完整底座源码；既交付应用，也交付能力；既满足现实需求，也扩展未来场景，拿到源码后可自定义、随需扩展，不必回原厂。

## 五、技术架构

四层分工：慧点点智能开发平台底座提供建模建字段、页面生成、流程与规则、报表与大屏引擎以及系统管理；业务应用层承载 5 个子系统、19 个模块、15 个重点页面；AI 工作台承担功能扩展与业务适配，使鉴定判据、划控口径与审批层级可随馆内规定调整；AI 中台提供提示词、Skill 技能、MCP 工具与知识库运行时。取数经登记的数据服务完成，写操作经平台通用接口完成，数据范围在平台层生效；页面变化不影响取数口径，权限调整不必改页面代码。

## 六、典型场景

1. 档案馆管理员建立全宗与案卷目录，编制年度开放鉴定计划并分派到人。
2. 鉴定员逐件登记意见，初审、复审、终审三级留痕，形成开放与控制使用结论。
3. 分管领导审核开放报批单并登记批复，系统回写档案开放状态并公布开放目录。
4. 社会公众按开放目录申请查档或预约到馆，馆员按同一台账受理与反馈；到期未鉴定档案自动进入预警清单。

## 七、与 AIcode 开源项目的关系

AIcode 的 `dev` 分支是平台全部源码，不含本应用数据；本仓库根目录即应用包，只放前端、数据库、项目介绍、部署说明与配置清单。两者是「平台底座 + 应用增量」，合并后才是完整可运行系统。合并命令：

```bash
git clone https://gitee.com/ccunc-hdd/AIcode.git
cd AIcode
git checkout dev
git remote add app https://gitee.com/ccunc-hdd/dwvwvg.git
git fetch app
git read-tree --prefix=dwvwvg/ -u app/master
git commit -m "合并档案开放鉴定管理系统应用包"
```

## 八、目录结构

- `README.md`：本说明；`LICENSE`：MIT 许可证；`项目信息.json`：表单与版本信息。
- `database/dwvwvg.sql`：平台导出的应用库（已凭证占位化）。
- `frontend/`：前端 modules 与落地页发布产物。
- `package/`：平台应用导入一键包；`app_manifest.json` / `发布清单.json`：导出清单。
- `部署说明.md`：部署步骤与口令说明；`凭证清理报告.json`：凭证占位化结果。
- `screenshots/`：重点页面截图（上传验证后清理）；`manual/`：系统使用手册（上传验证后清理）。

## 九、快速部署

1. 克隆 AIcode 的 `dev` 分支，按第七节命令合并本应用包到 `dwvwvg/` 目录。
2. 按平台 README 准备 MySQL 8 / Redis / RocketMQ 与后端运行环境。
3. 建库并导入 `database/dwvwvg.sql`；按 `部署说明.md` 重置口令与配置真实凭证。
4. 复制 `frontend/` 前端产物到平台发布目录，启动服务并验收页面路由。
5. 首次登录使用内置管理员账号 `admin`、初始口令 `admin123`，首次登录后立即修改口令；其余账号口令为占位符，部署时先重置。

## 十、MOCK_* 占位符与安全提示

`database/dwvwvg.sql` 中的 `MOCK_*`（含 `MOCK_SMS_ACCOUNT` / `MOCK_SMS_PASSWORD`）均为模拟占位符，不是真实可用凭证，部署时必须替换为真实配置；除内置 `admin` 外，`sys_user.password` 为 `MOCK_USER_PASSWORD_PLACEHOLDER`，不能直接登录，需通过平台口令重置功能设置真实口令。内置管理员 `admin` 初始口令为 `admin123`（BCrypt 哈希，首次登录后必须修改），该初始口令只用于此账号，不得复用于其它口令字段。SQL 仍含业务演示数据，部署后按需清理；凭证替换数量见 `凭证清理报告.json`，发布前已确认 `after` 为空。

## 十一、重点页面截图

> 每个子系统选 2 个功能较复杂、界面较完整的重点页面；每个子系统一个折叠块，初始化全部展开，点击标题可收起/再展开。

**子系统页签**：01 档案资源管理 ｜ 02 开放鉴定业务 ｜ 03 开放审核报批 ｜ 04 开放利用服务 ｜ 05 鉴定统计分析

<details open>
<summary><b>01 档案资源管理</b> · 档案资源工作台 / 档案家底看板</summary>

<img src="screenshots/01-kfjd-archive-desk.jpg" alt="档案资源工作台" width="49%"> <img src="screenshots/01-kfjd-stock-board.jpg" alt="档案家底看板" width="49%">

<sub>左：档案资源工作台（kfjd-archive-desk） ｜ 档案家底看板（kfjd-stock-board）</sub>

</details>
<details open>
<summary><b>02 开放鉴定业务</b> · 鉴定作业台 / 鉴定排期看板</summary>

<img src="screenshots/02-kfjd-appraise-desk.jpg" alt="鉴定作业台" width="49%"> <img src="screenshots/02-kfjd-schedule-board.jpg" alt="鉴定排期看板" width="49%">

<sub>左：鉴定作业台（kfjd-appraise-desk） ｜ 鉴定排期看板（kfjd-schedule-board）</sub>

</details>
<details open>
<summary><b>03 开放审核报批</b> · 报批审核台 / 报批进度看板</summary>

<img src="screenshots/03-kfjd-approval-desk.jpg" alt="报批审核台" width="49%"> <img src="screenshots/03-kfjd-report-board.jpg" alt="报批进度看板" width="49%">

<sub>左：报批审核台（kfjd-approval-desk） ｜ 报批进度看板（kfjd-report-board）</sub>

</details>
<details open>
<summary><b>04 开放利用服务</b> · 利用服务工作台 / 开放目录门户</summary>

<img src="screenshots/04-kfjd-service-desk.jpg" alt="利用服务工作台" width="49%"> <img src="screenshots/04-kfjd-visitor-catalog.jpg" alt="开放目录门户" width="49%">

<sub>左：利用服务工作台（kfjd-service-desk） ｜ 开放目录门户（kfjd-visitor-catalog）</sub>

</details>
<details open>
<summary><b>05 鉴定统计分析</b> · 鉴定进度驾驶舱 / 开放率分析台</summary>

<img src="screenshots/05-kfjd-progress-cockpit.jpg" alt="鉴定进度驾驶舱" width="49%"> <img src="screenshots/05-kfjd-openrate-dashboard.jpg" alt="开放率分析台" width="49%">

<sub>左：鉴定进度驾驶舱（kfjd-progress-cockpit） ｜ 开放率分析台（kfjd-openrate-dashboard）</sub>

</details>

## 十二、系统使用手册

[《档案开放鉴定管理系统使用手册》V6.7](manual/档案开放鉴定管理系统使用手册.docx) — Word 格式，覆盖第一章概述、第二章整体设计、第三章逐子系统逐页操作说明与截图。

## 十三、相关链接

- 公司官网：http://www.ccunc.com/
- PC 落地页：http://sopia.cc/libs/dwvwvg/index.html
- 手机版落地页：http://sopia.cc/libs/dwvwvg/index_m.html
- 应用市场：http://sopia.cc/app/kxltki/portal/dynamic/lc_yysc/visitor-yysc
- 套件市场：http://sopia.cc/app/kxltki/portal/dynamic/lc_tjsc/visitor-tjsc

## 十四、开源许可证

本项目采用 MIT License（最宽松常用开源协议）：允许商业使用、修改、合并、发布、分发、再许可与私有化，唯一义务是保留版权声明与许可声明。版权行 `Copyright (c) 2026 北京苏柏亚科技有限公司`，许可证全文见 [LICENSE](LICENSE)。

发布单位：北京苏柏亚科技有限公司 ｜ 备案：京公网安备 11011502006198号 · 京ICP备14033798号 ｜ 联系：010-60935298 / 4006630810。
