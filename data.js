window.PVPlatformData = {
  project: {
    title: "面向新型电力系统的频域增强预测与调度辅助平台",
    shortName: "光伏功率智能预测平台",
    subtitle: "基于跨变量频谱相干增强 CVSC-Transformer",
    code: "CRAIC2026X2QL8183",
    school: "西南大学",
    advisor: "韩先锋",
    status: "Neurocomputing 二轮审核中",
    competition: "中国机器人及人工智能大赛 · 人工智能创新赛",
    promise: "真实多数据集验证 · 平台原型成品 · 调度辅助导向",
  },
  overview: {
    proofMetrics: [
      {
        label: "Dataset3 · 3 小时跨季平均 MSE",
        value: "0.2798",
        detail: "相较 iTransformer 下降 7.6%，证明中期预测窗口下的稳定优势。",
      },
      {
        label: "Dataset4 · 综合平均 MSE",
        value: "0.152",
        detail: "在高波动工业场景中保持较优结果，体现复杂天气鲁棒性。",
      },
      {
        label: "Dataset4 · 单样本推理时延",
        value: "4.018 ms",
        detail: "仍处于站端可部署范围，适合滚动修正和辅助调度。",
      },
      {
        label: "Dataset0 · 秋季 30 分钟 R²",
        value: "0.9428",
        detail: "在稳定天气中对峰值和周期结构具有较强拟合能力。",
      },
    ],
    challengeChain: [
      {
        title: "问题重要性",
        detail:
          "高比例新能源并网条件下，预测误差会直接放大备用配置压力、储能调节成本与弃光风险。",
      },
      {
        title: "方法差异性",
        detail:
          "项目由时域拟合扩展为跨变量谱相干建模，显式刻画辐照度、温度、湿度与功率的频域耦合关系。",
      },
      {
        title: "平台完成度",
        detail:
          "平台已具备场景切换、窗口联动、风险提示和调度建议输出能力，形成完整原型系统。",
      },
    ],
    proofPillars: [
      {
        title: "频域增强建模",
        detail:
          "CVSC-Transformer 通过 FFT、复频谱双分支和变量轴注意力增强复杂天气下的趋势保持、峰值定位与结构解释能力。",
      },
      {
        title: "多场景业务协同",
        detail:
          "平台输出覆盖电网调度、光储协同、站端运维和虚拟电厂等典型场景，预测结果可继续流向具体业务动作。",
      },
      {
        title: "系统原型成型",
        detail:
          "平台界面将算法、实验、解释、风险和建议整合为统一联动界面，形成可离线演示的完整原型。",
      },
    ],
    liveModules: [
      "三类天气扰动场景切换",
      "15 / 60 / 180 分钟前瞻窗口联动",
      "预测曲线、频谱重点与风险等级同步刷新",
      "储能建议与调度语义直接输出",
    ],
    journey: [
      {
        index: "01",
        title: "背景总览",
        detail: "展示问题背景、平台定位与频谱-功率联动主舞台。",
        href: "./overview.html",
      },
      {
        index: "02",
        title: "实验验证",
        detail: "展示多数据集、多时长、季节鲁棒性与谱相干解释证据。",
        href: "./analytics.html",
      },
      {
        index: "03",
        title: "技术路线",
        detail: "展示多源输入、频域建模、系统分层与闭环输出链路。",
        href: "./architecture.html",
      },
      {
        index: "04",
        title: "应用价值",
        detail: "展示调度建议、业务场景、落地路径与后续扩展方向。",
        href: "./dispatch.html",
      },
    ],
    backgroundStats: [
      {
        label: "全国太阳能装机",
        value: "9.5 亿千瓦",
        detail: "截至 2026 年 3 月底，我国太阳能发电装机规模已进入高比例新能源并网阶段。",
      },
      {
        label: "同比增速",
        value: "43.4%",
        detail: "装机高速增长意味着预测误差会更快传导到备用、储能与新能源消纳环节。",
      },
      {
        label: "政策节点",
        value: "2026.05.08",
        detail: "国家层面正式提出推动智能调度、源网荷储协同和能源数字化平台建设。",
      },
      {
        label: "全球太阳能增量",
        value: "600 TWh",
        detail: "IEA 指出太阳能仍是未来几年全球可再生能源扩张的最主要牵引力量之一。",
      },
    ],
    backgroundDrivers: [
      {
        tag: "并网压力",
        title: "预测误差会直接放大备用配置、储能调节和弃光风险",
        detail:
          "在高比例新能源并网条件下，光伏功率预测已经不只是一个模型分数问题，而是会直接影响电网安全边界和新能源消纳效率的运行问题。",
        points: [
          { label: "直接影响", value: "备用容量配置、储能充放电安排、日内计划修正与弃光控制。" },
          { label: "核心矛盾", value: "功率波动越大，系统越需要更快响应、更稳结果和更清晰的风险边界。" },
        ],
      },
      {
        tag: "气象耦合",
        title: "功率并非单变量变化，而是多气象因素共同作用的结果",
        detail:
          "辐照度、温度、湿度、云量与功率之间既存在周期结构，也存在明显相位错位和扰动叠加，单看时域同位置变化很难把关系表达清楚。",
        points: [
          { label: "结构特征", value: "波动性、周期性、不确定性与相位错位同时存在。" },
          { label: "建模要求", value: "不仅要预测数值，还要说明趋势、峰值和扰动频带为什么会发生变化。" },
        ],
      },
      {
        tag: "政策牵引",
        title: "人工智能与能源双向赋能正在从方向性要求走向平台建设",
        detail:
          "行动方案明确强调大模型、智能调度、源网荷储协同和能源数字化平台，预测能力需要能进入业务闭环，而不是停留在论文图表。",
        points: [
          { label: "政策关键词", value: "智能调度、源网荷储协同、能源数字化平台、实时业务接入。" },
          { label: "平台要求", value: "预测结果需要进入系统闭环，并转化为可执行的风险提示和调度语义。" },
        ],
      },
      {
        tag: "国际趋势",
        title: "太阳能扩张越快，系统对预测精度、解释和部署效率的要求越高",
        detail:
          "国际综述和行业报告都在强调，未来高水平模型不能只追求单点精度，还要兼顾跨场景泛化、解释能力和工程可部署性。",
        points: [
          { label: "行业共识", value: "更准、更稳、更可解释、更适合在线部署，缺一不可。" },
          { label: "工程目标", value: "把算法、实验结果和业务输出组织成统一的平台原型与应用链路。" },
        ],
      },
    ],
    researchGaps: [
      {
        tag: "方法演进",
        title: "研究路线已从统计模型发展到 Transformer、图结构与时频融合",
        detail:
          "物理模型、传统统计模型、深度学习模型和 Transformer 路线都在持续演进，但多数方法仍然把主要建模重点放在时间轴依赖上。",
        points: [
          { label: "已有进展", value: "Transformer、多源输入、频率增强与轻量化部署已经成为近两年的研究热点。" },
          { label: "当前局限", value: "变量之间跨频带、跨相位的耦合关系还没有被充分利用。" },
        ],
      },
      {
        tag: "关键不足",
        title: "时域主导路线难以显式刻画跨变量相位错位和谱相干关系",
        detail:
          "辐照度、温度、湿度和功率并不总是在同一时间位置同步变化，单纯依赖时域位置对齐容易掩盖关键依赖结构。",
        points: [
          { label: "表现形式", value: "峰值前移、局部波谷、天气扰动带来的错位关系在时域下容易被混合。" },
          { label: "需要回答", value: "哪些频带重要、变量之间如何耦合、为何在复杂天气下还能保持趋势稳定。" },
        ],
      },
      {
        tag: "项目切口",
        title: "本项目把“预测更准”扩展为“预测、解释和调度建议同时成立”",
        detail:
          "项目既关注频域增强建模本身，也把研究结果进一步组织成平台原型，使实验结论、结构解释和业务输出属于同一条表达链路。",
        points: [
          { label: "算法目标", value: "显式学习跨变量谱相干与关键频带权重，提升中长期趋势保持能力。" },
          { label: "平台目标", value: "把预测结果继续翻译成风险等级、储能建议和滚动修正语义。" },
        ],
      },
    ],
    projectPositioning: [
      {
        tag: "算法定位",
        title: "CVSC-Transformer 以频域增强回答多变量关系为何能被更好建模",
        detail:
          "模型通过 FFT、复频谱双分支和变量轴注意力保留周期结构、相位信息与跨变量频域耦合关系。",
        points: [
          { label: "核心机制", value: "频域映射、实部/虚部分支、谱相干建模、可学习频率权重。" },
          { label: "预期收益", value: "复杂天气下的趋势保持、峰值定位和结构解释能力同步提升。" },
        ],
      },
      {
        tag: "平台定位",
        title: "平台原型把算法结果组织成可理解、可扩展、可联动的系统表达",
        detail:
          "平台原型把背景、实验、技术路线和应用价值组织成统一链路，使预测结果能够继续走向解释输出与业务动作。",
        points: [
          { label: "系统目标", value: "形成从实验结论、结构解释到业务动作的连续输出链路。" },
          { label: "工程含义", value: "为后续接入实时数据、储能联动和在线接口保留清晰结构。" },
        ],
      },
      {
        tag: "目标场景",
        title: "项目立足于调度辅助、光储协同与站端运维等真实应用方向",
        detail:
          "从比赛作品阶段开始，平台就以业务闭环为目标组织输出，而不是把研究结论停留在离线实验阶段。",
        points: [
          { label: "当前状态", value: "完成离线实验验证、结构解释展示和联动原型演示。" },
          { label: "后续方向", value: "继续走向实时接口接入、风险量化与多场景业务联动。" },
        ],
      },
    ],
  },
  evidence: {
    datasetCards: [
      {
        name: "Dataset0",
        note: "15 分钟工业高频数据",
        mse: "0.221",
        result: "适合检验短时与多时长窗口下的趋势保持能力。",
      },
      {
        name: "Dataset1",
        note: "1 小时公开基准数据",
        mse: "0.094",
        result: "在周期结构更清晰的公开基准上保持稳定最优或并列最优。",
      },
      {
        name: "Dataset2",
        note: "DKASC 公开光伏数据",
        mse: "0.029",
        result: "体现跨数据集泛化能力，避免模型只适配单一工业样本。",
      },
      {
        name: "Dataset4",
        note: "1 小时高波动工业场景",
        mse: "0.152",
        result: "在复杂天气与高波动工况下仍保持竞争力。",
      },
    ],
    comparisonByHorizon: {
      "15": [
        { model: "iTransformer", value: 0.1104, color: "#90d6b0" },
        { model: "Ours", value: 0.1123, color: "#6dc4ff" },
        { model: "iReformer", value: 0.1145, color: "#cfa1ff" },
        { model: "PatchTST", value: 0.1148, color: "#ffd17b" },
      ],
      "60": [
        { model: "Ours", value: 0.2333, color: "#6dc4ff" },
        { model: "iTransformer", value: 0.2473, color: "#90d6b0" },
        { model: "iReformer", value: 0.2607, color: "#cfa1ff" },
        { model: "PatchTST", value: 0.2621, color: "#ffd17b" },
      ],
      "180": [
        { model: "Ours", value: 0.5197, color: "#6dc4ff" },
        { model: "iTransformer", value: 0.5456, color: "#90d6b0" },
        { model: "iReformer", value: 0.6109, color: "#cfa1ff" },
        { model: "PatchTST", value: 0.6357, color: "#ffd17b" },
      ],
    },
    seasonalHeatmap: {
      columns: ["30 分钟", "60 分钟", "90 分钟"],
      rows: [
        { label: "春季", values: [0.8818, 0.8224, 0.7566] },
        { label: "夏季", values: [0.8684, 0.8012, 0.7047] },
        { label: "秋季", values: [0.9428, 0.9072, 0.8696] },
        { label: "冬季", values: [0.9317, 0.8995, 0.8674] },
      ],
    },
    spectralMatrix: {
      columns: ["日周期", "半日周期", "扰动频带", "高频"],
      rows: [
        { label: "辐照度", values: [0.94, 0.81, 0.42, 0.18] },
        { label: "温度", values: [0.86, 0.76, 0.31, 0.12] },
        { label: "湿度", values: [0.79, 0.67, 0.46, 0.21] },
        { label: "功率", values: [0.97, 0.84, 0.39, 0.09] },
      ],
    },
    ablation: [
      { name: "Wo_Spectral", d1mse: 7.74, d1mae: 5.88, d4mse: 9.54, d4mae: 10.76 },
      { name: "Wo_Freq_Weights", d1mse: 0.46, d1mae: 0.57, d4mse: 0.64, d4mae: 0.94 },
      { name: "Wo_Complex", d1mse: 3.15, d1mae: 1.88, d4mse: 9.23, d4mae: 12.21 },
      { name: "Time-Domain", d1mse: -0.85, d1mae: 1.31, d4mse: -0.32, d4mae: 8.11 },
    ],
    complexity: [
      { model: "Informer", params: 11.35, flops: 0.051, train: 129.27, infer: 7.143 },
      { model: "PatchTST", params: 6.37, flops: 0.03, train: 32.58, infer: 1.976 },
      { model: "iTransformer", params: 6.35, flops: 0.114, train: 22.06, infer: 1.913 },
      { model: "iReformer", params: 5.82, flops: 0.114, train: 43.72, infer: 4.89 },
      { model: "Ours", params: 7.72, flops: 0.167, train: 50.08, infer: 4.018 },
    ],
    conclusions: [
      {
        title: "中长期窗口下优势更明显",
        detail: "随着前瞻窗口拉长，频域建模在周期结构保持上的优势开始显著超过纯时域跟踪。",
      },
      {
        title: "谱相干模块是核心增益来源",
        detail: "消融结果显示，一旦移除跨变量谱相干建模，性能退化最明显，证明创新模块并非装饰性设计。",
      },
      {
        title: "解释能力与精度增益同时成立",
        detail: "频谱相干矩阵、频率权重和时域/频域图共同构成了方法有效性的可视化证据链。",
      },
      {
        title: "部署代价可接受",
        detail: "虽然 Ours 并非最轻量基线，但推理时延仍处于站端可部署范围，适合调度辅助场景。",
      },
    ],
  },
  architecture: {
    flow: [
      {
        step: "01",
        title: "多源数据接入",
        detail: "历史功率、气象观测、天气预报和设备状态进入统一输入口径。",
      },
      {
        step: "02",
        title: "数据治理与对齐",
        detail: "完成时间对齐、异常处理、切片建窗、标准化与分布漂移缓解。",
      },
      {
        step: "03",
        title: "频域增强建模",
        detail: "通过 FFT、复频谱双分支和变量轴注意力学习跨变量频域依赖。",
      },
      {
        step: "04",
        title: "预测与解释输出",
        detail: "生成多步功率预测、误差评估、谱相干解释与关键频带关注结果。",
      },
      {
        step: "05",
        title: "风险预警与调度建议",
        detail: "把预测结果转换成储能动作、备用安排和日内修正建议。",
      },
    ],
    supports: [
      {
        tag: "A",
        title: "评价指标层",
        detail: "MSE、MAE、R²、多数据集和多时长结果共同给出精度、稳定性与泛化表现。",
      },
      {
        tag: "B",
        title: "解释证据层",
        detail: "时域图、频域图、谱相干热力图和频率权重共同展示模型对周期结构与扰动频带的学习结果。",
      },
      {
        tag: "C",
        title: "平台表达层",
        detail: "平台界面将曲线、指标、结构图和业务输出整合为统一联动界面，形成完整系统原型。",
      },
    ],
    methodSteps: [
      {
        step: "A",
        title: "频域映射",
        detail: "先把功率与气象序列从时域映射到频域，让原本隐含的周期结构显式可见。",
      },
      {
        step: "B",
        title: "实部 / 虚部分支编码",
        detail: "分别保留幅值与相位信息，避免关键时间定位关系在单一实值表示中丢失。",
      },
      {
        step: "C",
        title: "变量轴注意力",
        detail: "让模型直接学习辐照度、温度、湿度与功率输出之间的频谱耦合关系。",
      },
      {
        step: "D",
        title: "可学习频率权重",
        detail: "自动突出主周期、半日周期和关键扰动频带，实现精度与解释同步增强。",
      },
      {
        step: "E",
        title: "时域重建与业务输出",
        detail: "预测结果重新映射为功率曲线、风险等级、储能动作和日内修正建议。",
      },
    ],
    layers: [
      {
        name: "数据层",
        detail: "负责采集历史功率、气象观测、天气预报与设备状态等多源输入。",
      },
      {
        name: "引擎层",
        detail: "由 RevIN、FFT、CVSC-Transformer 和指标评估模块组成核心计算链路。",
      },
      {
        name: "决策层",
        detail: "将结果转换成可视化展示、风险预警、储能建议和日内修正辅助。",
      },
    ],
    principles: [
      {
        title: "真实性约束表达",
        detail: "论文图、实验图与原型图共同支撑方法、结果与系统完成度的连续表达。",
      },
      {
        title: "多窗口驱动决策",
        detail: "平台输出覆盖短时修正、中短期预留与中期风险预案的多窗口结果。",
      },
      {
        title: "平台原型贯通业务",
        detail: "统一的视觉语言、场景联动和决策输出使研究成果能够直接映射到调度、储能与运维场景。",
      },
    ],
    innovations: [
      {
        label: "创新点 1",
        title: "跨变量谱相干建模",
        detail: "把光伏预测的建模重点从时间依赖转向频域耦合，更贴近变量之间的物理联系。",
      },
      {
        label: "创新点 2",
        title: "相位保持双分支",
        detail: "以实部和虚部分支分开编码，在波峰、波谷和天气扰动时间定位上更稳健。",
      },
      {
        label: "创新点 3",
        title: "可学习频率权重",
        detail: "自动突出高价值频带，使模型既能保趋势，又能聚焦关键扰动。",
      },
      {
        label: "创新点 4",
        title: "平台化系统表达",
        detail: "把算法结果提升为带有风险预警、建议语义和交互展示的系统原型。",
      },
    ],
  },
  dispatch: {
    impactCards: [
      {
        title: "电网调度",
        tag: "调度端",
        detail:
          "在日内排程和高比例新能源并网场景中，平台输出可以作为备用安排、计划修正和新能源消纳控制的重要辅助输入。",
        points: [
          { label: "典型场景", value: "午后云量突变、峰值提前或中期风险抬升时，需要快速调整备用与滚动修正节奏。" },
          { label: "平台输出", value: "风险等级、峰值时刻变化、趋势判断和备用压力提示。" },
          { label: "直接价值", value: "减少因预测偏差带来的备用冗余和调度被动性，提高新能源消纳效率。" },
        ],
      },
      {
        title: "光储协同",
        tag: "站端",
        detail:
          "当 60 分钟和 180 分钟窗口显示不确定性抬升时，平台可以把预测趋势继续翻译成储能预留、削峰和平滑参与度建议。",
        points: [
          { label: "典型场景", value: "中短期波动放大、午间峰值偏移或局部扰动频带持续抬升。" },
          { label: "平台输出", value: "储能待机、预充、平抑或强介入等动作建议及其触发依据。" },
          { label: "直接价值", value: "把预测能力直接接到储能安全边界、收益调度和功率平滑需求上。" },
        ],
      },
      {
        title: "运维诊断",
        tag: "运维端",
        detail:
          "预测偏差、频带异常和天气扰动模式可以与设备日志、传感器状态和站端运行记录结合，辅助识别问题来源。",
        points: [
          { label: "典型场景", value: "同样是功率偏差，既可能来自天气突变，也可能来自设备状态异常或采样漂移。" },
          { label: "平台输出", value: "高频抑制异常、扰动频带抬升、局部偏差持续放大的结构提示。" },
          { label: "直接价值", value: "让预测平台具备辅助诊断和运行校核能力，而不是只给出一条结果曲线。" },
        ],
      },
      {
        title: "虚拟电厂",
        tag: "聚合侧",
        detail:
          "在更复杂的聚合运营场景中，平台输出可以继续转译为资源匹配、偏差控制和风险边界语言，为多资源统一调度提供可信输入。",
        points: [
          { label: "典型场景", value: "多资源统一出清、现货偏差控制和聚合侧的中期风险预案管理。" },
          { label: "平台输出", value: "趋势区间、风险等级、可调资源预留需求和策略化动作建议。" },
          { label: "直接价值", value: "证明这套方法具备继续走向虚拟电厂和源网荷储联动场景的扩展潜力。" },
        ],
      },
    ],
    roadmap: [
      {
        phase: "Phase 1",
        title: "平台原型固化",
        detail: "继续完善平台原型、联动界面与展示资产，形成稳定的离线演示成品。",
        points: [
          { label: "重点建设", value: "联动展示逻辑、实验图表资产、系统闭环表达和高稳定性交互细节。" },
          { label: "阶段目标", value: "形成结构清晰、口径统一、可离线运行的平台原型成品。" },
        ],
      },
      {
        phase: "Phase 2",
        title: "实时接口接入",
        detail: "接入站端实时功率、气象与设备数据，升级为在线预测演示平台。",
        points: [
          { label: "重点建设", value: "实时数据接入、结果存储、任务调度、接口封装与持续更新展示。" },
          { label: "阶段目标", value: "让平台从离线结果展示升级为可连续运行的在线预测原型。" },
        ],
      },
      {
        phase: "Phase 3",
        title: "业务联动落地",
        detail: "进一步联动储能控制、调度修正和风险预警模块，形成实用型辅助决策工具。",
        points: [
          { label: "重点建设", value: "储能控制联动、调度修正闭环、风险量化与多场景策略输出。" },
          { label: "阶段目标", value: "把预测平台逐步推进为站端或调度侧可使用的辅助决策工具。" },
        ],
      },
    ],
    future: [
      {
        title: "算法继续增强",
        detail: "引入概率预测、不确定性估计与在线自适应更新，使结果更适合直接调度使用。",
        points: [
          { label: "扩展方向", value: "概率预测区间、风险量化指标和在线自适应更新机制。" },
          { label: "预期收益", value: "让平台输出从规则化提示升级为更适合调度端直接采用的可信结果。" },
        ],
      },
      {
        title: "系统持续补齐",
        detail: "完善权限、任务管理、结果存储与接口层，提升长期运行能力。",
        points: [
          { label: "扩展方向", value: "用户权限、任务管理、结果存储、日志追踪和系统监控能力。" },
          { label: "预期收益", value: "为平台从比赛原型向长期运行系统过渡提供工程基础。" },
        ],
      },
      {
        title: "场景进一步扩展",
        detail: "向光储协同、虚拟电厂、风光融合与源网荷储联动场景演化。",
        points: [
          { label: "扩展方向", value: "光储协同、虚拟电厂、风光融合和源网荷储联动等更复杂业务场景。" },
          { label: "预期收益", value: "使项目从单一光伏预测原型继续演化为更完整的新能源智能决策工具。" },
        ],
      },
    ],
    closing:
      "本项目已完成从频域增强预测模型到调度辅助平台原型的关键跨越，具备向站端运行、光储协同和调度业务继续推进的基础。",
  },
  demo: {
    scenarios: {
      clear: {
        label: "晴空稳态",
        summary: "周期结构清晰、辐照变化平滑，适合观察模型对日周期与半日周期的捕捉效果。",
        horizons: {
          "15": {
            title: "15 分钟滚动预测",
            nextPower: "12.8 MW",
            nextDelta: "较上一时段上升 0.6 MW",
            peakTime: "13:30",
            peakNote: "峰值位置稳定，适合按基准计划调度",
            risk: "低",
            warning: "天气扰动较小，预测区间较窄，可按日内基准计划执行。",
            storage: "储能待机",
            dispatch: "优先保留机动容量，不需要提前强介入。",
            confidenceText: "短时场景跟踪性强，适合用于滚动修正。",
            labels: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"],
            forecast: [0.8, 1.5, 2.7, 4.6, 7.4, 10.7, 12.9, 13.9, 14.6, 14.0, 12.8, 10.5],
            actual: [0.7, 1.4, 2.5, 4.4, 7.2, 10.4, 12.7, 14.1, 14.8, 14.4, 13.1, 10.8],
            confidence: [0.87, 0.88, 0.9, 0.91, 0.93, 0.94, 0.95, 0.95, 0.94, 0.92, 0.9, 0.88],
          },
          "60": {
            title: "60 分钟前瞻预测",
            nextPower: "12.1 MW",
            nextDelta: "预测曲线略更平滑，误差带适度放宽",
            peakTime: "13:20",
            peakNote: "峰值仍稳定，但峰值附近误差略有扩大",
            risk: "低",
            warning: "中短期预测仍较稳定，可作为日内排程和储能预备输入。",
            storage: "轻度待命",
            dispatch: "建议保留少量调节能力，以应对云量轻微变化。",
            confidenceText: "60 分钟场景更强调平滑趋势把握。",
            labels: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"],
            forecast: [0.7, 1.3, 2.5, 4.2, 6.9, 9.9, 11.8, 12.7, 13.2, 12.7, 11.7, 9.8],
            actual: [0.7, 1.2, 2.4, 4.1, 7.1, 10.2, 12.1, 13.1, 13.6, 13.0, 12.0, 10.2],
            confidence: [0.8, 0.82, 0.84, 0.85, 0.87, 0.89, 0.9, 0.9, 0.88, 0.87, 0.85, 0.82],
          },
          "180": {
            title: "180 分钟中期预测",
            nextPower: "10.9 MW",
            nextDelta: "中期预测保持总体趋势稳定",
            peakTime: "13:00",
            peakNote: "峰值位置略前移，但整体趋势可靠",
            risk: "中低",
            warning: "中期预测以趋势为主，适合提前配置备用与储能策略。",
            storage: "储能预备",
            dispatch: "建议在午间前预留一定削峰空间。",
            confidenceText: "180 分钟场景更能体现频域建模优势。",
            labels: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"],
            forecast: [0.6, 1.1, 2.1, 3.7, 6.2, 8.9, 10.5, 11.2, 11.5, 10.9, 9.8, 8.5],
            actual: [0.7, 1.2, 2.4, 4.0, 6.7, 9.2, 10.9, 11.6, 11.9, 11.2, 10.1, 8.9],
            confidence: [0.7, 0.72, 0.74, 0.76, 0.79, 0.81, 0.82, 0.82, 0.8, 0.79, 0.76, 0.73],
          },
        },
        bands: {
          "15": [
            { label: "日周期主频", value: 41.5, note: "最强，模型主要抓住稳定日周期。" },
            { label: "半日周期", value: 24.7, note: "用于识别午前与午后出力变化。" },
            { label: "云层扰动频带", value: 18.2, note: "占比有限，天气扰动不强。" },
            { label: "高频抑制", value: 15.6, note: "短时跟踪更精准，噪声控制较稳。" },
          ],
          "60": [
            { label: "日周期主频", value: 43.1, note: "中短期预测更依赖稳定主周期。" },
            { label: "半日周期", value: 25.4, note: "用于修正午间峰值附近变化。" },
            { label: "云层扰动频带", value: 16.9, note: "扰动影响较弱。" },
            { label: "高频抑制", value: 14.6, note: "输出更平滑，适合调度输入。" },
          ],
          "180": [
            { label: "日周期主频", value: 47.8, note: "中期预测明显更依赖主周期结构。" },
            { label: "半日周期", value: 23.8, note: "保留午间峰值趋势。" },
            { label: "云层扰动频带", value: 14.2, note: "长时场景下被适度弱化。" },
            { label: "高频抑制", value: 14.2, note: "更关注稳定趋势而非局部抖动。" },
          ],
        },
      },
      cloudy: {
        label: "云团扰动",
        summary: "云层移动造成辐照度快速波动，更能体现相位保持与跨变量频谱依赖的价值。",
        horizons: {
          "15": {
            title: "15 分钟滚动预测",
            nextPower: "9.6 MW",
            nextDelta: "未来 2 小时存在二次波动",
            peakTime: "12:50",
            peakNote: "峰值更早出现，随后有云遮挡回落",
            risk: "中",
            warning: "建议关注局部云团扰动引发的短时偏差。",
            storage: "缓充待命",
            dispatch: "预留 8% 储能容量用于二次平滑。",
            confidenceText: "短时能跟上波动，但局部扰动会拉宽误差带。",
            labels: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"],
            forecast: [0.5, 1.0, 1.9, 3.4, 6.3, 9.5, 11.1, 11.9, 10.1, 11.4, 9.6, 8.2],
            actual: [0.5, 0.9, 1.8, 3.2, 6.7, 9.8, 10.8, 11.2, 9.5, 10.8, 9.0, 7.9],
            confidence: [0.82, 0.83, 0.84, 0.86, 0.87, 0.88, 0.89, 0.88, 0.84, 0.85, 0.82, 0.8],
          },
          "60": {
            title: "60 分钟前瞻预测",
            nextPower: "8.8 MW",
            nextDelta: "波动趋势可见，但误差带明显增宽",
            peakTime: "12:40",
            peakNote: "峰值提前，午后不确定性增大",
            risk: "中",
            warning: "建议开始滚动修正计划曲线，并监视云量变化。",
            storage: "预充待命",
            dispatch: "可提前进入保守调度模式。",
            confidenceText: "1 小时场景下对局部波谷的恢复难度上升。",
            labels: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"],
            forecast: [0.4, 0.8, 1.6, 2.9, 5.7, 8.4, 10.1, 10.9, 9.6, 10.2, 8.8, 7.6],
            actual: [0.5, 0.9, 1.8, 3.0, 6.0, 8.8, 10.4, 10.6, 9.0, 9.8, 8.4, 7.1],
            confidence: [0.75, 0.76, 0.78, 0.79, 0.81, 0.82, 0.83, 0.82, 0.79, 0.79, 0.76, 0.74],
          },
          "180": {
            title: "180 分钟中期预测",
            nextPower: "7.4 MW",
            nextDelta: "长时前瞻下更关注趋势，不追逐局部抖动",
            peakTime: "12:20",
            peakNote: "中期峰值判断仍有效，但局部回弹会被平滑处理",
            risk: "中高",
            warning: "建议将该结果作为风险区间输入，并结合备用与储能策略综合使用。",
            storage: "储能平抑",
            dispatch: "提前准备缓释策略，避免午后偏差放大。",
            confidenceText: "180 分钟场景展示频域方法对趋势维持的优势。",
            labels: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"],
            forecast: [0.3, 0.7, 1.3, 2.4, 4.6, 7.2, 8.6, 9.0, 8.1, 8.6, 7.4, 6.2],
            actual: [0.5, 0.8, 1.5, 2.7, 5.0, 7.7, 8.9, 8.7, 7.4, 8.0, 6.8, 5.9],
            confidence: [0.66, 0.68, 0.7, 0.72, 0.74, 0.75, 0.76, 0.75, 0.72, 0.72, 0.69, 0.67],
          },
        },
        bands: {
          "15": [
            { label: "日周期主频", value: 33.2, note: "主频仍在，但主导性低于稳态天气。" },
            { label: "半日周期", value: 22.1, note: "午前午后变化更明显。" },
            { label: "云层扰动频带", value: 28.6, note: "该频带显著抬升。" },
            { label: "高频抑制", value: 16.1, note: "防止输出过度抖动。" },
          ],
          "60": [
            { label: "日周期主频", value: 35.7, note: "主频结构仍然重要。" },
            { label: "半日周期", value: 21.3, note: "对午间前后波动进行修正。" },
            { label: "云层扰动频带", value: 27.2, note: "模型持续关注云层扰动。" },
            { label: "高频抑制", value: 15.8, note: "平衡稳定性与灵敏度。" },
          ],
          "180": [
            { label: "日周期主频", value: 39.4, note: "长时前瞻时主周期重新抬升。" },
            { label: "半日周期", value: 20.4, note: "保留午间峰值轮廓。" },
            { label: "云层扰动频带", value: 24.6, note: "更多作为风险参考而非逐点跟踪。" },
            { label: "高频抑制", value: 15.6, note: "长时预测更强调趋势稳定。" },
          ],
        },
      },
      front: {
        label: "强对流前沿",
        summary: "天气快速变化、噪声高、波动强，是最能体现鲁棒性与风险预警价值的场景。",
        horizons: {
          "15": {
            title: "15 分钟滚动预测",
            nextPower: "6.7 MW",
            nextDelta: "波动剧烈，需快速滚动修正",
            peakTime: "11:40",
            peakNote: "峰值提前结束，午后可能快速下探",
            risk: "高",
            warning: "建议发出功率偏差预警，进入主动监控状态。",
            storage: "主动介入",
            dispatch: "启用储能平抑策略，并缩短调度滚动周期。",
            confidenceText: "短时仍可跟踪，但误差带明显拉宽。",
            labels: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"],
            forecast: [0.4, 0.7, 1.4, 2.6, 4.8, 7.0, 8.2, 7.3, 6.0, 6.8, 5.4, 4.0],
            actual: [0.4, 0.6, 1.3, 2.9, 5.4, 6.7, 7.5, 6.3, 5.0, 6.0, 4.7, 3.8],
            confidence: [0.75, 0.76, 0.77, 0.78, 0.79, 0.79, 0.8, 0.78, 0.75, 0.76, 0.74, 0.72],
          },
          "60": {
            title: "60 分钟前瞻预测",
            nextPower: "5.8 MW",
            nextDelta: "午后偏差放大，趋势仍能保持",
            peakTime: "11:20",
            peakNote: "峰值更早，波谷位置更难精确追踪",
            risk: "高",
            warning: "建议提升备用并滚动修正计划曲线。",
            storage: "平抑优先",
            dispatch: "储能从待机切换到响应准备状态。",
            confidenceText: "1 小时场景下强对流影响明显增强。",
            labels: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"],
            forecast: [0.3, 0.6, 1.2, 2.2, 4.2, 6.2, 7.1, 6.5, 5.6, 6.0, 5.0, 3.9],
            actual: [0.4, 0.7, 1.3, 2.5, 4.7, 6.4, 7.3, 5.9, 4.8, 5.4, 4.5, 3.5],
            confidence: [0.68, 0.69, 0.7, 0.72, 0.73, 0.74, 0.74, 0.72, 0.69, 0.7, 0.67, 0.65],
          },
          "180": {
            title: "180 分钟中期预测",
            nextPower: "4.9 MW",
            nextDelta: "中期趋势可判定，但局部误差不可忽视",
            peakTime: "11:00",
            peakNote: "更适合提供风险区间与预警，而非单点承诺",
            risk: "高",
            warning: "建议显著提高调节预案，按风险区间管理后续功率偏差。",
            storage: "强介入",
            dispatch: "提前提高备用和储能参与比例。",
            confidenceText: "中期场景以趋势与风险带为主，单点精度不是唯一目标。",
            labels: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"],
            forecast: [0.3, 0.5, 1.0, 1.8, 3.6, 5.4, 6.2, 5.8, 5.1, 5.4, 4.9, 4.0],
            actual: [0.4, 0.6, 1.2, 2.1, 4.0, 5.8, 6.5, 5.3, 4.5, 4.9, 4.3, 3.6],
            confidence: [0.6, 0.62, 0.64, 0.66, 0.68, 0.69, 0.69, 0.67, 0.64, 0.64, 0.62, 0.6],
          },
        },
        bands: {
          "15": [
            { label: "日周期主频", value: 28.1, note: "基础周期仍在，但主导性明显减弱。" },
            { label: "半日周期", value: 19.4, note: "峰值提前结束。" },
            { label: "扰动频带", value: 31.8, note: "主要扰动来源。" },
            { label: "高频抑制", value: 20.7, note: "需更强抑制以保持预测稳定。" },
          ],
          "60": [
            { label: "日周期主频", value: 30.5, note: "中短期仍维持底层主周期。" },
            { label: "半日周期", value: 18.8, note: "用于保留午间衰减趋势。" },
            { label: "扰动频带", value: 30.1, note: "扰动仍是主要关注对象。" },
            { label: "高频抑制", value: 20.6, note: "过滤局部噪声，避免过拟合抖动。" },
          ],
          "180": [
            { label: "日周期主频", value: 34.7, note: "长时预测更依赖稳态主周期。" },
            { label: "半日周期", value: 17.4, note: "半日结构作为趋势修正。" },
            { label: "扰动频带", value: 27.3, note: "扰动仍重要，但更多转化为风险信息。" },
            { label: "高频抑制", value: 20.6, note: "中期更强调稳定而非追逐局部高频。" },
          ],
        },
      },
      scenarioCases: [
        {
          tag: "电网调度",
          title: "午后云团快速入场，日内计划需要滚动修正",
          detail: "风险等级、下一步功率和峰值时刻共同变化时，平台同步给出备用与滚动修正压力判断。",
          points: [
            { label: "触发信号", value: "置信度下降、扰动频带抬升、峰值时刻开始提前。" },
            { label: "平台动作", value: "提高备用容量，缩短滚动修正周期，采用保守调度模式。" },
            { label: "业务价值", value: "避免预测偏差直接放大成日内调度压力。" },
          ],
        },
        {
          tag: "光储协同",
          title: "中短期波动扩大时，储能不应再处于完全待机",
          detail: "中短期窗口下的不确定性抬升被直接映射为储能预留、削峰和平滑参与度调整建议。",
          points: [
            { label: "触发信号", value: "60 分钟窗口误差带变宽，云层扰动频带贡献持续抬升。" },
            { label: "平台动作", value: "提高预充比例，预留削峰空间，必要时提前介入平滑。" },
            { label: "业务价值", value: "把预测能力直接接到储能收益和安全边界上。" },
          ],
        },
        {
          tag: "运维诊断",
          title: "异常不只看功率曲线，还要看频带和偏差模式",
          detail: "同样的功率偏差可能来自天气突变，也可能来自设备状态异常，频带与偏差模式用于辅助区分来源。",
          points: [
            { label: "触发信号", value: "高频抑制失稳、局部偏差持续放大、扰动频带异常抬升。" },
            { label: "平台动作", value: "提示复核传感器、逆变器或局部气象扰动影响。" },
            { label: "业务价值", value: "使预测平台具备辅助诊断与运行校核的扩展价值。" },
          ],
        },
        {
          tag: "虚拟电厂",
          title: "聚合侧真正需要的是风险边界和策略语义",
          detail: "在聚合资源统一出清时，平台输出不应停留在单条曲线，而要给出可执行的偏差控制语言。",
          points: [
            { label: "触发信号", value: "长窗口趋势下行、风险等级抬升、可调资源需要提前统筹。" },
            { label: "平台动作", value: "转译为出清修正、资源匹配和偏差管控建议。" },
            { label: "业务价值", value: "证明这套方法具备走向更复杂聚合场景的潜力。" },
          ],
        },
      ],
    },
  },
};

window.PVPlatformData.demo.scenarioCases = window.PVPlatformData.demo.scenarios.scenarioCases || [];
delete window.PVPlatformData.demo.scenarios.scenarioCases;

window.PVPlatformData.sources = {
  research: {
    proofMetrics: window.PVPlatformData.overview.proofMetrics,
    datasetCards: window.PVPlatformData.evidence.datasetCards,
    comparisonByHorizon: window.PVPlatformData.evidence.comparisonByHorizon,
    seasonalHeatmap: window.PVPlatformData.evidence.seasonalHeatmap,
    spectralMatrix: window.PVPlatformData.evidence.spectralMatrix,
    ablation: window.PVPlatformData.evidence.ablation,
    complexity: window.PVPlatformData.evidence.complexity,
    conclusions: window.PVPlatformData.evidence.conclusions,
    reportFigures: {
      timeDomain: {
        src: "./assets/paper/time_domain.png",
        alt: "光伏功率与气象变量在时域中的关系图",
        caption: "时域中变量之间存在错位与遮蔽，难以直接对齐依赖结构。",
        type: "evidence",
        width: 1843,
        height: 1092,
      },
      frequencyDomain: {
        src: "./assets/paper/frequency_domain.png",
        alt: "光伏功率与气象变量在频域中的频谱分布图",
        caption: "主周期、半日周期与扰动频带被显式展开，便于后续进行跨变量谱相干建模。",
        type: "evidence",
        width: 1843,
        height: 1092,
      },
      mseTrend: {
        src: "./assets/mse_trend_report.png",
        alt: "多时长预测 MSE 趋势图",
        caption: "多时长误差趋势进一步说明模型在更长预测窗口下保持了更稳定的表现。",
        type: "evidence",
        width: 1480,
        height: 900,
      },
      seasonalHeatmap: {
        src: "./assets/seasonal_r2_heatmap_report.png",
        alt: "季节鲁棒性热力图",
        caption: "热力图展示模型在四季与多时长窗口下的稳定表现，体现跨季节泛化能力。",
        type: "evidence",
        width: 1300,
        height: 860,
      },
      spectralAttention: {
        src: "./assets/paper/spectral_attention.png",
        alt: "频率注意力分配可视化图",
        caption: "主周期与关键扰动频带的注意力更高，说明模型确实在学习有效频率结构。",
        type: "evidence",
        width: 2442,
        height: 1128,
      },
      algorithmArchitecture: {
        src: "./assets/algorithm_architecture.png",
        alt: "CVSC-Transformer 的算法结构图",
        caption: "算法结构图展示频域映射、双分支编码与跨变量注意力之间的核心关系。",
        type: "evidence",
        width: 1805,
        height: 501,
      },
      systemPrototype: {
        src: "./assets/system_prototype.png",
        alt: "光伏功率智能预测平台系统原型界面截图",
        caption: "平台原型界面展示多页面联动、可视化分析和调度辅助输出的整体完成度。",
        type: "evidence",
        width: 1600,
        height: 920,
      },
    },
  },
  demo: {
    defaults: { scenario: "clear", horizon: "15" },
    scenarios: window.PVPlatformData.demo.scenarios,
  },
  visual: {
    assets: {
      evidence: [
        "timeDomain",
        "frequencyDomain",
        "mseTrend",
        "seasonalHeatmap",
        "spectralAttention",
        "algorithmArchitecture",
        "systemPrototype",
      ],
      stage: [
        "spectrum-power-hero",
        "dispatch-cockpit",
        "risk-linkage-map",
      ],
    },
    home: {
      backgroundStats: window.PVPlatformData.overview.backgroundStats,
      backgroundDrivers: window.PVPlatformData.overview.backgroundDrivers,
      researchGaps: window.PVPlatformData.overview.researchGaps,
      projectPositioning: window.PVPlatformData.overview.projectPositioning,
      challengeChain: window.PVPlatformData.overview.challengeChain,
      proofPillars: window.PVPlatformData.overview.proofPillars,
      liveModules: window.PVPlatformData.overview.liveModules,
      journey: window.PVPlatformData.overview.journey,
      applicationBridge: [
        {
          tag: "15 分钟窗口",
          title: "日内滚动修正与临近动作确认",
          detail: "短时窗口用于识别局部偏差、峰值跟踪与下一步功率变化，直接支撑日内滚动修正。",
          points: [
            { label: "输出重点", value: "下一步功率、峰值时刻、风险等级与局部修正压力。" },
            { label: "对应动作", value: "调整日内排程、校正局部偏差、确认临近控制动作。" },
          ],
        },
        {
          tag: "60 分钟窗口",
          title: "光储协同与中短期预留",
          detail: "中短期窗口用于评估趋势平滑程度、置信度变化和扰动放大过程，支撑储能预留与保守调度切换。",
          points: [
            { label: "输出重点", value: "趋势保持、误差带变化、扰动频带增强与储能参与度。" },
            { label: "对应动作", value: "提高储能预留比例，预留削峰空间，必要时提前介入平滑。" },
          ],
        },
        {
          tag: "180 分钟窗口",
          title: "中期风险预案与备用安排",
          detail: "中期窗口强调主周期结构保持、峰值时段判断和风险边界评估，用于支撑备用安排与预案管理。",
          points: [
            { label: "输出重点", value: "整体趋势、峰值时段、风险区间与备用压力变化。" },
            { label: "对应动作", value: "提高备用配置、提前准备风险预案并调整中期运行策略。" },
          ],
        },
      ],
      stagePrinciples: [
        {
          tag: "主舞台",
          title: "频谱 - 功率联动主舞台",
          detail: "用同一块深色主舞台把场景切换、前瞻窗口、功率曲线、频带响应和储能建议锁在一起。",
        },
        {
          tag: "驾驶舱",
          title: "调度决策驾驶舱",
          detail: "把预测结果继续翻译成风险等级、储能动作和日内修正建议，让作品显得能落地。",
        },
        {
          tag: "表达边界",
          title: "真实证据与示意增强分层",
        detail: "论文图、实验图和原型图共同支撑方法真实性、实验可靠性与系统表达完整性。",
        },
      ],
    },
    analytics: {
      chapterSequence: [
        {
          index: "01",
          title: "时域 vs 频域动机",
          detail: "说明光伏功率预测需要显式刻画周期结构、扰动频带与相位关系。",
        },
        {
          index: "02",
          title: "实验口径",
          detail: "多数据集、多来源口径共同检验模型的泛化与稳定表现。",
        },
        {
          index: "03",
          title: "多时长对比",
          detail: "窗口越长，频域增强的趋势保持价值越明显。",
        },
        {
          index: "04",
          title: "季节鲁棒性",
          detail: "四季与多窗口结果共同验证模型在稳定天气与复杂天气中的一致性。",
        },
        {
          index: "05",
          title: "谱相干解释",
          detail: "跨变量频域耦合是这套方法最该被看见的创新点。",
        },
        {
          index: "06",
          title: "消融",
          detail: "移除关键模块后的性能退化用于识别增益来源与结构贡献。",
        },
        {
          index: "07",
          title: "复杂度",
          detail: "精度提升与部署代价必须放在一起看。",
        },
        {
          index: "08",
          title: "结论",
          detail: "关键实验结论归纳为精度、鲁棒性、解释性与部署可行性四类结果。",
        },
      ],
      setupCards: [
        {
          tag: "数据覆盖",
          title: "五个真实光伏数据集覆盖公开基准与工业高波动场景",
          detail:
            "实验同时包含 15 分钟工业高频数据、1 小时公开基准数据、DKASC 公开数据、跨季节评估场景和高波动工业场景。",
          points: [
            { label: "验证目标", value: "同时考察精度、跨数据集泛化能力和复杂工况稳定性。" },
            { label: "口径意义", value: "尽量回应当前文献中 benchmark 不统一带来的横向比较困难。" },
          ],
        },
        {
          tag: "窗口设置",
          title: "15 / 60 / 180 分钟窗口分别对应不同预测难度和业务时域",
          detail:
            "短时窗口强调滚动修正与局部跟踪，中短期窗口强调平滑趋势和储能协同，中期窗口更强调风险边界与备用安排。",
          points: [
            { label: "短时重点", value: "下一步功率、峰值跟踪与局部偏差控制。" },
            { label: "中长期重点", value: "趋势保持、峰值时段判断和风险区间管理。" },
          ],
        },
        {
          tag: "评价指标",
          title: "MSE、MAE、R² 与复杂度指标共同构成完整评价框架",
          detail:
            "评价框架不仅保留误差指标，也同步给出季节鲁棒性、消融结果和部署代价，避免只讨论单点效果。",
          points: [
            { label: "结果维度", value: "精度、鲁棒性、解释性与可部署性被放在同一页内观察。" },
            { label: "工程意义", value: "在统一口径下同时观察精度、鲁棒性、解释性与部署代价。" },
          ],
        },
        {
          tag: "对比基线",
          title: "对比对象覆盖主流 Transformer 路线与轻量时序基线",
          detail:
            "实验与 iTransformer、iReformer、PatchTST 等常见基线进行比较，用来识别频域增强带来的真实增益。",
          points: [
            { label: "关键观察", value: "15 分钟场景差距有限，但 60 和 180 分钟场景优势明显放大。" },
            { label: "方法结论", value: "CVSC-Transformer 的强项在于中长期趋势保持和复杂天气稳健性。" },
          ],
        },
      ],
      horizonUseCases: [
        {
          tag: "15 分钟窗口",
          title: "对应日内滚动修正与临近动作确认",
          detail: "短时窗口适用于日内滚动修正、临近功率干预与快速调度校正。",
          points: [
            { label: "主要指标", value: "峰值跟踪、局部偏差和下一步功率变化。" },
            { label: "对应输出", value: "日内滚动修正、局部偏差校正与临近动作确认。" },
          ],
        },
        {
          tag: "60 分钟窗口",
          title: "对应储能预留与保守调度切换",
          detail: "一小时左右的前瞻窗口适合说明模型怎样帮助平台提前进入更稳妥的运行模式。",
          points: [
            { label: "主要指标", value: "趋势平滑程度、置信度变化和局部扰动放大。" },
            { label: "对应输出", value: "储能预留比例提升与保守调度模式切换。" },
          ],
        },
        {
          tag: "180 分钟窗口",
          title: "对应备用安排与风险区间管理",
          detail: "中期窗口最能体现频域方法对主周期结构的保持能力，也最适合回到风险预案价值。",
          points: [
            { label: "主要指标", value: "整体趋势、峰值时段和风险等级抬升。" },
            { label: "对应输出", value: "备用安排、风险区间管理与中期运行预案。" },
          ],
        },
      ],
    },
    architecture: {
      board: {
        inputs: ["历史功率序列", "辐照度 / 温度 / 湿度", "天气预报信息", "设备状态与运行日志"],
        engine: [
          "时间对齐、缺失处理、异常识别",
          "标准化与 RevIN 分布漂移缓解",
          "FFT 频域映射与复频谱拆分",
          "变量轴注意力与谱相干增强",
          "可学习频率权重与结果重建",
        ],
        outputs: ["15 / 60 / 180 分钟预测", "MSE / MAE / R² 评估", "谱相干与频带解释", "风险预警等级", "储能建议与滚动修正"],
      },
      flow: window.PVPlatformData.architecture.flow,
      supports: window.PVPlatformData.architecture.supports,
      methodSteps: window.PVPlatformData.architecture.methodSteps,
      layers: window.PVPlatformData.architecture.layers,
      principles: window.PVPlatformData.architecture.principles,
      innovations: window.PVPlatformData.architecture.innovations,
      closedLoop: [
        {
          index: "01",
          title: "多源接入",
          detail: "历史功率、气象观测、天气预报与设备状态统一对齐到同一时间轴。",
        },
        {
          index: "02",
          title: "数据治理",
          detail: "完成异常处理、切片建窗、标准化与分布漂移缓释。",
        },
        {
          index: "03",
          title: "频域建模",
          detail: "FFT、复频谱分支与变量轴注意力共同学习跨变量谱相干。",
        },
        {
          index: "04",
          title: "解释输出",
          detail: "把预测值、频带关注与误差评估同步整理为可追踪的解释结果。",
        },
        {
          index: "05",
          title: "调度建议",
          detail: "结果继续流向风险预警、储能动作和滚动修正建议。",
        },
      ],
      capabilityBridge: [
        {
          tag: "输入层",
          title: "多源接入统一支撑场景联动与输入可信性",
          detail: "天气、功率和设备状态一起进入输入口径，才能支撑首页与总结页的场景联动展示。",
          points: [
            { label: "结构特征", value: "历史功率、气象观测、天气预报与设备状态在统一时间轴上对齐。" },
            { label: "应用含义", value: "为实时接口接入、在线更新和多场景联动保留明确位置。" },
          ],
        },
        {
          tag: "引擎层",
          title: "频域增强建模直接对应结构保持与可解释性输出",
          detail: "FFT、谱相干和变量轴注意力共同支撑解释性与鲁棒性的核心建模链路。",
          points: [
            { label: "结构特征", value: "FFT、谱相干和变量轴注意力共同学习周期结构与扰动频带。" },
            { label: "应用含义", value: "模型输出既包含预测值，也包含可解释的频率背景与误差评估。" },
          ],
        },
        {
          tag: "决策层",
          title: "结果转译将预测曲线继续映射为业务动作建议",
          detail: "风险等级、储能动作和滚动修正建议共同组成真正能被调度侧理解的输出层。",
          points: [
            { label: "结构特征", value: "风险等级、储能动作、备用安排和滚动修正建议同步输出。" },
            { label: "应用含义", value: "为电网调度、光储协同、运维诊断和虚拟电厂留出统一接口。" },
          ],
        },
      ],
      outputCards: [
        {
          tag: "预测输出",
          title: "平台首先给出多窗口功率预测与统一误差评估",
          detail:
            "输出不只是一条预测曲线，而是针对不同前瞻窗口同步给出真实曲线、误差趋势和结果可信度口径。",
          points: [
            { label: "对应结果", value: "15 / 60 / 180 分钟预测、MSE / MAE / R²、窗口级趋势差异。" },
            { label: "工程意义", value: "便于日内滚动修正、中短期储能协同和中期风险预案共享同一内核。" },
          ],
        },
        {
          tag: "解释输出",
          title: "频域结构、谱相干与频带关注共同构成解释证据链",
          detail:
            "模型不仅告诉评委结果是什么，还告诉评委为什么能够在复杂天气下保持趋势稳定、为什么会关注某些关键频带。",
          points: [
            { label: "对应结果", value: "时域图、频域图、谱相干矩阵、频率注意力与消融结果。" },
            { label: "工程意义", value: "使模型具备更强的可追踪性，便于运维、分析和后续接口扩展。" },
          ],
        },
        {
          tag: "业务输出",
          title: "结果最终被转译为风险预警、储能动作与滚动修正建议",
          detail:
            "技术路线的最后一环不是停在数值预测，而是把结果翻译成调度侧、站端和聚合侧都能理解的动作语言。",
          points: [
            { label: "对应结果", value: "风险等级、峰值偏移提示、储能参与建议、备用安排与修正策略。" },
            { label: "工程意义", value: "证明平台具备从研究成果继续走向业务闭环的表达能力。" },
          ],
        },
      ],
    },
    dispatch: {
      impactCards: window.PVPlatformData.dispatch.impactCards,
      roadmap: window.PVPlatformData.dispatch.roadmap,
      future: window.PVPlatformData.dispatch.future,
      closing: window.PVPlatformData.dispatch.closing,
      scenarioCases: window.PVPlatformData.demo.scenarioCases,
      playbook: [
        {
          tag: "电网调度",
          title: "先锁风险，再定备用",
          detail: "中高风险窗口下优先提升备用与滚动修正频率，避免预测偏差放大成调度压力。",
        },
        {
          tag: "光储协同",
          title: "把置信度翻译成储能参与度",
          detail: "置信度越低，越应提高储能预留与削峰比例，不把结果当作单点承诺。",
        },
        {
          tag: "运维诊断",
          title: "异常不只看功率，还看频带",
          detail: "当扰动频带异常抬升时，结果可辅助识别天气突变和设备状态偏移。",
        },
        {
          tag: "虚拟电厂",
          title: "聚合侧接收策略化输出",
          detail: "把站端预测继续转译成聚合资源可理解的出清、修正与风险边界语言。",
        },
      ],
    },
  },
};
