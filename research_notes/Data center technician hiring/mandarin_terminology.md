# Simplified Chinese terminology for server hardware, data center infrastructure and break-fix work

Research date: 2026-12-16. Method: about 37 searches and fetches. Terms were checked against vendor pages I could actually open. Several big vendor sites could not be read: the Huawei support site is JavaScript-rendered, Dell returned 403, H3C manuals require login, and the Inspur PDF was binary. Where a term rests only on a search-result title or snippet, the table says so.

## Source key (codes used in the table; every code resolves to a URL)

| Code | URL | Language / notes |
|---|---|---|
| L-HW | https://pubs.lenovo.com/sr650-v3/zh-CN/hardware_replacement_procedures | Lenovo ThinkSystem SR650 V3, zh-CN (page opened) |
| L-HW-TW | https://pubs.lenovo.com/sr650-v3/zh-TW/hardware_replacement_procedures | Same manual, zh-TW (opened) |
| L-INST | https://pubs.lenovo.com/sr650-v3/zh-CN/installation_guidelines | zh-CN (opened) |
| L-INST-TW | https://pubs.lenovo.com/sr650-v3/zh-TW/installation_guidelines | zh-TW (opened) |
| L-FRONT | https://pubs.lenovo.com/sr650-v3/zh-CN/server_front_view | zh-CN (opened) |
| L-REAR | https://pubs.lenovo.com/sr650-v3/zh-CN/server_rear_view | zh-CN (opened) |
| L-PWR | https://pubs.lenovo.com/sr650-v3/zh-CN/power_on_off_the_server | zh-CN (opened) |
| L-CPU | https://pubs.lenovo.com/sr650-v3/zh-CN/microprocessor_replacement | zh-CN (opened) |
| L-MEM | https://pubs.lenovo.com/sr650-v3/zh-CN/memory_module_replacement | zh-CN (opened) |
| L-PD | https://pubs.lenovo.com/sr650-v3/zh-CN/problem_determination | zh-CN (opened) |
| L-COMP | https://pubs.lenovo.com/sr650-v3/zh-CN/server_components | zh-CN (opened) |
| L-BMC | https://pubs.lenovo.com/sr655/zh-CN/bmc_error_messages | ThinkSystem SR655 BMC messages, zh-CN (opened) |
| L-BMC-TW | https://pubs.lenovo.com/sr655/zh-TW/bmc_error_messages | zh-TW (opened) |
| L-MSG | https://pubs.lenovo.com/hs350x-v3/zh-CN/messages_introduction | zh-CN; term seen in search-result summary only |
| H3C-ALM | https://www.h3c.com/cn/d_202104/1397764_30005_0.htm | H3C iBMC alarm handbook, zh (opened, first 100k of 213k characters) |
| H3C-OPT | https://h3c.com/cn/d_202208/1666054_30005_0.htm | H3C optical module / cable page, zh (opened) |
| CSCO-CN | https://www.cisco.com/c/zh_cn/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html | Cisco fiber cleaning, zh-CN (opened) |
| CSCO-TW | https://www.cisco.com/c/zh_tw/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html | Same document, zh-TW (opened) |
| JNPR | https://networkingdocs.hpe.com/documentation/cn/zh/hardware/100g-optics-cables-guide/optics/topics/task/maintaining-fiber-optic-cables.html | Juniper "maintaining fiber optic cables", zh-CN (opened; EN original exists at juniper.net) |
| HW-CLOUD | https://support.huaweicloud.com/bms_faq/bms_faq_0001.html | Huawei Cloud BMS FAQ, zh (opened) |
| HW-2288-ZH | https://support.huawei.com/enterprise/zh/doc/EDOC1000163545/39850764 | Huawei FusionServer Pro 2288H V5 maintenance guide, zh. Not readable; title only from search |
| HW-2288-EN | https://support.huawei.com/enterprise/en/doc/EDOC1000163549/d87bfbf/removing-psu-cables | Same guide, English. Not readable; title and snippet only |
| HW-STOR | https://support.huawei.com/enterprise/zh/doc/EDOC1100115336/eb4aa3b6 | Huawei FusionStorage parts replacement, zh (search title/snippet only) |
| HW-CE-OPT | https://support.huawei.com/enterprise/zh/doc/EDOC1100113394/44cf7a24 | Huawei CE16800 "更换光模块" (title only) |
| HW-CE-DAC | https://support.huawei.com/enterprise/zh/doc/EDOC1100198640/aa88f633 | Huawei CE6857F hardware description zh (snippet only); EN pair: https://support.huawei.com/enterprise/en/doc/EDOC1100214356/ece8e225/copper-cable |
| DELL-ZH | https://www.dell.com/support/manuals/zh-cn/poweredge-r760/per760_ism_pub/%E7%B3%BB%E7%BB%9F%E5%AE%89%E5%85%A8?guid=guid-4f7e9389-3435-489d-9ef2-33bdb525a59e&lang=zh-cn | Dell PowerEdge R760 zh-cn manual (page returned 403; wording from search snippets) |
| INSPUR | https://www.inspur.com/eportal/fileDir/active_download/userBook/NF5466M6/%E6%B5%AA%E6%BD%AE%E8%8B%B1%E4%BF%A1%E6%9C%8D%E5%8A%A1%E5%99%A8%20NF5466M6%20%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C%20V1.8.pdf | Inspur NF5466M6 manual (search-result extract only; PDF not read). Same wording is reported for NF5280M5: https://www.inspur.com/eportal/fileDir/active_download/userBook/NF5280M5/%E6%B5%AA%E6%BD%AE%E8%8B%B1%E4%BF%A1%E6%9C%8D%E5%8A%A1%E5%99%A8%20NF5280M5%20%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C%20V2.8.pdf |
| GB-EN | https://codeofchina.com/standard/GB50174-2017.html | GB 50174-2017 English translation (opened). It gives clause numbers but no Chinese terms. |
| GB-ZH | https://www.gongbiaoku.com/mobile/book/9cn191161ft | GB 50174-2017 Chinese catalogue (search summary only; page text not retrievable) |
| CHATS | https://chatsworth.com/zh-cn/documents/white-papers/economics_of_containment_systems_wp-pdf | Chatsworth containment white paper zh-cn (fetch 404; wording from search snippet only) |
| ZTE-LC | https://www.zte.com.cn/content/dam/zte-site/res-www-zte-com-cn/liquid_cooling/video/液冷白皮书.pdf | ZTE liquid cooling white paper (title only) |
| HUXIU | https://www.huxiu.com/article/4907750.html | Media article on cold plate vs immersion cooling, CDU (snippet only) |
| ALI-OPS | https://help.aliyun.com/zh/caf/daily-operation-and-maintenance | Alibaba Cloud daily O&M (snippet only) |
| ALI-BMS | https://help.aliyun.com/apsara/enterprise/v_3_18_0/dcaas/bare-metal-management-bms-user-guide/what-is-bare-metal-management-bms.html | Alibaba Apsara BMS guide (snippet only; page needs login) |
| NETAPP | https://kb-cn.netapp.com/on-prem/SolidFire/hardware_Kbs/Correctable_memory_error_rate_exceeded_error_in_BMC_iDRAC | NetApp zh KB, title "可更正内存错误率" (title only) |
| PACLOUD | https://yun.pingan.com/assets/pacloud_data_paper.pdf | Ping An Cloud data center O&M book (snippet only) |

Status labels used below:
- **sourced**: the Chinese term appears on a page I opened.
- **single source**: only one source supports the pair. "(snippet)" means the term comes from a search-result title or summary and I could not read the page itself.
- **common usage, not sourced**: no source found. The Chinese is my best-known standard usage. Do not treat it as verified.

Taiwan column: "=" means the same as mainland. A Taiwan variant marked "(src)" appeared in a zh-TW page I opened. Anything else in that column is not sourced.

---

## Key question 1: Which Simplified Chinese terms do mainland server vendors use for these parts, faults, work, rack/power/cooling, cabling and safety items?

### Takeaway
About 130 terms are mapped. Lenovo's zh-CN and zh-TW SR650 V3 manuals, the H3C alarm handbook and the H3C optics page are the most useful opened sources. They back the parts, fault and optics terms. Many process terms (shift handover, on call, RMA, burn-in, and others) and most data center terms (aisles, PDU, breaker, EPO) have no opened source, so they appear as "common usage, not sourced".

### Cited Findings

#### A. Parts

| # | English | 简体中文 | Pinyin | Taiwan variant | Status | Source | Notes |
|---|---|---|---|---|---|---|---|
| 1 | server | 服务器 | fúwùqì | 伺服器 | sourced | L-HW / L-HW-TW | TW "更換伺服器" (src) |
| 2 | rack server | 机架服务器 | jījià fúwùqì | 機架式伺服器 | common usage, not sourced | none | Huawei EN title is "Rack Server" (HW-2288-EN snippet); zh title not seen |
| 3 | node | 节点 | jiédiǎn | 節點 | single source (snippet) | HW-STOR | Title "2288H V5 12盘位节点" |
| 4 | chassis | 机箱 | jīxiāng | = | common usage, not sourced | none | |
| 5 | motherboard | 主板 | zhǔbǎn | 主機板 (src) | sourced | L-COMP / L-HW-TW | Lenovo CN also writes 系统板/主板组合件; TW "主機板組件" (src). Huawei EN title uses "Mainboard" (HW-2288-EN). |
| 6 | CPU / processor | 处理器 (often just CPU) | chǔlǐqì | 處理器 | sourced | L-HW / L-HW-TW | Engineers say "CPU" aloud |
| 7 | heatsink | 散热器 | sànrèqì | 散熱槽 (src; Lenovo TW only) | sourced | L-HW / L-HW-TW | Dell zh-cn also 散热器 (DELL-ZH snippet). 散熱器 is common in TW generally but was not on the opened Lenovo TW page. |
| 8 | thermal grease | 导热油脂 | dǎorè yóuzhī | 導熱膏 | single source | L-CPU | Lenovo CN text: "涂上导热油脂". 导热硅脂 is also common but unsourced. TW unsourced. |
| 9 | memory module | 内存条 / 内存 | nèicún tiáo / nèicún | 記憶體模組 (src) | sourced | L-MEM / L-HW-TW | |
| 10 | DIMM slot | 内存插槽 (DIMM 插槽) | nèicún chācáo | 記憶體插槽 | common usage, not sourced | none | Not on the opened Lenovo CN pages |
| 11 | HDD | 硬盘 | yìngpán | 硬碟 (src) | sourced | L-HW / L-HW-TW | |
| 12 | SSD | SSD 盘 / 固态硬盘 | SSD pán / gùtài yìngpán | 固態硬碟 | single source (snippet) | HW-STOR | Huawei title "更换用作缓存的SSD盘"; 固态硬盘 unsourced |
| 13 | drive bay | 硬盘插槽 / 盘位 | yìngpán chācáo / pánwèi | 硬碟槽 | sourced | L-FRONT / HW-STOR | 硬盘插槽 is Lenovo; 盘位 is Huawei ("12盘位"). TW unsourced. |
| 14 | drive tray / carrier | 硬盘托架 | yìngpán tuōjià | 硬碟匣 | single source (snippet) | INSPUR | Inspur: hot-swap drive removed from "托架"; Huawei snippet "托架扳手". TW unsourced. |
| 15 | backplane | 背板 | bèibǎn | 背板 (src) | sourced | L-HW / L-HW-TW | e.g. "更换正面硬盘背板" |
| 16 | RAID controller card | RAID 控制卡 / 阵列卡 | RAID kòngzhìkǎ | RAID 控制器 / 磁碟陣列卡 | single source (snippet) | HW-2288-ZH | Huawei guide title "配置RAID控制标卡" (typo for 控制卡 in the title). RAID stays in English. TW: Lenovo uses "RAID/HBA/擴充器配接卡" (src, L-HW-TW). |
| 17 | HBA | HBA 卡 | HBA kǎ | HBA 配接卡 (src) | single source | L-HW-TW | TW title: "更換內部 RAID/HBA/擴充器配接卡". CN: only an H3C community forum title "HBA卡换成RAID卡" (https://zhiliao.h3c.com/questions/dispcont/300008), not an official page. Kept in English. |
| 18 | hot spare | 热备盘 | rèbèi pán | 熱備援磁碟 | common usage, not sourced | none | |
| 19 | rebuild | 重建 (RAID 重构 also heard) | chóngjiàn | 重建 | common usage, not sourced | none | |
| 20 | degraded | 降级 | jiàngjí | 降級 | common usage, not sourced | none | |
| 21 | power supply unit | 电源模块 (Dell: 电源设备单元) | diànyuán mókuài | 電源供應器 (src) | sourced | L-REAR / L-HW-TW | Dell zh-cn "卸下电源设备单元" is from a search snippet (DELL-ZH). Lenovo CN heading: "更换电源模块单元". |
| 22 | power cord | 电源线 | diànyuánxiàn | 電源線 | single source | L-PWR | "必须拔下所有电源线" |
| 23 | fan module | 风扇模块 / 风扇 | fēngshàn mókuài | 風扇 (src) | sourced | H3C-ALM / L-HW | H3C: "更换产生告警的风扇模块". Inspur uses 风扇模组 (INSPUR, snippet). Dell: 冷却风扇 (DELL-ZH snippet). Huawei zh section names are "拆卸风扇模块" per search summary (HW-2288-ZH, not readable). |
| 24 | riser card | 转接卡 | zhuǎnjiēkǎ | 擴充卡 (src) | sourced | L-HW / L-HW-TW | A clear CN/TW difference |
| 25 | PCIe card | PCIe 适配器 / PCIe 卡 | PCIe shìpèiqì | PCIe 配接卡 (src) | sourced | L-HW / L-HW-TW | |
| 26 | NIC | 网卡 | wǎngkǎ | 網卡 / 網路卡 | single source | HW-CLOUD | TW: Lenovo uses "管理 NIC 配接卡" (src, L-HW-TW) |
| 27 | GPU | GPU (显卡 for graphics cards) | GPU | GPU (src) | single source | L-HW-TW | TW title "更換 GPU" (src); kept in English |
| 28 | optical module | 光模块 | guāng mókuài | 光模組 | sourced | H3C-OPT | Huawei: "更换光模块" (HW-CE-OPT). Juniper zh says 光收发器 (JNPR). TW unsourced. |
| 29 | BMC | BMC (iBMC at Huawei, HDM at H3C, XCC at Lenovo) | BMC | BMC | sourced | L-BMC / H3C-ALM | Lenovo CN keeps "BMC" in English. 基板管理控制器 is the formal expansion but unsourced. |
| 30 | BIOS | BIOS | BIOS | BIOS | common usage, not sourced | none | English abbreviation. Dell snippet mentions "引导管理器" (boot manager), not BIOS. |
| 31 | firmware | 固件 | gùjiàn | 韌體 | sourced (CN) | H3C-ALM | TW 韌體 not on an opened page |
| 32 | CMOS battery | CMOS 电池 | CMOS diànchí | CMOS 電池 (src) | sourced | L-HW / L-HW-TW | "更换 CMOS 电池（CR2032）" |
| 33 | TPM | TPM / 可信平台模块 | TPM / kěxìn píngtái mókuài | TPM / 信賴平台模組 | common usage, not sourced | none | |
| 34 | front panel | 前面板 / 正面 I/O 模块 | qiánmiànbǎn / zhèngmiàn I/O mókuài | 正面 I/O 模組 | single source | L-FRONT | Lenovo says "正面 I/O 模块" (provides buttons, ports, LEDs). 前面板 is unsourced. |
| 35 | indicator LED | 指示灯 (LED) | zhǐshìdēng | 指示燈 | single source (snippet) | DELL-ZH | Dell: "状态 LED 指示灯". Lenovo CN uses "LED" directly, e.g. "硬盘活动 LED" (L-FRONT). |
| 36 | UID light | UID 灯 / 定位灯 | UID dēng / dìngwèi dēng | 定位燈 / 識別燈 | common usage, not sourced | none | Lenovo CN page had no equivalent |
| 37 | power button | 电源按钮 / 开机键 | diànyuán ànniǔ | 電源按鈕 | common usage, not sourced | none | Not on the opened Lenovo page |
| 38 | serial number | 序列号 (SN) | xùlièhào | 序號 / 序列號 | common usage, not sourced | none | Dell zh-cn: "服务编号" = Service Tag (DELL-ZH snippet/title) |
| 39 | asset tag | 资产标签 | zīchǎn biāoqiān | 資產標籤 | common usage, not sourced | none | |
| 40 | part number | 部件编号 / 物料编码 | bùjiàn biānhào | 料號 | common usage, not sourced | none | |
| 41 | FRU | FRU (现场可更换单元) | FRU | FRU | common usage, not sourced | none | Lenovo CN: "仅限经过培训的技术人员" for non-customer parts (L-HW) |
| 42 | spare part | 备件 | bèijiàn | 備品 / 備件 | common usage, not sourced | none | |
| 43 | hot-swap | 热插拔 | rèchābá | 熱抽換 (src) | sourced | L-INST / L-INST-TW | TW 熱抽換 for hot-swap; TW 熱插拔 only for USB hot-plug (src) |

#### B. Faults and work

| # | English | 简体中文 | Pinyin | Taiwan variant | Status | Source | Notes |
|---|---|---|---|---|---|---|---|
| 44 | fault | 故障 | gùzhàng | 故障 | sourced | H3C-ALM | H3C defines 故障 as an alarm that may affect normal system operation |
| 45 | alarm | 告警 (Lenovo: 警报) | gàojǐng | 警報 / 告警 | sourced | H3C-ALM / L-PD | Huawei and H3C say 告警. Lenovo says 警报. TW unsourced. |
| 46 | critical alarm | 紧急告警 | jǐnjí gàojǐng | 緊急警報 | sourced | H3C-ALM | H3C levels: 轻微 (minor), 严重 (major), 紧急 (critical). Note that 严重告警 is H3C's middle level, not the top level. |
| 47 | event log | 事件日志 | shìjiàn rìzhì | 事件日誌 (src) | sourced | L-BMC / L-BMC-TW | |
| 48 | system event log | 系统事件日志 (SEL) | xìtǒng shìjiàn rìzhì | 系統事件日誌 (src) | sourced | L-BMC / L-BMC-TW | |
| 49 | correctable error | 可纠正错误 (also 可更正) | kě jiūzhèng cuòwù | 可更正錯誤 | single source (snippet) | L-MSG | A Lenovo zh-CN event "总线可纠正错误已生效" appears in a search summary. NetApp zh title uses 可更正 (NETAPP). Mainland vendors split between 纠正 and 更正. Not on the opened BMC page. |
| 50 | uncorrectable error | 不可纠正错误 | bùkě jiūzhèng cuòwù | 不可更正錯誤 | single source (snippet) | L-MSG | Same caveat as above |
| 51 | ECC | ECC | ECC | ECC | common usage, not sourced | none | English abbreviation; 纠错码 rare |
| 52 | POST | POST (开机自检) | POST | POST | sourced | H3C-ALM | "系统POST检测到无内存" |
| 53 | power on | 上电 / 打开电源 / 开机 | shàngdiàn / dǎkāi diànyuán | 開機 | sourced | H3C-ALM / L-PWR | Alarm titles use 上电; Lenovo "打开服务器电源" |
| 54 | power off | 下电 / 关闭电源 / 关机 | xiàdiàn / guānbì diànyuán | 關機 | sourced | H3C-ALM / L-PWR / HW-CLOUD | Huawei Cloud: "需下电更换" (power down to replace) |
| 55 | reboot | 重启 | chóngqǐ | 重新啟動 / 重開機 | common usage, not sourced | none | Not found on opened pages |
| 56 | reseat | 重新插拔 / 重新安装 | chóngxīn chābá | 重新安裝 | common usage, not sourced | none | |
| 57 | replace | 更换 | gēnghuàn | 更換 (src) | sourced | L-HW / L-HW-TW | |
| 58 | troubleshoot | 故障诊断 / 故障排查 | gùzhàng zhěnduàn | 疑難排解 / 故障排除 | single source | L-PD | Lenovo CN: "故障诊断", chapter "问题确定". TW unsourced. |
| 59 | root cause | 根因 / 根本原因 | gēnyīn | 根本原因 | common usage, not sourced | none | H3C alarms use "可能原因" (possible causes) instead |
| 60 | firmware upgrade | 固件升级 | gùjiàn shēngjí | 韌體更新 | sourced | H3C-ALM | |
| 61 | RMA | 返修 / 退换货 (RMA) | fǎnxiū / tuìhuànhuò | 退換貨 / RMA | common usage, not sourced | none | |
| 62 | dead on arrival | 到货即损 / 开箱即坏 | dàohuò jí sǔn | 到貨即損 | common usage, not sourced | none | |
| 63 | work order | 工单 | gōngdān | 工單 | single source | HW-CLOUD | Seen in site navigation ("工单管理") only |
| 64 | escalate | 升级 / 上报 | shēngjí / shàngbào | 升級 / 上報 | common usage, not sourced | none | 升级 also means "upgrade", so context matters |
| 65 | shift handover | 交接班 | jiāojiēbān | 交班 / 交接班 | common usage, not sourced | none | |
| 66 | on call | 值班 / 待命 | zhíbān / dàimìng | 值班 / 待命 | common usage, not sourced | none | |
| 67 | inspection round | 巡检 | xúnjiǎn | 巡檢 | single source (snippet) | ALI-OPS | Alibaba daily O&M page uses "巡检" |
| 68 | maintenance window | 维护窗口 / 变更窗口 | wéihù chuāngkǒu | 維護時段 | common usage, not sourced | none | |
| 69 | change request | 变更申请 / 变更单 | biàngēng shēnqǐng | 變更申請 | single source (snippet) | ALI-OPS | Snippet says "变更请求" (change request) |
| 70 | SOP | SOP / 标准操作规程 | SOP | SOP / 標準作業程序 | common usage, not sourced | none | |
| 71 | acceptance test | 验收测试 / 检测验收 | yànshōu cèshì | 驗收測試 | single source (snippet) | PACLOUD | Lifecycle "检测验收" in the Ping An data center O&M book |
| 72 | burn-in | 烤机 / 老化测试 | kǎojī / lǎohuà cèshì | 燒機 | common usage, not sourced | none | 烤机 is jargon |
| 73 | racking | 上架 | shàngjià | 上架 | single source (snippet) | ALI-BMS | Alibaba BMS: batch deploy after "上架" |
| 74 | decommission | 下架 / 下线 / 退役 | xiàjià / xiàxiàn / tuìyì | 下架 / 汰除 | common usage, not sourced | none | |

#### C. Data center, rack, power, cooling

| # | English | 简体中文 | Pinyin | Taiwan variant | Status | Source | Notes |
|---|---|---|---|---|---|---|---|
| 75 | data center | 数据中心 | shùjù zhōngxīn | 資料中心 | sourced | GB-ZH | GB 50174-2017 is titled 《数据中心设计规范》; the Chinese catalogue is known only from a search summary. English edition: GB-EN. |
| 76 | data hall / computer room | 机房 / 主机房 | jīfáng / zhǔ jīfáng | 機房 / 主機房 | single source (snippet) | GB-ZH | GB-EN 2.1.2 "computer room"; Chinese 主机房 is in the summary alongside 辅助区、支持区、行政管理区 |
| 77 | cabinet | 机柜 | jīguì | 機櫃 | common usage, not sourced | none | Chatsworth zh-cn snippet says 机架 |
| 78 | rack unit | U (e.g. 2U) / 机架单元 | U | U | common usage, not sourced | none | |
| 79 | rail kit | 导轨 / 滑轨 | dǎoguǐ / huáguǐ | 滑軌 | common usage, not sourced | none | Lenovo CN page uses only "机架滑锁" (rack latch). TW "機架閂鎖" (src, L-HW-TW). |
| 80 | PDU | PDU (机柜配电单元) | PDU | PDU | common usage, not sourced | none | English abbreviation |
| 81 | UPS | UPS (不间断电源) | UPS / bùjiànduàn diànyuán | 不斷電系統 | common usage, not sourced | none | GB-EN 2.1.40 defines UPS; Chinese term not seen |
| 82 | generator | 柴油发电机 / 发电机 | cháiyóu fādiànjī | 發電機 | common usage, not sourced | none | GB-EN 3.2.2 "diesel generator system" |
| 83 | A/B feed | A/B 路供电 / 双路供电 | A/B lù gōngdiàn | A/B 路供電 | common usage, not sourced | none | |
| 84 | redundancy | 冗余 | rǒngyú | 備援 | common usage, not sourced | none | GB-EN 2.1.12-13 "redundancy, N+X redundancy" |
| 85 | circuit breaker | 断路器 (colloquially 空开) | duànlùqì | 斷路器 / 無熔絲開關 | common usage, not sourced | none | |
| 86 | grounding | 接地 | jiēdì | 接地 (src) | sourced | L-INST / L-INST-TW | Lenovo: "使用静电释放腕带或其他接地系统". GB-EN 8.4 "Lightning Protection and Earthing". |
| 87 | hot aisle | 热通道 | rè tōngdào | 熱通道 | single source (snippet) | CHATS | |
| 88 | cold aisle | 冷通道 | lěng tōngdào | 冷通道 | single source (snippet) | CHATS | |
| 89 | containment | 通道封闭 / 气流遏制 | tōngdào fēngbì / qìliú èzhì | 通道封閉 | single source (snippet) | CHATS | Chatsworth zh-cn uses "封闭系统"; GB-EN 7.3 "Airflow Management" |
| 90 | raised floor | 架空地板 / 高架地板 / 活动地板 | jiàkōng dìbǎn / huódòng dìbǎn | 高架地板 | single source (snippet) | CHATS | The snippet uses 高架地板. 活动地板 (GB wording) unsourced. GB-EN 2.1.28 mentions anti-static floor. |
| 91 | precision air conditioner | 精密空调 | jīngmì kōngtiáo | 精密空調 | single source (snippet) | CHATS | |
| 92 | blanking panel | 盲板 | mángbǎn | 盲板 / 空白面板 | common usage, not sourced | none | |
| 93 | cable tray | 线缆桥架 / 走线架 | xiànlǎn qiáojià | 電纜架 | common usage, not sourced | none | |
| 94 | liquid cooling | 液冷 (冷板式 / 浸没式) | yèlěng (lěngbǎn shì / jìnmò shì) | 液冷 / 水冷 | sourced | ZTE-LC / HUXIU | Two sources: ZTE white paper, Huxiu (cold plate, immersion, CDU "冷量分配单元"). Lenovo TW: "直接水冷模組" (src, L-HW-TW). |

#### D. Cabling and network

| # | English | 简体中文 | Pinyin | Taiwan variant | Status | Source | Notes |
|---|---|---|---|---|---|---|---|
| 95 | network cable | 网线 / 以太网线缆 | wǎngxiàn | 網路線 | common usage, not sourced | none | |
| 96 | patch cord | 跳线 / 接插线 | tiàoxiàn / jiēchāxiàn | 跳線 / 接插線 | sourced | H3C-OPT / CSCO-CN / CSCO-TW | Cisco uses 接插线 in both CN and TW. H3C uses 跳线. |
| 97 | fiber | 光纤 | guāngxiān | 光纖 (src) | sourced | CSCO-CN / CSCO-TW / H3C-OPT | |
| 98 | single-mode | 单模 | dānmó | 單模 (src) | sourced | CSCO-CN / CSCO-TW / H3C-OPT | |
| 99 | multimode | 多模 | duōmó | 多模 (src) | sourced | CSCO-CN / CSCO-TW / H3C-OPT | |
| 100 | fiber jumper | 光纤跳线 | guāngxiān tiàoxiàn | 光纖跳線 | single source | H3C-OPT | Page has 跳线 and 光纤; the compound 光纤跳线 not seen verbatim |
| 101 | connector | 连接器 | liánjiēqì | 聯結器 (src; Cisco TW) | sourced | CSCO-CN / CSCO-TW | Cisco TW uses simplified-style 聯結器. 連接器 is also common. |
| 102 | patch panel | 配线架 | pèixiànjià | 配線架 | common usage, not sourced | none | Cisco's page uses 隔板 for a fiber adapter, which is not the same thing |
| 103 | ODF | ODF / 光纤配线架 | ODF | ODF / 光纖配線架 | common usage, not sourced | none | English abbreviation |
| 104 | switch | 交换机 | jiāohuànjī | 交換器 | sourced (CN) | HW-CE-OPT / HW-CE-DAC | Seen in Huawei zh titles "CloudEngine…系列交换机". TW 交換器 unsourced. |
| 105 | top-of-rack switch | 架顶交换机 / TOR 交换机 | jiàdǐng jiāohuànjī | 機櫃頂端交換器 | common usage, not sourced | none | |
| 106 | port | 端口 / 接口 | duānkǒu / jiēkǒu | 連接埠 / 埠 | sourced | H3C-OPT / L-REAR | H3C "端口"; Lenovo "接口", "以太网接口". Lenovo TW "序列埠模組" (src, L-HW-TW) shows 埠. |
| 107 | link down | 链路 Down / 链路中断 | liànlù down | 連線中斷 | common usage, not sourced | none | H3C-OPT has the noun 链路 only. Huawei snippet uses English "error-down". |
| 108 | uplink | 上行链路 / 上联口 | shàngxíng liànlù | 上行鏈路 | common usage, not sourced | none | |
| 109 | VLAN | VLAN | VLAN | VLAN | common usage, not sourced | none | English abbreviation |
| 110 | IP address | IP 地址 | IP dìzhǐ | IP 位址 | common usage, not sourced | none | CN 地址 / TW 位址 is a well-known split, but unsourced here |
| 111 | MAC address | MAC 地址 | MAC dìzhǐ | MAC 位址 | common usage, not sourced | none | |
| 112 | out-of-band management | 带外管理 | dàiwài guǎnlǐ | 頻外管理 / 帶外管理 | sourced | HW-CLOUD / ALI-BMS | Huawei Cloud: "不支持带外管理". Alibaba BMS has "带外托管/带外控制台" (snippet). |
| 113 | management port | 管理网口 / 系统管理端口 | guǎnlǐ wǎngkǒu | 管理埠 | single source | L-REAR | Lenovo: "XCC 系统管理端口"; 管理网口 unsourced |
| 114 | console port | Console 口 / 串口 | Console kǒu / chuànkǒu | 主控台連接埠 / 序列埠 | common usage, not sourced | none | TW "序列埠" for serial port (src, L-HW-TW) |
| 115 | DAC | 高速电缆 / 直连铜缆 (DAC) | gāosù diànlǎn | 高速纜線 | single source (snippet) | HW-CE-DAC | EN pair title "Copper Cable". Engineers also say DAC. |
| 116 | AOC | 有源光缆 / AOC 光线缆 | yǒuyuán guānglǎn | 主動式光纜 | sourced (CN) | H3C-OPT / HW-CE-DAC | H3C: "有源光缆（AOC）"; Huawei: "AOC光线缆" |
| 117 | label | 标签 | biāoqiān | 標籤 | single source | L-INST | "装回所有安全罩、防护装置、标签和地线" |
| 118 | bend radius | 弯曲半径 | wānqū bànjìng | 彎曲半徑 | sourced | JNPR | "请勿将光纤电缆弯曲超过其最小弯曲半径" |
| 119 | optical power | 光功率 | guānggōnglǜ | 光功率 | sourced | H3C-OPT | "接收光功率过低". Cisco zh uses 光信号 instead (CSCO-CN). |
| 120 | fiber cleaning | 光纤清洁 | guāngxiān qīngjié | 光纖清潔 (src) | sourced | CSCO-CN / CSCO-TW / JNPR | Cisco TW also uses 清洗 |

#### E. Safety

| # | English | 简体中文 | Pinyin | Taiwan variant | Status | Source | Notes |
|---|---|---|---|---|---|---|---|
| 121 | ESD | 静电放电 / 静电释放 | jìngdiàn fàngdiàn / jìngdiàn shìfàng | 靜電放電 (src) | sourced | L-INST-TW / L-INST / INSPUR | Lenovo CN avoids 静电放电 and says 静电释放; Inspur manuals have a "静电放电" chapter (snippet) |
| 122 | antistatic wrist strap | 防静电腕带 / 静电释放腕带 / 防静电手环 | fáng jìngdiàn wàndài | 靜電放電腕帶 (src) | sourced | L-INST / L-INST-TW / INSPUR | Lenovo CN: "静电释放腕带"; Inspur: 防静电腕带, 防静电手环 |
| 123 | antistatic bag | 防静电包装 / 防静电袋 | fáng jìngdiàn bāozhuāng | 防靜電保護袋 (src) | sourced | L-INST / L-INST-TW / INSPUR | |
| 124 | antistatic mat | 防静电垫 (Inspur: 导电泡沫垫) | fáng jìngdiàn diàn | 防靜電墊 | single source (snippet) | INSPUR | The Inspur snippet says 导电泡沫垫 (conductive foam pad). 防静电垫 is unsourced. |
| 125 | electric shock | 触电 / 电击 | chùdiàn / diànjī | 觸電 / 電擊 | common usage, not sourced | none | Not on the opened Lenovo pages |
| 126 | lockout/tagout | 上锁挂牌 (LOTO) | shàngsuǒ guàpái | 上鎖掛籤 | common usage, not sourced | none | |
| 127 | PPE | 个人防护装备 | gèrén fánghù zhuāngbèi | 個人防護裝備 | common usage, not sourced | none | |
| 128 | fire suppression | 气体灭火系统 | qìtǐ mièhuǒ xìtǒng | 氣體滅火系統 | common usage, not sourced | none | GB-EN lists the gas fire extinguishing code GB 50370-2005; Chinese name not on an opened page |
| 129 | emergency power off | 紧急断电 (EPO) | jǐnjí duàndiàn | 緊急斷電 | common usage, not sourced | none | |

#### F. Extra terms seen in sources (useful for term cards)

| # | English | 简体中文 | Pinyin | Taiwan variant | Status | Source | Notes |
|---|---|---|---|---|---|---|---|
| 130 | air baffle | 导风罩 | dǎofēngzhào | 空氣擋板 (src) | sourced | L-MEM / L-HW-TW | |
| 131 | rack latch | 机架滑锁 | jījià huásuǒ | 機架閂鎖 (src) | sourced | L-HW / L-HW-TW | |
| 132 | front I/O module | 正面 I/O 模块 | zhèngmiàn I/O mókuài | 正面 I/O 模組 (src) | sourced | L-FRONT / L-HW-TW | |
| 133 | Ethernet port | 以太网接口 | yǐtàiwǎng jiēkǒu | 乙太網路埠 | single source | L-REAR | TW unsourced |
| 134 | PCIe slot | PCIe 插槽 | PCIe chācáo | PCIe 插槽 | single source | L-REAR | |
| 135 | OCP module | OCP 模块 | OCP mókuài | OCP 模組 (src) | sourced | L-REAR / L-HW-TW | |
| 136 | standby | 待机 | dàijī | 待機 | single source | L-PWR | |
| 137 | drive activity LED | 硬盘活动 LED | yìngpán huódòng LED | 硬碟活動 LED | single source | L-FRONT | |
| 138 | problem determination | 问题确定 | wèntí quèdìng | 問題判斷 | single source | L-PD | Lenovo-specific wording |
| 139 | laser warning (optics) | 激光 | jīguāng | 雷射 | single source | JNPR | "请勿直视光纤收发器…末端" |
| 140 | hot-plug NVMe (notification-based) | 通知式热插拔 | tōngzhī shì rèchābá | 通知式熱插拔 | single source (snippet) | HW-STOR | Huawei NVMe SSD wording |
| 141 | local disk fault: no hot-swap, power down | 本地盘故障不支持热插拔，需下电更换 | běndìpán gùzhàng bù zhīchí rèchābá, xū xiàdiàn gēnghuàn | n/a | sourced | HW-CLOUD | Useful sentence pattern |
| 142 | bare metal server | 裸金属服务器 | luǒ jīnshǔ fúwùqì | 裸機伺服器 / 裸金屬伺服器 | sourced | HW-CLOUD | Alibaba: 弹性裸金属服务器 (ALI-BMS) |

### Inferences
- Mainland vendors differ among themselves. Lenovo uses 电源模块, 转接卡 and 警报; Huawei and H3C use 告警, 风扇模块 and 盘位; Dell uses 电源设备单元 and 冷却风扇; Inspur uses 托架 and 风扇模组. A candidate should recognise all of them and match the client's vendor.
- The strongest verified mainland/Taiwan contrasts, all from the same Lenovo manual in two languages, are: 转接卡 / 擴充卡, 电源模块 / 電源供應器, 散热器 / 散熱槽, 内存 / 記憶體, 热插拔 / 熱抽換, 静电释放腕带 / 靜電放電腕帶, and 接口 / 埠 (port).
- Bare-term cards for chassis, BIOS, PDU, UPS, ECC, VLAN, ODF, SOP, TPM, FRU and GPU can show the English abbreviation as the working term. See Q3.

### Gaps
- No readable Huawei or xFusion FusionServer zh/en page was obtained, because the support site renders by JavaScript. Huawei wording is therefore only from titles and snippets. Opening it in a browser would let someone confirm 风扇模块, 电源模块, 主板, 超级电容 and the iBMC alarm terms.
- No readable Dell zh-cn or zh-tw page (403), no Inspur PDF text (binary), and no H3C manual (login wall).
- GB 50174-2017 Chinese clause text was not retrievable, so the Chinese equivalents for GB's chapter and term entries are not verified.

---

## Key question 2: Where do mainland and Taiwan usage clearly differ?

### Takeaway
Only the pairs marked "(src)" were seen on opened zh-TW pages. They come from Lenovo's SR650 V3 manual (and its SR655 messages page) and Cisco's fiber-cleaning page. Other Taiwan variants in the table are well-known conventions and are not sourced.

### Cited Findings
- Riser card: CN 转接卡, TW 擴充卡 — [L-HW](https://pubs.lenovo.com/sr650-v3/zh-CN/hardware_replacement_procedures); [L-HW-TW](https://pubs.lenovo.com/sr650-v3/zh-TW/hardware_replacement_procedures)
- PSU: CN 电源模块 (title "更换电源模块单元"), TW 電源供應器 — same two pages
- Heatsink: CN 散热器, TW 散熱槽 on the Lenovo page — same two pages
- Hot-swap: CN 热插拔, TW 熱抽換 — [L-INST](https://pubs.lenovo.com/sr650-v3/zh-CN/installation_guidelines); [L-INST-TW](https://pubs.lenovo.com/sr650-v3/zh-TW/installation_guidelines)
- ESD strap: CN 静电释放腕带, TW 靜電放電腕帶; antistatic bag CN 防静电包装, TW 防靜電保護袋 — same two pages
- Memory: CN 内存 / 内存条, TW 記憶體 / 記憶體模組 — [L-BMC](https://pubs.lenovo.com/sr655/zh-CN/bmc_error_messages); [L-BMC-TW](https://pubs.lenovo.com/sr655/zh-TW/bmc_error_messages)
- Motherboard: CN 主板 (Lenovo CN also "系统板/主板组合件"), TW 主機板組件 — [L-COMP](https://pubs.lenovo.com/sr650-v3/zh-CN/server_components); [L-HW-TW](https://pubs.lenovo.com/sr650-v3/zh-TW/hardware_replacement_procedures)
- Event log: both 事件日志 / 事件日誌, with SEL as 系统事件日志 / 系統事件日誌 — L-BMC, L-BMC-TW
- Connector: Cisco's zh-TW page uses 聯結器 and 接插線, matching the CN page's wording — [CSCO-CN](https://www.cisco.com/c/zh_cn/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html); [CSCO-TW](https://www.cisco.com/c/zh_tw/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html). Do not assume every Taiwan page uses 跳接線.

### Inferences
- The reader targets mainland clients, so Taiwan variants are secondary. Show them as a small "TW" field on cards, and tag the unsourced ones.

### Gaps
- IP address / MAC address (地址 vs 位址), switch (交换机 vs 交換器), server (服务器 vs 伺服器), and software/process terms were not verified on any zh-TW page.

---

## Key question 3: Which terms do Chinese engineers just say in English?

### Takeaway
BMC, BIOS, RAID, PDU, UPS, ECC, POST, VLAN, GPU, NIC, HBA, DAC, AOC, ODF, SOP, TPM, FRU, LED, PCIe, CPU, SSD are written or spoken as English abbreviations, often inside Chinese sentences. Opened pages confirm this for several of them.

### Cited Findings
- "BMC" is left in English in Lenovo zh-CN page titles and body: "BMC 错误消息" — [L-BMC](https://pubs.lenovo.com/sr655/zh-CN/bmc_error_messages)
- Huawei and H3C name their own BMC "iBMC" in Chinese text: "iBMC的Web管理界面查看告警信息" — [H3C-ALM](https://www.h3c.com/cn/d_202104/1397764_30005_0.htm)
- POST appears in English in Chinese alarm names: "系统POST检测到无内存" — H3C-ALM
- RAID appears in Chinese headings: "配置RAID控制标卡" (Huawei title, search result) — [HW-2288-ZH](https://support.huawei.com/enterprise/zh/doc/EDOC1000163545/39850764); and "更换 M.2 硬盘和 M.2 硬盘背板" etc. with LED/PCIe/OCP/GPU in English — L-HW, L-REAR, L-HW-TW
- AOC appears in parentheses: "有源光缆（AOC）" — [H3C-OPT](https://h3c.com/cn/d_202208/1666054_30005_0.htm)
- Vendor naming: Huawei iBMC; H3C HDM (named in my query only, not seen in page text); Lenovo XCC ("XCC 系统管理端口", L-REAR); Dell iDRAC (not opened).

### Inferences
- For PDU, UPS, VLAN, BIOS, ECC and SOP, no opened page shows the Chinese-language wording. Treat them as "English abbreviation, common usage, not sourced".

### Gaps
- None for this question beyond the unsourced items above.

---

## Key question 4: Coverage, caveats and what was not answered

### Takeaway
129 of the requested terms plus 13 extras are tabulated. About 55 requested terms have an opened or single source. The rest are "common usage, not sourced".

### Cited Findings
- GB 50174-2017 exists with the Chinese title 《数据中心设计规范》, effective 2018-01-01, replacing GB 50174-2008, and chapters on classification, siting, environment and ESD/earthing exist in the English edition — [GB-EN](https://codeofchina.com/standard/GB50174-2017.html); [GB-ZH](https://www.gongbiaoku.com/mobile/book/9cn191161ft)
- Some pages (Cisco CN/TW, Juniper zh) are translations of English originals. Juniper and Cisco's Chinese pages are vendor-published translations, not machine output, but they are less authoritative than native vendor manuals for server terms.

### Inferences
- The Cisco and Juniper wording (接插线, 光收发器, 联结器) is network-vendor style. Server-vendor pages (H3C 跳线, 光模块) are the better match for these clients.

### Gaps (Not answered)
Terms below have no opened or snippet source. The table gives only a best-known Chinese term, marked "common usage, not sourced".

- Parts: rack server (zh title), chassis, DIMM slot, hot spare, rebuild, degraded, BIOS, TPM, UID light, power button, serial number, asset tag, part number, FRU, spare part.
- Faults and work: reboot, reseat, root cause, RMA, dead on arrival, escalate, shift handover, on call, maintenance window, SOP, burn-in, decommission.
- Rack, power, cooling: cabinet (as 机柜), rack unit, rail kit, PDU, UPS (Chinese form), generator, A/B feed, redundancy (Chinese form), circuit breaker, blanking panel, cable tray.
- Cabling and network: network cable, patch panel, ODF, top-of-rack switch, link down, uplink, VLAN, IP address, MAC address, console port, fiber jumper (compound form).
- Safety: electric shock, lockout/tagout, PPE, fire suppression (Chinese name), emergency power off, antistatic mat (exact term).
- Taiwan variants for nearly all non-Lenovo/non-Cisco items.
- Not retrieved: Huawei/xFusion FusionServer zh and en pages (JavaScript site), Dell zh-cn/zh-tw pages (403), H3C manuals (login), Inspur PDF text, GB 50174 Chinese clause text, Alibaba BMS page (login), Chatsworth zh-cn PDF (404). Terms attributed to them rest on search snippets and should be re-checked in a browser.
