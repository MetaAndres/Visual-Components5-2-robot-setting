// Field lookup, notes, original headings and offline preset examples.
window.VC_MANUAL = {
  "pages": [
    [
      "common",
      "Common",
      "通用设置",
      "仿真显示、操作与速度单位",
      "common.png"
    ],
    [
      "path",
      "Path",
      "路径设置",
      "工艺模板、点类型与默认运动",
      "path.png"
    ],
    [
      "auto-search",
      "Auto search",
      "自动寻位设置",
      "生成测量路径、接触点与场景",
      "auto-search.png"
    ],
    [
      "setup",
      "Setup",
      "工站及机器人基础设置",
      "机械组件、工具和碰撞检测",
      "setup.png"
    ],
    [
      "solver-process",
      "Process",
      "焊接加工路径自动求解器",
      "加工路径、间隙与外部轴",
      "solver-process.png"
    ],
    [
      "solver-search",
      "Search",
      "寻位路径自动求解器",
      "接触次数、寻位姿态与约束",
      "solver-search.png"
    ],
    [
      "solver-via",
      "Via",
      "空走路径自动求解器",
      "过渡运动与安全状态",
      "solver-via.png"
    ]
  ],
  "fields": [
    {
      "id": "common--p-general-hide-handle",
      "page": "common",
      "target": "common--s1-1-hide-handle",
      "group": "General",
      "label": "Hide handle",
      "value": "关闭",
      "meaning": "在三维视图中隐藏机器人拖动或旋转手柄",
      "effect": "开启后视图更简洁。主动点动时旧版帮助说明该设置不生效。",
      "recommend": "关闭，录制动画时可开启。"
    },
    {
      "id": "common--p-general-auto-check-points",
      "page": "common",
      "target": "common--s1-1-auto-check-points",
      "group": "General",
      "label": "Auto check points",
      "value": "开启",
      "meaning": "路径新增或修改后的逐点检查",
      "effect": "开启后检查可达性、奇异和关节限位。路径点之间的连续运动仍需检查。",
      "recommend": "开启。大批量导入时可测试暂时关闭。"
    },
    {
      "id": "common--p-general-saved-programs",
      "page": "common",
      "target": "common--s1-1-saved-programs",
      "group": "General",
      "label": "Saved programs",
      "value": "C:\\Users\\Public\\Documents\\Visual Components\\OLP\\RobotPrograms\\",
      "meaning": "机器人程序及相关模板保存目录",
      "effect": "改变导出及相关模板的目录位置。截图左端显示被截断，完整路径取自原文。",
      "recommend": "同一项目使用统一目录。"
    },
    {
      "id": "common--p-general-saved-programs-browse",
      "page": "common",
      "target": "common--s1-1-saved-programs",
      "group": "General",
      "label": "Saved programs · …",
      "value": "目录选择按钮",
      "meaning": "Saved programs 旁的浏览按钮",
      "effect": "在 VC 中选择相应目录。",
      "recommend": "团队项目指定统一目录。"
    },
    {
      "id": "common--p-general-motion-speed-unit",
      "page": "common",
      "target": "common--s1-1-motion-speed-unit",
      "group": "General",
      "label": "Motion speed unit",
      "value": "mm/s",
      "meaning": "线性速度显示及输入单位",
      "effect": "切换单位后同一速度使用不同数值。600 mm/min 等于 10 mm/s。",
      "recommend": "保持 mm/s 并核对后处理单位。"
    },
    {
      "id": "common--p-simulation-speed-process-speed-override",
      "page": "common",
      "target": "common--s1-2-process-speed-override",
      "group": "Simulation speed",
      "label": "Process speed override",
      "value": "0 mm/s",
      "meaning": "仿真加工速度覆盖",
      "effect": "非零值可覆盖仿真中的加工运动速度，影响仿真用时。",
      "recommend": "节拍验证保持 0。"
    },
    {
      "id": "common--p-simulation-speed-control-simulation-speed",
      "page": "common",
      "target": "common--s1-2-control-simulation-speed",
      "group": "Simulation speed",
      "label": "Control simulation speed",
      "value": "关闭",
      "meaning": "按运动类型控制仿真速度",
      "effect": "开启后，下方五类仿真值可以编辑。",
      "recommend": "常规编程与节拍验证关闭。"
    },
    {
      "id": "common--p-simulation-speed-default",
      "page": "common",
      "target": "common--s1-2",
      "group": "Simulation speed",
      "label": "Default",
      "value": "0.1 · 灰显",
      "meaning": "默认仿真运动速度控制值",
      "effect": "启用总开关后影响默认类动作的仿真呈现。5.2 换算公式待确认。",
      "recommend": "跟随总开关，保持原值。"
    },
    {
      "id": "common--p-simulation-speed-via-joint",
      "page": "common",
      "target": "common--s1-2",
      "group": "Simulation speed",
      "label": "Via joint",
      "value": "0.02 · 灰显",
      "meaning": "关节过渡动作仿真速度控制值",
      "effect": "启用总开关后影响关节型过渡的仿真呈现。",
      "recommend": "保持原值。"
    },
    {
      "id": "common--p-simulation-speed-via-linear",
      "page": "common",
      "target": "common--s1-2",
      "group": "Simulation speed",
      "label": "Via linear",
      "value": "0.05 · 灰显",
      "meaning": "直线过渡动作仿真速度控制值",
      "effect": "启用总开关后影响直线型过渡的仿真呈现。",
      "recommend": "保持原值。"
    },
    {
      "id": "common--p-simulation-speed-process",
      "page": "common",
      "target": "common--s1-2",
      "group": "Simulation speed",
      "label": "Process",
      "value": "0.1 · 灰显",
      "meaning": "加工动作仿真速度控制值",
      "effect": "启用总开关后影响加工运动的仿真呈现。",
      "recommend": "保持原值。"
    },
    {
      "id": "common--p-simulation-speed-search",
      "page": "common",
      "target": "common--s1-2",
      "group": "Simulation speed",
      "label": "Search",
      "value": "0.1 · 灰显",
      "meaning": "寻位动作仿真速度控制值",
      "effect": "启用总开关后影响寻位运动的仿真呈现。",
      "recommend": "保持原值。"
    },
    {
      "id": "common--p-tool-appearance-style",
      "page": "common",
      "target": "common--s1-3-style",
      "group": "Tool appearance",
      "label": "Style",
      "value": "Curved Edge",
      "meaning": "路径点工具预览样式",
      "effect": "改变辅助图形样式。",
      "recommend": "按观察需求选择。当前可保留 Curved Edge。"
    },
    {
      "id": "common--p-tool-appearance-opacity",
      "page": "common",
      "target": "common--s1-3-opacity",
      "group": "Tool appearance",
      "label": "Opacity",
      "value": "40%",
      "meaning": "预览图形不透明度",
      "effect": "增大后更实，减小后更透明。",
      "recommend": "40%～70%。"
    },
    {
      "id": "common--p-tool-appearance-magnitude",
      "page": "common",
      "target": "common--s1-3",
      "group": "Tool appearance",
      "label": "Magnitude",
      "value": "4",
      "meaning": "预览图形显示尺度",
      "effect": "数值越大，辅助图形越大。",
      "recommend": "4～6。"
    },
    {
      "id": "common--p-窗口按钮-apply-all",
      "page": "common",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "Apply all",
      "value": "应用按钮",
      "meaning": "应用窗口相关配置",
      "effect": "在 VC 中应用设置。各机器人、既有路径和预设仍需分别检查。",
      "recommend": "应用、保存预设并复核测试路径。"
    },
    {
      "id": "common--p-窗口按钮-close",
      "page": "common",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "Close",
      "value": "关闭按钮",
      "meaning": "关闭 Robot settings 窗口",
      "effect": "退出当前设置窗口。",
      "recommend": "需要保留修改时先应用和保存。"
    },
    {
      "id": "common--p-窗口按钮-右上角-x",
      "page": "common",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "右上角 ×",
      "value": "关闭控件",
      "meaning": "窗口关闭入口",
      "effect": "具体未保存变更的提示依软件行为。",
      "recommend": "先确认配置已应用和保存。"
    },
    {
      "id": "path--p-general-wps-file",
      "page": "path",
      "target": "path--s2-2-wps-file",
      "group": "General",
      "label": "WPS file",
      "value": "C:\\Users\\Public\\Documents\\Visual Components\\OLP\\WPS\\WPS_DataFile.wpsdf",
      "meaning": "焊接工艺模板文件",
      "effect": "切换会改变可引用的工艺模板集合。字段取决于焊机、控制器和后处理。",
      "recommend": "按板厚、接头和工艺建立模板。"
    },
    {
      "id": "path--p-general-wps-file-browse",
      "page": "path",
      "target": "path--s2-2-wps-file",
      "group": "General",
      "label": "WPS file · …",
      "value": "文件选择按钮",
      "meaning": "WPS 文件浏览按钮",
      "effect": "指定工艺模板文件。",
      "recommend": "选择经项目验证的 WPS 文件。"
    },
    {
      "id": "path--p-general-feature-templates",
      "page": "path",
      "target": "path--s2-2-feature-templates",
      "group": "General",
      "label": "Feature templates",
      "value": "C:\\Users\\Public\\Documents\\Visual Components\\OLP\\RobotPrograms\\",
      "meaning": "特征模板保存目录",
      "effect": "影响单个特征模板的查找和复用。",
      "recommend": "团队项目使用统一目录。"
    },
    {
      "id": "path--p-general-feature-templates-browse",
      "page": "path",
      "target": "path--s2-2-feature-templates",
      "group": "General",
      "label": "Feature templates · …",
      "value": "目录选择按钮",
      "meaning": "特征模板浏览入口",
      "effect": "选择特征模板目录。",
      "recommend": "使用项目受控目录。"
    },
    {
      "id": "path--p-general-group-templates",
      "page": "path",
      "target": "path--s2-2-group-templates",
      "group": "General",
      "label": "Group templates",
      "value": "C:\\Users\\Public\\Documents\\Visual Components\\OLP\\RobotPrograms\\",
      "meaning": "程序组模板保存目录",
      "effect": "影响可复用的组合程序模板。",
      "recommend": "按项目模板库设置。"
    },
    {
      "id": "path--p-general-group-templates-browse",
      "page": "path",
      "target": "path--s2-2-group-templates",
      "group": "General",
      "label": "Group templates · …",
      "value": "目录选择按钮",
      "meaning": "程序组模板浏览入口",
      "effect": "选择程序组模板目录。",
      "recommend": "使用项目受控目录。"
    },
    {
      "id": "path--p-general-path-handler",
      "page": "path",
      "target": "path--s2-2-path-handler",
      "group": "General",
      "label": "Path handler",
      "value": "handler_script",
      "meaning": "路径处理脚本入口",
      "effect": "变更可能影响路径更新、仿真及语句处理。",
      "recommend": "保持默认。"
    },
    {
      "id": "path--p-process-simulate-weaving",
      "page": "path",
      "target": "path--s2-3-simulate-weaving-摆动焊接仿真",
      "group": "Process",
      "label": "Simulate weaving",
      "value": "关闭",
      "meaning": "仿真摆动焊接",
      "effect": "开启后可显示摆动，具体路径还需要 WPS 摆动设置。",
      "recommend": "按实际工艺测试启用。"
    },
    {
      "id": "path--p-process-3d-trace-on",
      "page": "path",
      "target": "path--s2-3-3d-trace-on",
      "group": "Process",
      "label": "3D trace on",
      "value": "开启",
      "meaning": "显示焊缝轨迹",
      "effect": "关闭后隐藏对应轨迹视觉效果。",
      "recommend": "按是否需要观察轨迹设置。"
    },
    {
      "id": "path--p-process-3d-trace-color",
      "page": "path",
      "target": "path--s2-3-3d-trace-color",
      "group": "Process",
      "label": "3D trace color",
      "value": "red",
      "meaning": "焊缝轨迹默认颜色",
      "effect": "可区分机器人或工序。具体路径的覆盖设置可能优先。",
      "recommend": "按观察需求设置。"
    },
    {
      "id": "path--p-process-process-on-template",
      "page": "path",
      "target": "path--s2-3-process-on-template-process-off-te",
      "group": "Process",
      "label": "Process on template",
      "value": "空",
      "meaning": "起弧模板",
      "effect": "影响程序引用的起弧参数。实际输出由控制器及后处理决定。",
      "recommend": "按已验证工艺模板设置。"
    },
    {
      "id": "path--p-process-process-off-template",
      "page": "path",
      "target": "path--s2-3-process-on-template-process-off-te",
      "group": "Process",
      "label": "Process off template",
      "value": "空",
      "meaning": "收弧模板",
      "effect": "影响程序引用的收弧参数。实际输出由控制器及后处理决定。",
      "recommend": "按已验证工艺模板设置。"
    },
    {
      "id": "path--p-process-multipass-file",
      "page": "path",
      "target": "path--s2-3-multipass-file",
      "group": "Process",
      "label": "Multipass file",
      "value": "C:\\Users\\Public\\Documents\\Visual Components\\OLP\\Multipass\\MP_DataFile.mpdf",
      "meaning": "多层多道焊模板文件",
      "effect": "管理同一接头的多个加工道模板。",
      "recommend": "单道焊保持现有配置。"
    },
    {
      "id": "path--p-process-multipass-file-browse",
      "page": "path",
      "target": "path--s2-3-multipass-file",
      "group": "Process",
      "label": "Multipass file · …",
      "value": "文件选择按钮",
      "meaning": "多层多道焊文件浏览入口",
      "effect": "选取模板文件。",
      "recommend": "指定经项目验证的模板。"
    },
    {
      "id": "path--p-sparks-mode",
      "page": "path",
      "target": "path--s2-3",
      "group": "Sparks",
      "label": "Mode",
      "value": "Constant",
      "meaning": "火花效果显示模式",
      "effect": "仅作用于仿真画面的火花呈现。",
      "recommend": "按展示需要设置。"
    },
    {
      "id": "path--p-sparks-scale",
      "page": "path",
      "target": "path--s2-3",
      "group": "Sparks",
      "label": "Scale",
      "value": "50%",
      "meaning": "火花效果比例",
      "effect": "改变视觉效果的显示尺度。",
      "recommend": "按展示需要设置。"
    },
    {
      "id": "path--p-sparks-sound-effect",
      "page": "path",
      "target": "path--s2-3",
      "group": "Sparks",
      "label": "Sound effect",
      "value": "关闭",
      "meaning": "仿真声音效果",
      "effect": "控制是否播放仿真声音。",
      "recommend": "按展示需要设置。"
    },
    {
      "id": "path--p-search-custom-search",
      "page": "path",
      "target": "path--s2-4",
      "group": "Search",
      "label": "Custom search",
      "value": "空",
      "meaning": "机器人或程序语言相关的寻位扩展",
      "effect": "可能改变特定品牌以及程序的寻位处理。",
      "recommend": "无专用接口时留空。"
    },
    {
      "id": "path--p-search-search-special",
      "page": "path",
      "target": "path--s2-4",
      "group": "Search",
      "label": "Search special",
      "value": "空",
      "meaning": "特殊寻位扩展",
      "effect": "5.2 公开字段格式待确认。",
      "recommend": "无明确要求时留空。"
    },
    {
      "id": "path--p-speeds-via",
      "page": "path",
      "target": "path--s2-5",
      "group": "Speeds",
      "label": "Via",
      "value": "100%",
      "meaning": "过渡动作默认速度",
      "effect": "改变新建路径中过渡动作的默认速度。",
      "recommend": "离线调试 40%。"
    },
    {
      "id": "path--p-speeds-approach",
      "page": "path",
      "target": "path--s2-5",
      "group": "Speeds",
      "label": "Approach",
      "value": "1000 mm/s",
      "meaning": "远端进枪默认速度",
      "effect": "改变远端接近焊缝的移动速度。",
      "recommend": "离线调试 400 mm/s。"
    },
    {
      "id": "path--p-speeds-near",
      "page": "path",
      "target": "path--s2-5",
      "group": "Speeds",
      "label": "Near",
      "value": "400 mm/s",
      "meaning": "近端进枪默认速度",
      "effect": "影响近工件时的进枪动作。",
      "recommend": "离线调试 100 mm/s。"
    },
    {
      "id": "path--p-speeds-start",
      "page": "path",
      "target": "path--s2-5",
      "group": "Speeds",
      "label": "Start",
      "value": "100 mm/s",
      "meaning": "到达焊接起点的默认运动速度",
      "effect": "改变起点到位运动速度。WPS 单独规定加工速度。",
      "recommend": "离线调试 50 mm/s。"
    },
    {
      "id": "path--p-speeds-process-via",
      "page": "path",
      "target": "path--s2-5",
      "group": "Speeds",
      "label": "Process via",
      "value": "100 mm/s",
      "meaning": "加工辅助点默认速度",
      "effect": "影响生成的加工辅助运动点。加工速度由工艺配置确认。",
      "recommend": "离线调试 50 mm/s。"
    },
    {
      "id": "path--p-speeds-away",
      "page": "path",
      "target": "path--s2-5",
      "group": "Speeds",
      "label": "Away",
      "value": "400 mm/s",
      "meaning": "近端退枪默认速度",
      "effect": "改变刚离开焊缝时的移动速度。",
      "recommend": "离线调试 100 mm/s。"
    },
    {
      "id": "path--p-speeds-departure",
      "page": "path",
      "target": "path--s2-5",
      "group": "Speeds",
      "label": "Departure",
      "value": "1000 mm/s",
      "meaning": "远端退枪默认速度",
      "effect": "改变退出阶段远端动作速度。",
      "recommend": "离线调试 400 mm/s。"
    },
    {
      "id": "path--p-speeds-search-via",
      "page": "path",
      "target": "path--s2-5",
      "group": "Speeds",
      "label": "Search via",
      "value": "100 mm/s",
      "meaning": "寻位过渡点默认速度",
      "effect": "改变测量语句之间的过渡速度。",
      "recommend": "离线调试 100 mm/s。"
    },
    {
      "id": "path--p-speeds-search-approach",
      "page": "path",
      "target": "path--s2-5",
      "group": "Speeds",
      "label": "Search approach",
      "value": "60 mm/s",
      "meaning": "寻位接近默认速度",
      "effect": "改变传感器趋近目标表面前的运动速度。",
      "recommend": "离线调试 30 mm/s，并核对实机要求。"
    },
    {
      "id": "path--p-speeds-search-touch",
      "page": "path",
      "target": "path--s2-5",
      "group": "Speeds",
      "label": "Search touch",
      "value": "20 mm/s",
      "meaning": "接触检测默认速度",
      "effect": "改变检测接触阶段的移动速度。",
      "recommend": "离线调试 10 mm/s，并核对实机要求。"
    },
    {
      "id": "path--p-speeds-via-linear",
      "page": "path",
      "target": "path--s2-5",
      "group": "Speeds",
      "label": "Via linear",
      "value": "1000 mm/s",
      "meaning": "直线型过渡默认速度",
      "effect": "影响 TCP 直线连接的速度。",
      "recommend": "离线调试 400 mm/s。"
    },
    {
      "id": "path--p-speeds-via-joint",
      "page": "path",
      "target": "path--s2-5",
      "group": "Speeds",
      "label": "Via joint",
      "value": "100%",
      "meaning": "关节型过渡默认速度",
      "effect": "影响关节过渡速度百分比。",
      "recommend": "离线调试 40%。"
    },
    {
      "id": "path--p-motion-types-via",
      "page": "path",
      "target": "path--s2-6",
      "group": "Motion types",
      "label": "Via",
      "value": "Joint",
      "meaning": "过渡点默认运动方式",
      "effect": "Joint 关节插补时 TCP 未必沿直线。",
      "recommend": "保持 Joint，并检查扫掠空间。"
    },
    {
      "id": "path--p-motion-types-approach",
      "page": "path",
      "target": "path--s2-6",
      "group": "Motion types",
      "label": "Approach",
      "value": "Linear",
      "meaning": "远端进枪默认运动方式",
      "effect": "Linear 控制 TCP 沿直线进枪。",
      "recommend": "保持 Linear。"
    },
    {
      "id": "path--p-motion-types-near",
      "page": "path",
      "target": "path--s2-6",
      "group": "Motion types",
      "label": "Near",
      "value": "Linear",
      "meaning": "近端进枪默认运动方式",
      "effect": "Linear 控制近端进枪的方向。",
      "recommend": "保持 Linear。"
    },
    {
      "id": "path--p-motion-types-start",
      "page": "path",
      "target": "path--s2-6",
      "group": "Motion types",
      "label": "Start",
      "value": "Linear",
      "meaning": "焊接起点的默认运动方式",
      "effect": "Linear 控制到起点的 TCP 方向。",
      "recommend": "保持 Linear。"
    },
    {
      "id": "path--p-motion-types-away",
      "page": "path",
      "target": "path--s2-6",
      "group": "Motion types",
      "label": "Away",
      "value": "Linear",
      "meaning": "近端退枪默认运动方式",
      "effect": "Linear 控制离开焊缝的方向。",
      "recommend": "保持 Linear。"
    },
    {
      "id": "path--p-motion-types-departure",
      "page": "path",
      "target": "path--s2-6",
      "group": "Motion types",
      "label": "Departure",
      "value": "Linear",
      "meaning": "远端退枪默认运动方式",
      "effect": "Linear 控制退出的方向。",
      "recommend": "保持 Linear。"
    },
    {
      "id": "path--p-accuracy-values-via",
      "page": "path",
      "target": "path--s2-7",
      "group": "Accuracy values",
      "label": "Via",
      "value": "空",
      "meaning": "过渡点到位或转角策略",
      "effect": "控制中间点附近的圆滑过渡或到位。",
      "recommend": "可采用圆滑过渡。"
    },
    {
      "id": "path--p-accuracy-values-approach",
      "page": "path",
      "target": "path--s2-7",
      "group": "Accuracy values",
      "label": "Approach",
      "value": "空",
      "meaning": "远端进枪点精度",
      "effect": "改变到位及圆滑过渡。",
      "recommend": "根据避障空间决定。"
    },
    {
      "id": "path--p-accuracy-values-near",
      "page": "path",
      "target": "path--s2-7",
      "group": "Accuracy values",
      "label": "Near",
      "value": "空",
      "meaning": "近端进枪点精度",
      "effect": "改变接近工件时中间点是否更准确到位。",
      "recommend": "较高到位精度。"
    },
    {
      "id": "path--p-accuracy-values-start",
      "page": "path",
      "target": "path--s2-7",
      "group": "Accuracy values",
      "label": "Start",
      "value": "空",
      "meaning": "焊接起点精度",
      "effect": "影响起点到达的位置。",
      "recommend": "精确到达。"
    },
    {
      "id": "path--p-accuracy-values-process",
      "page": "path",
      "target": "path--s2-7",
      "group": "Accuracy values",
      "label": "Process",
      "value": "空",
      "meaning": "加工路径点精度",
      "effect": "影响加工路径的到位和转角。",
      "recommend": "按焊接工艺规定。"
    },
    {
      "id": "path--p-accuracy-values-process-via",
      "page": "path",
      "target": "path--s2-7",
      "group": "Accuracy values",
      "label": "Process via",
      "value": "空",
      "meaning": "加工辅助点精度",
      "effect": "影响加工过渡处连续性。",
      "recommend": "按加工轨迹连续性要求。"
    },
    {
      "id": "path--p-accuracy-values-end",
      "page": "path",
      "target": "path--s2-7",
      "group": "Accuracy values",
      "label": "End",
      "value": "空",
      "meaning": "焊接终点精度",
      "effect": "影响焊接终点到位。",
      "recommend": "精确结束。"
    },
    {
      "id": "path--p-accuracy-values-away",
      "page": "path",
      "target": "path--s2-7",
      "group": "Accuracy values",
      "label": "Away",
      "value": "空",
      "meaning": "近端退枪点精度",
      "effect": "影响离开工件时的路径过渡。",
      "recommend": "较高到位精度。"
    },
    {
      "id": "path--p-accuracy-values-departure",
      "page": "path",
      "target": "path--s2-7",
      "group": "Accuracy values",
      "label": "Departure",
      "value": "空",
      "meaning": "远端退出点精度",
      "effect": "影响远端退出及衔接。",
      "recommend": "可适度圆滑。"
    },
    {
      "id": "path--p-accuracy-values-search-via",
      "page": "path",
      "target": "path--s2-7",
      "group": "Accuracy values",
      "label": "Search via",
      "value": "空",
      "meaning": "寻位过渡点精度",
      "effect": "影响寻位段之间的转角路径。",
      "recommend": "根据寻位路径空间决定。"
    },
    {
      "id": "path--p-accuracy-values-search-approach",
      "page": "path",
      "target": "path--s2-7",
      "group": "Accuracy values",
      "label": "Search approach",
      "value": "空",
      "meaning": "寻位接近点精度",
      "effect": "影响测量动作前的到位。",
      "recommend": "较高精度。"
    },
    {
      "id": "path--p-accuracy-values-search-touch",
      "page": "path",
      "target": "path--s2-7",
      "group": "Accuracy values",
      "label": "Search touch",
      "value": "空",
      "meaning": "接触检测点精度",
      "effect": "影响接触动作相关的到位方式。",
      "recommend": "严格满足寻位指令要求。"
    },
    {
      "id": "path--p-窗口按钮-apply-all",
      "page": "path",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "Apply all",
      "value": "应用按钮",
      "meaning": "应用窗口相关配置",
      "effect": "在 VC 中应用设置。各机器人、既有路径和预设仍需分别检查。",
      "recommend": "应用、保存预设并复核测试路径。"
    },
    {
      "id": "path--p-窗口按钮-close",
      "page": "path",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "Close",
      "value": "关闭按钮",
      "meaning": "关闭 Robot settings 窗口",
      "effect": "退出当前设置窗口。",
      "recommend": "需要保留修改时先应用和保存。"
    },
    {
      "id": "path--p-窗口按钮-右上角-x",
      "page": "path",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "右上角 ×",
      "value": "关闭控件",
      "meaning": "窗口关闭入口",
      "effect": "具体未保存变更的提示依软件行为。",
      "recommend": "先确认配置已应用和保存。"
    },
    {
      "id": "auto-search--p-general-auto-search-enabled",
      "page": "auto-search",
      "target": "auto-search--s3-1-auto-search-enabled",
      "group": "General",
      "label": "Auto search enabled",
      "value": "关闭",
      "meaning": "自动寻位总开关",
      "effect": "新建焊接路径时尝试自动生成寻位。关闭后仍可在程序编辑器中手动生成。",
      "recommend": "大量短焊缝先关闭，筛选需要寻位的路径后分批生成。"
    },
    {
      "id": "auto-search--p-general-device",
      "page": "auto-search",
      "target": "auto-search--s3-1-device-寻位设备",
      "group": "General",
      "label": "Device",
      "value": "Wire",
      "meaning": "用于测量的硬件类别",
      "effect": "更改测量工具及可选接触类型。",
      "recommend": "按实机硬件选择。"
    },
    {
      "id": "auto-search--p-general-touch-type",
      "page": "auto-search",
      "target": "auto-search--s3-1-touch-type-接触类型",
      "group": "General",
      "label": "Touch type",
      "value": "Wire",
      "meaning": "具体检测部位或检测形式",
      "effect": "改变接触点语义。喷嘴寻位依赖实际喷嘴几何及 TCP。",
      "recommend": "按传感器和实际接触部位设置。"
    },
    {
      "id": "auto-search--p-general-drive-distance-drive-distance-1",
      "page": "auto-search",
      "target": "auto-search--s3-2",
      "group": "General · Drive distance",
      "label": "Drive distance 1",
      "value": "30 mm",
      "meaning": "第 1 个寻位方向的搜索接近距离",
      "effect": "增大时从更远处开始搜索，可容纳更大位置偏差，同时可能增加时间和干涉。",
      "recommend": "一般结构件 20～30 mm，按空间和装配偏差验证。"
    },
    {
      "id": "auto-search--p-general-drive-distance-drive-distance-2",
      "page": "auto-search",
      "target": "auto-search--s3-2",
      "group": "General · Drive distance",
      "label": "Drive distance 2",
      "value": "30 mm",
      "meaning": "第 2 个寻位方向的搜索接近距离",
      "effect": "增大时从更远处开始搜索，可容纳更大位置偏差，同时可能增加时间和干涉。",
      "recommend": "一般结构件 20～30 mm，按空间和装配偏差验证。"
    },
    {
      "id": "auto-search--p-general-drive-distance-drive-distance-3",
      "page": "auto-search",
      "target": "auto-search--s3-2",
      "group": "General · Drive distance",
      "label": "Drive distance 3",
      "value": "30 mm",
      "meaning": "第 3 个寻位方向的搜索接近距离",
      "effect": "增大时从更远处开始搜索，可容纳更大位置偏差，同时可能增加时间和干涉。",
      "recommend": "一般结构件 20～30 mm，按空间和装配偏差验证。"
    },
    {
      "id": "auto-search--p-general-tangent-distance-tangent-distance-1",
      "page": "auto-search",
      "target": "auto-search--s3-3",
      "group": "General · Tangent distance",
      "label": "Tangent distance 1",
      "value": "30 mm",
      "meaning": "第 1 个检测面切向接触距离",
      "effect": "增大时接触点远离接头，窄板可能超出有效表面。",
      "recommend": "小型加强筋 5～15 mm，普通 T 接 15～30 mm，宽板 30～50 mm。"
    },
    {
      "id": "auto-search--p-general-tangent-distance-tangent-distance-2",
      "page": "auto-search",
      "target": "auto-search--s3-3",
      "group": "General · Tangent distance",
      "label": "Tangent distance 2",
      "value": "30 mm",
      "meaning": "第 2 个检测面切向接触距离",
      "effect": "增大时接触点远离接头，窄板可能超出有效表面。",
      "recommend": "小型加强筋 5～15 mm，普通 T 接 15～30 mm，宽板 30～50 mm。"
    },
    {
      "id": "auto-search--p-general-tangent-distance-tangent-distance-3",
      "page": "auto-search",
      "target": "auto-search--s3-3",
      "group": "General · Tangent distance",
      "label": "Tangent distance 3",
      "value": "30 mm",
      "meaning": "第 3 个检测面切向接触距离",
      "effect": "增大时接触点远离接头，窄板可能超出有效表面。主要用于涉及第三面的三维寻位。",
      "recommend": "小型加强筋 5～15 mm，普通 T 接 15～30 mm，宽板 30～50 mm。"
    },
    {
      "id": "auto-search--p-general-start-offset-start-offset-1",
      "page": "auto-search",
      "target": "auto-search--s3-4",
      "group": "General · Start offset",
      "label": "Start offset 1",
      "value": "30 mm",
      "meaning": "第 1 个检测位置的纵向偏移",
      "effect": "增大时检测点通常沿焊缝移入更远。短焊缝需核对剩余长度。",
      "recommend": "按焊缝长度及第三检测面情况调整。"
    },
    {
      "id": "auto-search--p-general-start-offset-start-offset-2",
      "page": "auto-search",
      "target": "auto-search--s3-4",
      "group": "General · Start offset",
      "label": "Start offset 2",
      "value": "30 mm",
      "meaning": "第 2 个检测位置的纵向偏移",
      "effect": "增大时检测点通常沿焊缝移入更远。短焊缝需核对剩余长度。",
      "recommend": "按焊缝长度及第三检测面情况调整。"
    },
    {
      "id": "auto-search--p-general-start-offset-start-from-3rd-surface",
      "page": "auto-search",
      "target": "auto-search--s3-4-start-from-3rd-surface",
      "group": "General · Start offset",
      "label": "Start from 3rd surface",
      "value": "关闭",
      "meaning": "用第三检测面作为 Start offset 参考",
      "effect": "开启时以第三检测面相关位置为偏移依据。",
      "recommend": "普通二维 T 接关闭。"
    },
    {
      "id": "auto-search--p-general-memory-slots-min-memory-slot",
      "page": "auto-search",
      "target": "auto-search--s3-5",
      "group": "General · Memory slots",
      "label": "Min memory slot",
      "value": "21",
      "meaning": "寻位结果起始存储编号",
      "effect": "改变分配编号的起点。",
      "recommend": "与控制器变量和执行顺序匹配。"
    },
    {
      "id": "auto-search--p-general-memory-slots-max-memory-slot",
      "page": "auto-search",
      "target": "auto-search--s3-5",
      "group": "General · Memory slots",
      "label": "Max memory slot",
      "value": "30",
      "meaning": "寻位结果最大存储编号",
      "effect": "与右侧限制开关配合，限制可分配的最高编号。",
      "recommend": "结合实际程序变量复用策略。"
    },
    {
      "id": "auto-search--p-general-memory-slots-max-memory-slot-限制开关",
      "page": "auto-search",
      "target": "auto-search--s3-5",
      "group": "General · Memory slots",
      "label": "Max memory slot · 限制开关",
      "value": "关闭",
      "meaning": "启用最大编号上限",
      "effect": "启用后，按 21～30 的设置只有 10 个编号。",
      "recommend": "确认控制器变量及测量结果的有效期后启用。"
    },
    {
      "id": "auto-search--p-general-search-points-start-search",
      "page": "auto-search",
      "target": "auto-search--s3-6",
      "group": "General · Search points",
      "label": "Start search",
      "value": "开启",
      "meaning": "生成焊缝起点寻位",
      "effect": "改变起点是否生成测量动作。",
      "recommend": "按需保留。"
    },
    {
      "id": "auto-search--p-general-search-points-middle-search",
      "page": "auto-search",
      "target": "auto-search--s3-6",
      "group": "General · Search points",
      "label": "Middle search",
      "value": "开启",
      "meaning": "生成中间位置或转折处的寻位",
      "effect": "旧版主要针对尖锐转角。生成逻辑依工件与过滤条件。",
      "recommend": "按转角及工况验证。"
    },
    {
      "id": "auto-search--p-general-search-points-end-search",
      "page": "auto-search",
      "target": "auto-search--s3-6",
      "group": "General · Search points",
      "label": "End search",
      "value": "开启",
      "meaning": "生成焊缝终点寻位",
      "effect": "改变终点是否生成测量动作。",
      "recommend": "按需保留。"
    },
    {
      "id": "auto-search--p-general-search-points-search-each-point",
      "page": "auto-search",
      "target": "auto-search--s3-6",
      "group": "General · Search points",
      "label": "Search each point",
      "value": "关闭",
      "meaning": "对每个路径点生成寻位",
      "effect": "开启可能显著增加测量动作数。",
      "recommend": "大量短焊缝保持关闭。"
    },
    {
      "id": "auto-search--p-advanced-save-candidates",
      "page": "auto-search",
      "target": "auto-search--s3-7-save-candidates",
      "group": "Advanced",
      "label": "Save candidates",
      "value": "关闭",
      "meaning": "保存备选接触位置",
      "effect": "打开时，可保留其他候选供 Search Solver 尝试，可能增加计算量。",
      "recommend": "复杂车架可测试开启。"
    },
    {
      "id": "auto-search--p-advanced-via",
      "page": "auto-search",
      "target": "auto-search--s3-7",
      "group": "Advanced",
      "label": "Via",
      "value": "关闭",
      "meaning": "让过渡点引用测量补偿变量",
      "effect": "开启后过渡点可随测量结果补偿。",
      "recommend": "远端安全空间的 Via 先保持关闭。"
    },
    {
      "id": "auto-search--p-advanced-approach",
      "page": "auto-search",
      "target": "auto-search--s3-7",
      "group": "Advanced",
      "label": "Approach",
      "value": "开启",
      "meaning": "让远端进枪点引用寻位补偿变量",
      "effect": "开启后进枪点跟随工件。",
      "recommend": "保持开启，核对干涉。"
    },
    {
      "id": "auto-search--p-advanced-near",
      "page": "auto-search",
      "target": "auto-search--s3-7",
      "group": "Advanced",
      "label": "Near",
      "value": "开启",
      "meaning": "让近端进枪点引用寻位补偿变量",
      "effect": "开启后近端进枪点跟随工件。",
      "recommend": "保持开启。"
    },
    {
      "id": "auto-search--p-advanced-away",
      "page": "auto-search",
      "target": "auto-search--s3-7",
      "group": "Advanced",
      "label": "Away",
      "value": "开启",
      "meaning": "让近端退枪点引用寻位补偿变量",
      "effect": "开启后近端退枪点跟随工件。",
      "recommend": "保持开启。"
    },
    {
      "id": "auto-search--p-advanced-departure",
      "page": "auto-search",
      "target": "auto-search--s3-7",
      "group": "Advanced",
      "label": "Departure",
      "value": "开启",
      "meaning": "让远端退出点引用寻位补偿变量",
      "effect": "开启后退出点跟随工件。",
      "recommend": "保持开启，核对退出空间。"
    },
    {
      "id": "auto-search--p-advanced-search-variable-fixed-string",
      "page": "auto-search",
      "target": "auto-search--s3-7-search-variable-fixed-string",
      "group": "Advanced",
      "label": "Search variable fixed string",
      "value": "空",
      "meaning": "补偿变量固定命名字符串",
      "effect": "改变生成变量名，例如 pose21，格式受品牌及后处理约束。",
      "recommend": "按控制器命名要求设置。"
    },
    {
      "id": "auto-search--p-advanced-cast-pattern-cast-pattern-x",
      "page": "auto-search",
      "target": "auto-search--s3-8",
      "group": "Advanced · Cast pattern",
      "label": "Cast pattern X",
      "value": "30 mm",
      "meaning": "X 方向搜索区域",
      "effect": "增大后覆盖更宽的候选区域。",
      "recommend": "按可用板面空间测试。"
    },
    {
      "id": "auto-search--p-advanced-cast-pattern-cast-pattern-y",
      "page": "auto-search",
      "target": "auto-search--s3-8",
      "group": "Advanced · Cast pattern",
      "label": "Cast pattern Y",
      "value": "30 mm",
      "meaning": "Y 方向搜索区域",
      "effect": "增大后覆盖更宽的候选区域。",
      "recommend": "按可用板面空间测试。"
    },
    {
      "id": "auto-search--p-advanced-cast-pattern-cast-pattern-z",
      "page": "auto-search",
      "target": "auto-search--s3-8",
      "group": "Advanced · Cast pattern",
      "label": "Cast pattern Z",
      "value": "40 mm",
      "meaning": "射线发射位置相对候选平面的距离",
      "effect": "调整发射起点。具体搜索实现依版本。",
      "recommend": "从现有值开始验证。"
    },
    {
      "id": "auto-search--p-advanced-cast-pattern-extend-cast-pattern-z",
      "page": "auto-search",
      "target": "auto-search--s3-8",
      "group": "Advanced · Cast pattern",
      "label": "Extend cast pattern Z",
      "value": "1",
      "meaning": "第三检测面扩展搜索选项",
      "effect": "旧版同名字段用于启用扩展第三面搜索。",
      "recommend": "从现有值开始验证，不推定其他整数含义。"
    },
    {
      "id": "auto-search--p-advanced-cast-pattern-cast-pattern-step",
      "page": "auto-search",
      "target": "auto-search--s3-8",
      "group": "Advanced · Cast pattern",
      "label": "Cast pattern step",
      "value": "3 mm",
      "meaning": "采样间距",
      "effect": "间距减小，示意网格采样变密。",
      "recommend": "先保持 3 mm，与 safety 联合核对。"
    },
    {
      "id": "auto-search--p-advanced-cast-pattern-cast-pattern-safety",
      "page": "auto-search",
      "target": "auto-search--s3-8-cast-pattern-safety",
      "group": "Advanced · Cast pattern",
      "label": "Cast pattern safety",
      "value": "3 mm",
      "meaning": "接触候选点周边有效表面要求",
      "effect": "增加后会更严格地筛除边缘附近候选。",
      "recommend": "旧版说明取采样间距整数倍。"
    },
    {
      "id": "auto-search--p-advanced-cast-pattern-search-distance-filter",
      "page": "auto-search",
      "target": "auto-search--s3-8-search-distance-filter",
      "group": "Advanced · Cast pattern",
      "label": "Search distance filter",
      "value": "20 mm",
      "meaning": "相邻寻位动作的距离过滤阈值",
      "effect": "增大通常过滤更多邻近寻位。",
      "recommend": "短焊缝可从 20 mm 起试。"
    },
    {
      "id": "auto-search--p-advanced-cast-pattern-search-surface-angle-filter",
      "page": "auto-search",
      "target": "auto-search--s3-8-search-surface-angle-filter",
      "group": "Advanced · Cast pattern",
      "label": "Search surface angle filter",
      "value": "60°",
      "meaning": "候选接触面的角度过滤阈值",
      "effect": "影响哪些斜面符合接触条件，参考方向需确认。",
      "recommend": "保持 60° 起试，先核对表面方向。"
    },
    {
      "id": "auto-search--p-advanced-cast-pattern-search-sequencing",
      "page": "auto-search",
      "target": "auto-search--s3-8-search-sequencing",
      "group": "Advanced · Cast pattern",
      "label": "Search sequencing",
      "value": "End to start",
      "meaning": "寻位语句排序设置",
      "effect": "从末端向起始端排序，生成结果可在程序编辑器确认。",
      "recommend": "按所需寻位次序检查。"
    },
    {
      "id": "auto-search--p-via-points-进侧-远端过渡距离",
      "page": "auto-search",
      "target": "auto-search--s3-9",
      "group": "Via points",
      "label": "进侧 · 远端过渡距离",
      "value": "200 mm",
      "meaning": "截图 进侧 的无文字距离框",
      "effect": "改变进出路径点距离。距离较长时尤其要核对可用空间。",
      "recommend": "按工件几何与可用空间测试。"
    },
    {
      "id": "auto-search--p-via-points-进侧-远端过渡开关",
      "page": "auto-search",
      "target": "auto-search--s3-9",
      "group": "Via points",
      "label": "进侧 · 远端过渡开关",
      "value": "开启",
      "meaning": "距离框相邻的复选框",
      "effect": "控制该侧该级示意路径点是否启用。",
      "recommend": "先保持截图配置。"
    },
    {
      "id": "auto-search--p-via-points-进侧-接近或退出距离",
      "page": "auto-search",
      "target": "auto-search--s3-9",
      "group": "Via points",
      "label": "进侧 · 接近或退出距离",
      "value": "50 mm",
      "meaning": "截图 进侧 的无文字距离框",
      "effect": "改变进出路径点距离。",
      "recommend": "按工件几何与可用空间测试。"
    },
    {
      "id": "auto-search--p-via-points-进侧-接近或退出开关",
      "page": "auto-search",
      "target": "auto-search--s3-9",
      "group": "Via points",
      "label": "进侧 · 接近或退出开关",
      "value": "开启",
      "meaning": "距离框相邻的复选框",
      "effect": "控制该侧该级示意路径点是否启用。",
      "recommend": "先保持截图配置。"
    },
    {
      "id": "auto-search--p-via-points-进侧-额外近端距离",
      "page": "auto-search",
      "target": "auto-search--s3-9",
      "group": "Via points",
      "label": "进侧 · 额外近端距离",
      "value": "20 mm",
      "meaning": "截图 进侧 的无文字距离框",
      "effect": "改变进出路径点距离。",
      "recommend": "按工件几何与可用空间测试。"
    },
    {
      "id": "auto-search--p-via-points-进侧-额外近端开关",
      "page": "auto-search",
      "target": "auto-search--s3-9",
      "group": "Via points",
      "label": "进侧 · 额外近端开关",
      "value": "关闭",
      "meaning": "距离框相邻的复选框",
      "effect": "控制该侧该级示意路径点是否启用。",
      "recommend": "先保持截图配置。"
    },
    {
      "id": "auto-search--p-via-points-出侧-远端过渡距离",
      "page": "auto-search",
      "target": "auto-search--s3-9",
      "group": "Via points",
      "label": "出侧 · 远端过渡距离",
      "value": "200 mm",
      "meaning": "截图 出侧 的无文字距离框",
      "effect": "改变进出路径点距离。距离较长时尤其要核对可用空间。",
      "recommend": "按工件几何与可用空间测试。"
    },
    {
      "id": "auto-search--p-via-points-出侧-远端过渡开关",
      "page": "auto-search",
      "target": "auto-search--s3-9",
      "group": "Via points",
      "label": "出侧 · 远端过渡开关",
      "value": "开启",
      "meaning": "距离框相邻的复选框",
      "effect": "控制该侧该级示意路径点是否启用。",
      "recommend": "先保持截图配置。"
    },
    {
      "id": "auto-search--p-via-points-出侧-接近或退出距离",
      "page": "auto-search",
      "target": "auto-search--s3-9",
      "group": "Via points",
      "label": "出侧 · 接近或退出距离",
      "value": "50 mm",
      "meaning": "截图 出侧 的无文字距离框",
      "effect": "改变进出路径点距离。",
      "recommend": "按工件几何与可用空间测试。"
    },
    {
      "id": "auto-search--p-via-points-出侧-接近或退出开关",
      "page": "auto-search",
      "target": "auto-search--s3-9",
      "group": "Via points",
      "label": "出侧 · 接近或退出开关",
      "value": "开启",
      "meaning": "距离框相邻的复选框",
      "effect": "控制该侧该级示意路径点是否启用。",
      "recommend": "先保持截图配置。"
    },
    {
      "id": "auto-search--p-via-points-出侧-额外近端距离",
      "page": "auto-search",
      "target": "auto-search--s3-9",
      "group": "Via points",
      "label": "出侧 · 额外近端距离",
      "value": "20 mm",
      "meaning": "截图 出侧 的无文字距离框",
      "effect": "改变进出路径点距离。",
      "recommend": "按工件几何与可用空间测试。"
    },
    {
      "id": "auto-search--p-via-points-出侧-额外近端开关",
      "page": "auto-search",
      "target": "auto-search--s3-9",
      "group": "Via points",
      "label": "出侧 · 额外近端开关",
      "value": "关闭",
      "meaning": "距离框相邻的复选框",
      "effect": "控制该侧该级示意路径点是否启用。",
      "recommend": "先保持截图配置。"
    },
    {
      "id": "auto-search--p-scenario-defaults-scenario",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "Scenario",
      "value": "Wire2D",
      "meaning": "当前编辑的寻位场景",
      "effect": "选定 Wire2D 等不同场景的默认参数组。",
      "recommend": "选择与实机寻位方式对应的场景。"
    },
    {
      "id": "auto-search--p-scenario-defaults-corner-oriented",
      "page": "auto-search",
      "target": "auto-search--s3-10-corner-oriented",
      "group": "Scenario Defaults",
      "label": "Corner oriented",
      "value": "关闭",
      "meaning": "选择是否参考接头角点定向",
      "effect": "取决于接头和寻位维度，官方 5.0 帮助举例涉及三维寻位。",
      "recommend": "未验证工况先保持现状。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-1-行-左值",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 1 行 · 左值",
      "value": "0 °",
      "meaning": "截图可见的角度字段。正式英文名需查看 Tooltip。",
      "effect": "影响寻位接触姿态或位置。未取得悬停提示，具体轴、方向和参考点待确认。",
      "recommend": "先保持 0，验证实际接触几何后再调整。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-1-行-右值",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 1 行 · 右值",
      "value": "0 ° · 灰显",
      "meaning": "截图可见的角度字段。正式英文名需查看 Tooltip。",
      "effect": "影响寻位接触姿态或位置。未取得悬停提示，具体轴、方向和参考点待确认。",
      "recommend": "先保持 0，验证实际接触几何后再调整。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-1-行-锁定",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 1 行 · 锁定",
      "value": "锁定",
      "meaning": "多检测点的参数联动按钮",
      "effect": "解除锁定后可分别配置不同接触点的值。",
      "recommend": "需单独配置时再解除锁定。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-2-行-左值",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 2 行 · 左值",
      "value": "0 °",
      "meaning": "截图可见的角度字段。正式英文名需查看 Tooltip。",
      "effect": "影响寻位接触姿态或位置。未取得悬停提示，具体轴、方向和参考点待确认。",
      "recommend": "先保持 0，验证实际接触几何后再调整。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-2-行-右值",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 2 行 · 右值",
      "value": "0 ° · 灰显",
      "meaning": "截图可见的角度字段。正式英文名需查看 Tooltip。",
      "effect": "影响寻位接触姿态或位置。未取得悬停提示，具体轴、方向和参考点待确认。",
      "recommend": "先保持 0，验证实际接触几何后再调整。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-2-行-锁定",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 2 行 · 锁定",
      "value": "锁定",
      "meaning": "多检测点的参数联动按钮",
      "effect": "解除锁定后可分别配置不同接触点的值。",
      "recommend": "需单独配置时再解除锁定。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-3-行-左值",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 3 行 · 左值",
      "value": "0 °",
      "meaning": "截图可见的角度字段。正式英文名需查看 Tooltip。",
      "effect": "影响寻位接触姿态或位置。未取得悬停提示，具体轴、方向和参考点待确认。",
      "recommend": "先保持 0，验证实际接触几何后再调整。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-3-行-右值",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 3 行 · 右值",
      "value": "0 ° · 灰显",
      "meaning": "截图可见的角度字段。正式英文名需查看 Tooltip。",
      "effect": "影响寻位接触姿态或位置。未取得悬停提示，具体轴、方向和参考点待确认。",
      "recommend": "先保持 0，验证实际接触几何后再调整。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-3-行-锁定",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 3 行 · 锁定",
      "value": "锁定",
      "meaning": "多检测点的参数联动按钮",
      "effect": "解除锁定后可分别配置不同接触点的值。",
      "recommend": "需单独配置时再解除锁定。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-4-行-左值",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 4 行 · 左值",
      "value": "0 °",
      "meaning": "截图可见的角度字段。正式英文名需查看 Tooltip。",
      "effect": "影响寻位接触姿态或位置。未取得悬停提示，具体轴、方向和参考点待确认。",
      "recommend": "先保持 0，验证实际接触几何后再调整。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-4-行-右值",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 4 行 · 右值",
      "value": "0 ° · 灰显",
      "meaning": "截图可见的角度字段。正式英文名需查看 Tooltip。",
      "effect": "影响寻位接触姿态或位置。未取得悬停提示，具体轴、方向和参考点待确认。",
      "recommend": "先保持 0，验证实际接触几何后再调整。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-4-行-锁定",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 4 行 · 锁定",
      "value": "锁定",
      "meaning": "多检测点的参数联动按钮",
      "effect": "解除锁定后可分别配置不同接触点的值。",
      "recommend": "需单独配置时再解除锁定。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-5-行-左值",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 5 行 · 左值",
      "value": "0 mm",
      "meaning": "截图可见的距离字段。正式英文名需查看 Tooltip。",
      "effect": "影响寻位接触姿态或位置。未取得悬停提示，具体轴、方向和参考点待确认。",
      "recommend": "先保持 0，验证实际接触几何后再调整。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-5-行-右值",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 5 行 · 右值",
      "value": "0 mm · 灰显",
      "meaning": "截图可见的距离字段。正式英文名需查看 Tooltip。",
      "effect": "影响寻位接触姿态或位置。未取得悬停提示，具体轴、方向和参考点待确认。",
      "recommend": "先保持 0，验证实际接触几何后再调整。"
    },
    {
      "id": "auto-search--p-scenario-defaults-图标第-5-行-锁定",
      "page": "auto-search",
      "target": "auto-search--s3-10",
      "group": "Scenario Defaults",
      "label": "图标第 5 行 · 锁定",
      "value": "锁定",
      "meaning": "多检测点的参数联动按钮",
      "effect": "解除锁定后可分别配置不同接触点的值。",
      "recommend": "需单独配置时再解除锁定。"
    },
    {
      "id": "auto-search--p-scenario-defaults-parameter",
      "page": "auto-search",
      "target": "auto-search--s3-10-advanced-parameter-value",
      "group": "Scenario Defaults",
      "label": "Parameter",
      "value": "表为空",
      "meaning": "寻位场景扩展参数的键",
      "effect": "添加后用于配置场景扩展，支持键名及类型须确认。",
      "recommend": "无明确受支持键名时留空。"
    },
    {
      "id": "auto-search--p-scenario-defaults-value",
      "page": "auto-search",
      "target": "auto-search--s3-10-advanced-parameter-value",
      "group": "Scenario Defaults",
      "label": "Value",
      "value": "表为空",
      "meaning": "寻位场景扩展参数的值",
      "effect": "含义与对应 Parameter 的定义有关。",
      "recommend": "依据已确认的字段类型填写。"
    },
    {
      "id": "auto-search--p-scenario-defaults-advanced-plus",
      "page": "auto-search",
      "target": "auto-search--s3-10-advanced-parameter-value",
      "group": "Scenario Defaults",
      "label": "Advanced · ＋",
      "value": "添加按钮",
      "meaning": "添加扩展参数",
      "effect": "在场景表增加一行。",
      "recommend": "只添加已经确认的参数。"
    },
    {
      "id": "auto-search--p-scenario-defaults-advanced-x",
      "page": "auto-search",
      "target": "auto-search--s3-10-advanced-parameter-value",
      "group": "Scenario Defaults",
      "label": "Advanced · ×",
      "value": "删除按钮 · 灰显",
      "meaning": "删除扩展参数",
      "effect": "移除选中的一行。",
      "recommend": "保存设置前核对。"
    },
    {
      "id": "auto-search--p-scenario-defaults-reset-to-defaults",
      "page": "auto-search",
      "target": "auto-search--s3-10-reset-to-defaults",
      "group": "Scenario Defaults",
      "label": "Reset to defaults",
      "value": "重置按钮",
      "meaning": "恢复默认配置",
      "effect": "可能重置现有距离、变量配置及场景参数。",
      "recommend": "操作前备份工程。"
    },
    {
      "id": "auto-search--p-窗口按钮-apply-all",
      "page": "auto-search",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "Apply all",
      "value": "应用按钮",
      "meaning": "应用窗口相关配置",
      "effect": "在 VC 中应用设置。各机器人、既有路径和预设仍需分别检查。",
      "recommend": "应用、保存预设并复核测试路径。"
    },
    {
      "id": "auto-search--p-窗口按钮-close",
      "page": "auto-search",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "Close",
      "value": "关闭按钮",
      "meaning": "关闭 Robot settings 窗口",
      "effect": "退出当前设置窗口。",
      "recommend": "需要保留修改时先应用和保存。"
    },
    {
      "id": "auto-search--p-窗口按钮-右上角-x",
      "page": "auto-search",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "右上角 ×",
      "value": "关闭控件",
      "meaning": "窗口关闭入口",
      "effect": "具体未保存变更的提示依软件行为。",
      "recommend": "先确认配置已应用和保存。"
    },
    {
      "id": "setup--p-cell-setup-robot",
      "page": "setup",
      "target": "setup--s4-1",
      "group": "Cell setup",
      "label": "Robot",
      "value": "ARC-2000i · 灰显",
      "meaning": "当前被配置的机器人",
      "effect": "决定本页所针对的机器人组件。",
      "recommend": "确认当前选择的是目标机器人。"
    },
    {
      "id": "setup--p-cell-setup-gantry-track",
      "page": "setup",
      "target": "setup--s4-1-gantry-track",
      "group": "Cell setup",
      "label": "Gantry/Track",
      "value": "Heavy Robot Gantry",
      "meaning": "机器人基座关联的轨道或龙门组件",
      "effect": "正确关联后可供联合求解使用。",
      "recommend": "选择实际安装的机器人侧外部轴。"
    },
    {
      "id": "setup--p-cell-setup-positioner",
      "page": "setup",
      "target": "setup--s4-1-positioner",
      "group": "Cell setup",
      "label": "Positioner",
      "value": "Positioner - 2 Axis",
      "meaning": "工件侧变位机",
      "effect": "旋转或移动工件及其焊缝。",
      "recommend": "选择正确的工件侧变位机。"
    },
    {
      "id": "setup--p-cell-setup-end-of-arm-tool",
      "page": "setup",
      "target": "setup--s4-1-end-of-arm-tool",
      "group": "Cell setup",
      "label": "End of arm tool",
      "value": "空",
      "meaning": "法兰末端工具组件",
      "effect": "指定独立工具组件时可建立相应关联。",
      "recommend": "确认焊枪是独立组件还是内置几何。"
    },
    {
      "id": "setup--p-cell-setup-run-setup",
      "page": "setup",
      "target": "setup--s4-1-run-setup",
      "group": "Cell setup",
      "label": "Run setup",
      "value": "执行按钮",
      "meaning": "执行工站组件配置",
      "effect": "可为组件设置所需类别和属性。",
      "recommend": "建模和安装关系完成后执行，并复查配置。"
    },
    {
      "id": "setup--p-multi-robot-sync-enabled",
      "page": "setup",
      "target": "setup--s4-2-sync-enabled",
      "group": "Multi-robot",
      "label": "Sync enabled",
      "value": "关闭",
      "meaning": "多机器人同步模式",
      "effect": "可启用同步相关功能。焊缝分配、互锁和碰撞仍需工程验证。",
      "recommend": "独立焊接先关闭，协调时验证开启。"
    },
    {
      "id": "setup--p-multi-robot-sequence-name-filter",
      "page": "setup",
      "target": "setup--s4-2-sequence-name-filter",
      "group": "Multi-robot",
      "label": "Sequence name filter",
      "value": "开启",
      "meaning": "与多机器人序列名称相关的过滤开关",
      "effect": "具体 5.2 匹配规则待确认。",
      "recommend": "保持开启，并独立配置实际互锁。"
    },
    {
      "id": "setup--p-multi-robot-handling-guide-visibility",
      "page": "setup",
      "target": "setup--s4-2-handling-guide",
      "group": "Multi-robot",
      "label": "Handling Guide · Visibility",
      "value": "图示为隐藏",
      "meaning": "引导对象的可见性按钮",
      "effect": "切换三维视图中引导对象的显示。",
      "recommend": "需操作引导对象时显示。"
    },
    {
      "id": "setup--p-multi-robot-handling-guide-touch-up",
      "page": "setup",
      "target": "setup--s4-2-handling-guide",
      "group": "Multi-robot",
      "label": "Handling Guide · Touch up",
      "value": "记录按钮",
      "meaning": "设置引导对象的默认位置",
      "effect": "将当前引导对象位置记录为新的默认位置。",
      "recommend": "确认目标位置后记录。"
    },
    {
      "id": "setup--p-multi-robot-handling-guide-jump-to",
      "page": "setup",
      "target": "setup--s4-2-handling-guide",
      "group": "Multi-robot",
      "label": "Handling Guide · Jump to",
      "value": "跳转按钮",
      "meaning": "调出记录的引导位置",
      "effect": "将引导对象移动到默认位置。",
      "recommend": "记录后再调用。"
    },
    {
      "id": "setup--p-kinematics-wrist-singularity",
      "page": "setup",
      "target": "setup--s4-3-wrist-singularity",
      "group": "Kinematics",
      "label": "Wrist singularity",
      "value": "8°",
      "meaning": "工站设置中的腕部奇异判定阈值",
      "effect": "增大后一般更保守。Solver 中有各自的阈值。",
      "recommend": "先保留 8°，再与实际 kinematics 对照。"
    },
    {
      "id": "setup--p-default-config-base-tool-config",
      "page": "setup",
      "target": "setup--s4-4-config",
      "group": "Default config, base, tool",
      "label": "Config",
      "value": "Use template",
      "meaning": "默认使用的逆运动学构型来源",
      "effect": "可能选择不同手臂姿态到达同一 TCP。",
      "recommend": "先使用可追溯的模板构型。"
    },
    {
      "id": "setup--p-default-config-base-tool-base",
      "page": "setup",
      "target": "setup--s4-4-base",
      "group": "Default config, base, tool",
      "label": "Base",
      "value": "Use template",
      "meaning": "默认程序坐标系来源",
      "effect": "影响目标位置如何随工件坐标系或变位机关联。",
      "recommend": "验证工件与变位机运动关系。"
    },
    {
      "id": "setup--p-default-config-base-tool-process-tool",
      "page": "setup",
      "target": "setup--s4-4-process-tool-search-tool-search",
      "group": "Default config, base, tool",
      "label": "Process tool",
      "value": "Use current",
      "meaning": "默认加工工具来源",
      "effect": "影响加工动作采用的 TCP。",
      "recommend": "确认当前激活的加工工具。"
    },
    {
      "id": "setup--p-default-config-base-tool-search-tool",
      "page": "setup",
      "target": "setup--s4-4-process-tool-search-tool-search",
      "group": "Default config, base, tool",
      "label": "Search tool",
      "value": "Use current",
      "meaning": "默认接触寻位工具来源",
      "effect": "影响接触工具及其 TCP。",
      "recommend": "确认选用的接触工具经过标定。"
    },
    {
      "id": "setup--p-default-config-base-tool-search-external-tool",
      "page": "setup",
      "target": "setup--s4-4-process-tool-search-tool-search",
      "group": "Default config, base, tool",
      "label": "Search external tool",
      "value": "Use current",
      "meaning": "默认外部传感器工具来源",
      "effect": "影响外置传感器对应的参考 TCP。",
      "recommend": "实机需要独立 TCP 时核对标定。"
    },
    {
      "id": "setup--p-default-config-base-tool-turn-j1",
      "page": "setup",
      "target": "setup--s4-4-turn-j1-j4-j6",
      "group": "Default config, base, tool",
      "label": "Turn J1",
      "value": "0",
      "meaning": "第 1 轴的默认旋转圈数配置",
      "effect": "可能影响转角等价解、线缆扭转及后处理圈数。",
      "recommend": "保持 0，验证特定路径需求后再改。"
    },
    {
      "id": "setup--p-default-config-base-tool-turn-j4",
      "page": "setup",
      "target": "setup--s4-4",
      "group": "Default config, base, tool",
      "label": "Turn J4",
      "value": "0",
      "meaning": "第 4 轴的默认旋转圈数配置",
      "effect": "可能影响转角等价解、线缆扭转及后处理圈数。",
      "recommend": "保持 0，验证特定路径需求后再改。"
    },
    {
      "id": "setup--p-default-config-base-tool-turn-j6",
      "page": "setup",
      "target": "setup--s4-4",
      "group": "Default config, base, tool",
      "label": "Turn J6",
      "value": "0",
      "meaning": "第 6 轴的默认旋转圈数配置",
      "effect": "可能影响转角等价解、线缆扭转及后处理圈数。",
      "recommend": "保持 0，验证特定路径需求后再改。"
    },
    {
      "id": "setup--p-tool-settings-tool",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Tool settings",
      "label": "Tool",
      "value": "Tool0 当前选中",
      "meaning": "内部工具名与编号列",
      "effect": "选择相应工具行以对照它的组件、显示及碰撞体。",
      "recommend": "按实际工具编号识别。"
    },
    {
      "id": "setup--p-tool-settings-component",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Tool settings",
      "label": "Component",
      "value": "可见行均为空",
      "meaning": "与内部工具对应的 CAD 组件列",
      "effect": "关联用于显示的 CAD 几何。",
      "recommend": "选用正确的工具模型。"
    },
    {
      "id": "setup--p-tool-settings-visibility",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Tool settings",
      "label": "Visibility",
      "value": "可见行复选框灰显",
      "meaning": "工具组件显示列",
      "effect": "切换已关联组件的可见性。",
      "recommend": "按调试需要显示。"
    },
    {
      "id": "setup--p-tool-settings-collider",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Tool settings",
      "label": "Collider",
      "value": "可见行均为空",
      "meaning": "用于工具碰撞检查的组件列",
      "effect": "显式指定碰撞几何，未指定时旧版帮助描述可能从法兰组件推断。",
      "recommend": "在当前布局中验证实际检测覆盖。"
    },
    {
      "id": "setup--p-tool-settings-tool0",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Tool settings",
      "label": "Tool0",
      "value": "Component 空 · Visibility 灰显 · Collider 空",
      "meaning": "截图中可见的工具行",
      "effect": "为本行关联 CAD 组件和碰撞体，并控制相关显示。",
      "recommend": "根据实际工具及法兰安装关系配置。"
    },
    {
      "id": "setup--p-tool-settings-torch1",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Tool settings",
      "label": "Torch1",
      "value": "Component 空 · Visibility 灰显 · Collider 空",
      "meaning": "截图中可见的工具行",
      "effect": "为本行关联 CAD 组件和碰撞体，并控制相关显示。",
      "recommend": "根据实际工具及法兰安装关系配置。"
    },
    {
      "id": "setup--p-tool-settings-tool2",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Tool settings",
      "label": "Tool2",
      "value": "Component 空 · Visibility 灰显 · Collider 空",
      "meaning": "截图中可见的工具行",
      "effect": "为本行关联 CAD 组件和碰撞体，并控制相关显示。",
      "recommend": "根据实际工具及法兰安装关系配置。"
    },
    {
      "id": "setup--p-tool-settings-tool3",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Tool settings",
      "label": "Tool3",
      "value": "Component 空 · Visibility 灰显 · Collider 空",
      "meaning": "截图中可见的工具行",
      "effect": "为本行关联 CAD 组件和碰撞体，并控制相关显示。",
      "recommend": "根据实际工具及法兰安装关系配置。"
    },
    {
      "id": "setup--p-tool-settings-tool4",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Tool settings",
      "label": "Tool4",
      "value": "Component 空 · Visibility 灰显 · Collider 空",
      "meaning": "截图中可见的工具行",
      "effect": "为本行关联 CAD 组件和碰撞体，并控制相关显示。",
      "recommend": "根据实际工具及法兰安装关系配置。"
    },
    {
      "id": "setup--p-tool-settings-tool5",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Tool settings",
      "label": "Tool5",
      "value": "Component 空 · Visibility 灰显 · Collider 空",
      "meaning": "截图中可见的工具行",
      "effect": "为本行关联 CAD 组件和碰撞体，并控制相关显示。",
      "recommend": "根据实际工具及法兰安装关系配置。"
    },
    {
      "id": "setup--p-tool-settings-tool6",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Tool settings",
      "label": "Tool6",
      "value": "Component 空 · Visibility 灰显 · Collider 空",
      "meaning": "截图中可见的工具行",
      "effect": "为本行关联 CAD 组件和碰撞体，并控制相关显示。",
      "recommend": "根据实际工具及法兰安装关系配置。"
    },
    {
      "id": "setup--p-tool-settings-tool7",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Tool settings",
      "label": "Tool7",
      "value": "Component 空 · Visibility 灰显 · Collider 空",
      "meaning": "截图中可见的工具行",
      "effect": "为本行关联 CAD 组件和碰撞体，并控制相关显示。",
      "recommend": "根据实际工具及法兰安装关系配置。"
    },
    {
      "id": "setup--p-dimensions-wire-length",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Dimensions",
      "label": "Wire length",
      "value": "15 mm",
      "meaning": "从气体喷嘴前端伸出的焊丝长度",
      "effect": "影响寻位接触几何。与 CTWD 概念区分。",
      "recommend": "按实际测量，核对量测基准。"
    },
    {
      "id": "setup--p-dimensions-wire-diameter",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Dimensions",
      "label": "Wire diameter",
      "value": "1.6 mm",
      "meaning": "焊丝直径",
      "effect": "影响工具的接触几何定义。",
      "recommend": "按所用焊丝实际直径。"
    },
    {
      "id": "setup--p-dimensions-torch-diameter",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Dimensions",
      "label": "Torch diameter",
      "value": "22 mm",
      "meaning": "喷嘴相关外径",
      "effect": "影响喷嘴接触几何。",
      "recommend": "按厂商尺寸图及实物核对。"
    },
    {
      "id": "setup--p-dimensions-shoulder-distance",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Dimensions",
      "label": "Shoulder distance",
      "value": "18 mm",
      "meaning": "喷嘴肩部的相关轴向距离",
      "effect": "改变肩部相对参考面的接触位置。",
      "recommend": "使用实物及官方工具示意确认。"
    },
    {
      "id": "setup--p-dimensions-shoulder-diameter",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Dimensions",
      "label": "Shoulder diameter",
      "value": "25 mm",
      "meaning": "喷嘴肩部直径",
      "effect": "改变肩部接触几何。",
      "recommend": "按实际尺寸配置。"
    },
    {
      "id": "setup--p-dimensions-tandem-twin",
      "page": "setup",
      "target": "setup--s4-5-tandem-twin",
      "group": "Dimensions",
      "label": "Tandem / twin",
      "value": "关闭",
      "meaning": "双丝焊枪相关设置",
      "effect": "开启后可能涉及双丝间距、倾角和 TCP 定义。",
      "recommend": "普通单丝保持关闭。"
    },
    {
      "id": "setup--p-advanced-approach-axis",
      "page": "setup",
      "target": "setup--s4-5",
      "group": "Advanced",
      "label": "Approach axis",
      "value": "空",
      "meaning": "工具接近方向的参考轴",
      "effect": "设错时可能改变自动生成的接近方向。",
      "recommend": "确认 TCP 轴和软件默认定义后再覆盖。"
    },
    {
      "id": "setup--p-advanced-orientation-axis",
      "page": "setup",
      "target": "setup--s4-5-advanced-approach-axis-orientati",
      "group": "Advanced",
      "label": "Orientation axis",
      "value": "空",
      "meaning": "工具姿态定向的参考轴",
      "effect": "设错时可能产生不正确的焊枪姿态。",
      "recommend": "确认 TCP 轴方向后再覆盖。"
    },
    {
      "id": "setup--p-robot-collision-detectors-detector",
      "page": "setup",
      "target": "setup--s4-6",
      "group": "Robot collision detectors",
      "label": "Detector",
      "value": "3 个可见检测器",
      "meaning": "检测器名称列",
      "effect": "指示项目中的具体检测器。名称无法确定 A/B 列表。",
      "recommend": "核对组件列表。"
    },
    {
      "id": "setup--p-robot-collision-detectors-use",
      "page": "setup",
      "target": "setup--s4-6",
      "group": "Robot collision detectors",
      "label": "Use",
      "value": "1 个勾选",
      "meaning": "检测器启用列",
      "effect": "启用项参与相应的路径检查。",
      "recommend": "确认覆盖机器人、工具、工件及工装。"
    },
    {
      "id": "setup--p-robot-collision-detectors-robot-vs-workpiece-plus-positioner",
      "page": "setup",
      "target": "setup--s4-6",
      "group": "Robot collision detectors",
      "label": "Robot vs Workpiece+positioner",
      "value": "开启",
      "meaning": "截图中已选用的检测器",
      "effect": "启用时使用该检测器的组件配置。",
      "recommend": "检查焊枪及工装是否纳入检测。"
    },
    {
      "id": "setup--p-robot-collision-detectors-选择-vs-世界",
      "page": "setup",
      "target": "setup--s4-6",
      "group": "Robot collision detectors",
      "label": "选择 vs 世界",
      "value": "关闭",
      "meaning": "截图中检测器名称",
      "effect": "启用后使用该检测器对应的组件对。",
      "recommend": "按实际组件关系决定启用。"
    },
    {
      "id": "setup--p-robot-collision-detectors-selection-vs-world",
      "page": "setup",
      "target": "setup--s4-6",
      "group": "Robot collision detectors",
      "label": "Selection vs World",
      "value": "关闭",
      "meaning": "截图中另一个检测器名称",
      "effect": "启用后使用该检测器对应的组件对。",
      "recommend": "核查与上一检测器是否重复及覆盖范围。"
    },
    {
      "id": "setup--p-窗口按钮-apply-all",
      "page": "setup",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "Apply all",
      "value": "应用按钮",
      "meaning": "应用窗口相关配置",
      "effect": "在 VC 中应用设置。各机器人、既有路径和预设仍需分别检查。",
      "recommend": "应用、保存预设并复核测试路径。"
    },
    {
      "id": "setup--p-窗口按钮-close",
      "page": "setup",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "Close",
      "value": "关闭按钮",
      "meaning": "关闭 Robot settings 窗口",
      "effect": "退出当前设置窗口。",
      "recommend": "需要保留修改时先应用和保存。"
    },
    {
      "id": "setup--p-窗口按钮-右上角-x",
      "page": "setup",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "右上角 ×",
      "value": "关闭控件",
      "meaning": "窗口关闭入口",
      "effect": "具体未保存变更的提示依软件行为。",
      "recommend": "先确认配置已应用和保存。"
    },
    {
      "id": "solver-process--p-presets-use-legacy-solver",
      "page": "solver-process",
      "target": "solver-process--s5-1-use-legacy-solver",
      "group": "Presets",
      "label": "Use Legacy Solver",
      "value": "关闭",
      "meaning": "选择是否切换到旧版求解器",
      "effect": "开启后采用旧版实现，同名参数的内部逻辑可能有版本差异。",
      "recommend": "使用新版时保持关闭。"
    },
    {
      "id": "solver-process--p-presets-presets",
      "page": "solver-process",
      "target": "solver-process--s5-1",
      "group": "Presets",
      "label": "Presets",
      "value": "Preset_1",
      "meaning": "选择当前求解预设",
      "effect": "切换后查看或编辑所选的一组参数。",
      "recommend": "按短焊缝、长焊缝和复杂焊缝独立保存。"
    },
    {
      "id": "solver-process--p-presets-plus-新增预设",
      "page": "solver-process",
      "target": "solver-process--s5-1",
      "group": "Presets",
      "label": "＋ · 新增预设",
      "value": "按钮",
      "meaning": "建立一组独立求解参数",
      "effect": "在当前求解器类别内添加预设。",
      "recommend": "按用途命名。"
    },
    {
      "id": "solver-process--p-presets-x-删除预设",
      "page": "solver-process",
      "target": "solver-process--s5-1",
      "group": "Presets",
      "label": "× · 删除预设",
      "value": "按钮",
      "meaning": "删除所选预设",
      "effect": "删除当前选中的配置。",
      "recommend": "先确认预设及备份。"
    },
    {
      "id": "solver-process--p-presets-文件图标-1-箭头",
      "page": "solver-process",
      "target": "solver-process--s5-1",
      "group": "Presets",
      "label": "文件图标 1 · 箭头",
      "value": "按钮",
      "meaning": "与参数文件交换相关的图标",
      "effect": "原文推测用于导入或载入文件。图标含义按原文整理，准确方向需核对软件悬停提示。",
      "recommend": "悬停确认方向再操作。"
    },
    {
      "id": "solver-process--p-presets-文件图标-2-反向箭头",
      "page": "solver-process",
      "target": "solver-process--s5-1",
      "group": "Presets",
      "label": "文件图标 2 · 反向箭头",
      "value": "按钮",
      "meaning": "与参数文件交换相关的第二个图标",
      "effect": "原文推测用于导出或传递参数。图标含义按原文整理，准确方向需核对软件悬停提示。",
      "recommend": "悬停确认方向再操作。"
    },
    {
      "id": "solver-process--p-presets-环形图标-重新加载-恢复",
      "page": "solver-process",
      "target": "solver-process--s5-1",
      "group": "Presets",
      "label": "环形图标 · 重新加载／恢复",
      "value": "按钮",
      "meaning": "重新读取或恢复配置的图标",
      "effect": "确切动作以悬停提示为准。",
      "recommend": "确认是否会覆盖未保存的修改。"
    },
    {
      "id": "solver-process--p-presets-磁盘-保存预设",
      "page": "solver-process",
      "target": "solver-process--s5-1",
      "group": "Presets",
      "label": "磁盘 · 保存预设",
      "value": "按钮 · 灰显",
      "meaning": "保存当前配置",
      "effect": "保存预设修改。",
      "recommend": "核对预设名称后保存。"
    },
    {
      "id": "solver-process--p-general-solution-time",
      "page": "solver-process",
      "target": "solver-process--s5-2-solution-time-求解时间",
      "group": "General",
      "label": "Solution time",
      "value": "10 s",
      "meaning": "寻找可执行加工路径的时间预算",
      "effect": "加长可增加尝试次数，结果取决于路径和约束。",
      "recommend": "普通车架 20 s。"
    },
    {
      "id": "solver-process--p-general-optimize-time",
      "page": "solver-process",
      "target": "solver-process--s5-2-optimize-time-优化时间",
      "group": "General",
      "label": "Optimize Time",
      "value": "10 s",
      "meaning": "改善可行解的优化时间预算",
      "effect": "可能改善运动连续性或运动量，5.2 内部目标待确认。",
      "recommend": "普通车架 10 s。"
    },
    {
      "id": "solver-process--p-general-interpolation-step",
      "page": "solver-process",
      "target": "solver-process--s5-2-interpolation-step-插值步长",
      "group": "General",
      "label": "Interpolation step",
      "value": "10 mm",
      "meaning": "路径离散检查的采样间距",
      "effect": "步长更小通常检查更细，耗时可能增加。",
      "recommend": "常规车架 5 mm，狭窄处另行精细验证。"
    },
    {
      "id": "solver-process--p-general-tool",
      "page": "solver-process",
      "target": "solver-process--s5-2-tool",
      "group": "General",
      "label": "Tool",
      "value": "Default",
      "meaning": "求解工具配置",
      "effect": "选项影响允许使用的工具。具体下拉项受工站设置影响。",
      "recommend": "单焊枪保持 Default。"
    },
    {
      "id": "solver-process--p-general-config",
      "page": "solver-process",
      "target": "solver-process--s5-2-config",
      "group": "General",
      "label": "Config",
      "value": "Default",
      "meaning": "求解器的机器人构型策略",
      "effect": "改变逆解候选构型，可能改善可达性并影响腕部连贯性。",
      "recommend": "保持 Default，再按需要验证调整。"
    },
    {
      "id": "solver-process--p-constraints-polar-singularity",
      "page": "solver-process",
      "target": "solver-process--s5-3-polar-singularity-极点奇异性",
      "group": "Constraints",
      "label": "Polar singularity",
      "value": "100 mm",
      "meaning": "腕部相对第一轴的极点奇异约束，参考旧版定义",
      "effect": "阈值更高通常更保守，可达性可能降低。",
      "recommend": "保持 100 mm。"
    },
    {
      "id": "solver-process--p-constraints-wrist-singularity",
      "page": "solver-process",
      "target": "solver-process--s5-3-wrist-singularity-腕部奇异点",
      "group": "Constraints",
      "label": "Wrist singularity",
      "value": "10°",
      "meaning": "求解器腕部奇异约束",
      "effect": "阈值更高通常限制更多近奇异姿态。",
      "recommend": "8～10° 初试。"
    },
    {
      "id": "solver-process--p-constraints-via-clearance-via-clearance-第一个阈值",
      "page": "solver-process",
      "target": "solver-process--s5-4",
      "group": "Constraints · Via Clearance",
      "label": "Via Clearance · 第一个阈值",
      "value": "10 mm",
      "meaning": "较低过渡间隙阈值（工程理解）",
      "effect": "增大时可能更难通过狭窄区域。5.2 两阈值精确判据待确认。",
      "recommend": "保持 10 mm 初试。"
    },
    {
      "id": "solver-process--p-constraints-via-clearance-via-clearance-第二个阈值",
      "page": "solver-process",
      "target": "solver-process--s5-4",
      "group": "Constraints · Via Clearance",
      "label": "Via Clearance · 第二个阈值",
      "value": "100 mm",
      "meaning": "优选过渡间隙阈值（工程理解）",
      "effect": "增大可让过渡更保守。确切优选逻辑待确认。",
      "recommend": "保持 100 mm 初试。"
    },
    {
      "id": "solver-process--p-constraints-via-clearance-approach-departure",
      "page": "solver-process",
      "target": "solver-process--s5-4",
      "group": "Constraints · Via Clearance",
      "label": "Approach/Departure",
      "value": "30%",
      "meaning": "远端进出阶段间隙百分比",
      "effect": "增大后的工程预期是进出阶段更保守。实际换算关系待确认。",
      "recommend": "先保持 30%。"
    },
    {
      "id": "solver-process--p-constraints-via-clearance-near-away",
      "page": "solver-process",
      "target": "solver-process--s5-4",
      "group": "Constraints · Via Clearance",
      "label": "Near/Away",
      "value": "10%",
      "meaning": "近端进退阶段间隙百分比",
      "effect": "调低可允许近端动作更接近工件。实际换算关系待确认。",
      "recommend": "先保持 10%。"
    },
    {
      "id": "solver-process--p-constraints-stretch-stretch-外侧下限",
      "page": "solver-process",
      "target": "solver-process--s5-5",
      "group": "Constraints · Stretch",
      "label": "Stretch · 外侧下限",
      "value": "5%",
      "meaning": "截图左侧第一阈值",
      "effect": "工程上理解为较低的伸展限制。归一化基准待确认。",
      "recommend": "保持 5%。"
    },
    {
      "id": "solver-process--p-constraints-stretch-stretch-优选下限",
      "page": "solver-process",
      "target": "solver-process--s5-5",
      "group": "Constraints · Stretch",
      "label": "Stretch · 优选下限",
      "value": "20%",
      "meaning": "截图第二阈值",
      "effect": "提高时缩小优选区左侧范围。内部权重待确认。",
      "recommend": "保持 20%。"
    },
    {
      "id": "solver-process--p-constraints-stretch-stretch-优选上限",
      "page": "solver-process",
      "target": "solver-process--s5-5",
      "group": "Constraints · Stretch",
      "label": "Stretch · 优选上限",
      "value": "80%",
      "meaning": "截图第三阈值",
      "effect": "降低时缩小优选区右侧范围。内部权重待确认。",
      "recommend": "保持 80%。"
    },
    {
      "id": "solver-process--p-constraints-stretch-stretch-外侧上限",
      "page": "solver-process",
      "target": "solver-process--s5-5",
      "group": "Constraints · Stretch",
      "label": "Stretch · 外侧上限",
      "value": "95%",
      "meaning": "截图右侧第四阈值",
      "effect": "降低可使允许的伸展范围更保守。",
      "recommend": "保持 95%，验证后再收紧。"
    },
    {
      "id": "solver-process--p-external-joints-component",
      "page": "solver-process",
      "target": "solver-process--s5-6",
      "group": "External joints",
      "label": "Component",
      "value": "Heavy Robot Gantry／Positioner - 2 Axis",
      "meaning": "外部轴所属组件列",
      "effect": "把求解轴对应到实际机械组件。",
      "recommend": "核对组件和安装关系。"
    },
    {
      "id": "solver-process--p-external-joints-joint",
      "page": "solver-process",
      "target": "solver-process--s5-6",
      "group": "External joints",
      "label": "Joint",
      "value": "J1、J2、J3、Tilt、Roll",
      "meaning": "外部关节名称列",
      "effect": "标识对应的外部轴。",
      "recommend": "核对具体轴方向。"
    },
    {
      "id": "solver-process--p-external-joints-solution",
      "page": "solver-process",
      "target": "solver-process--s5-6",
      "group": "External joints",
      "label": "Solution",
      "value": "3 个 Constant · 2 个 Original",
      "meaning": "控制外部轴在求解中的策略列",
      "effect": "Original、Constant、Moving 的概念见原文。",
      "recommend": "结合焊缝长度和工艺确定。"
    },
    {
      "id": "solver-process--p-external-joints-j1-heavy-robot-gantry",
      "page": "solver-process",
      "target": "solver-process--s5-6",
      "group": "External joints",
      "label": "J1 (Heavy Robot Gantry)",
      "value": "Constant",
      "meaning": "天轨外部轴的 Solution 选择",
      "effect": "Original 保留原值。Constant 搜索沿路径不变的位置。Moving 允许沿路径改变位置。",
      "recommend": "短焊缝 Constant，长焊缝仅按已验证的主行走需要测试 Moving。"
    },
    {
      "id": "solver-process--p-external-joints-j2-heavy-robot-gantry",
      "page": "solver-process",
      "target": "solver-process--s5-6",
      "group": "External joints",
      "label": "J2 (Heavy Robot Gantry)",
      "value": "Constant",
      "meaning": "天轨外部轴的 Solution 选择",
      "effect": "Original 保留原值。Constant 搜索沿路径不变的位置。Moving 允许沿路径改变位置。",
      "recommend": "短焊缝 Constant，长焊缝仅按已验证的主行走需要测试 Moving。"
    },
    {
      "id": "solver-process--p-external-joints-j3-heavy-robot-gantry",
      "page": "solver-process",
      "target": "solver-process--s5-6",
      "group": "External joints",
      "label": "J3 (Heavy Robot Gantry)",
      "value": "Constant",
      "meaning": "天轨外部轴的 Solution 选择",
      "effect": "Original 保留原值。Constant 搜索沿路径不变的位置。Moving 允许沿路径改变位置。",
      "recommend": "短焊缝 Constant，长焊缝仅按已验证的主行走需要测试 Moving。"
    },
    {
      "id": "solver-process--p-external-joints-tilt-positioner-2-axis",
      "page": "solver-process",
      "target": "solver-process--s5-6",
      "group": "External joints",
      "label": "Tilt (Positioner - 2 Axis)",
      "value": "Original",
      "meaning": "工件变位机轴的 Solution 选择",
      "effect": "Original 保留原值。Constant 搜索沿路径不变的位置。Moving 允许沿路径改变位置。",
      "recommend": "保留 Original 以保留原始工艺姿态。"
    },
    {
      "id": "solver-process--p-external-joints-roll-positioner-2-axis",
      "page": "solver-process",
      "target": "solver-process--s5-6",
      "group": "External joints",
      "label": "Roll (Positioner - 2 Axis)",
      "value": "Original",
      "meaning": "工件变位机轴的 Solution 选择",
      "effect": "Original 保留原值。Constant 搜索沿路径不变的位置。Moving 允许沿路径改变位置。",
      "recommend": "保留 Original 以保留原始工艺姿态。"
    },
    {
      "id": "solver-process--p-position-offsets-rake-angle-开关",
      "page": "solver-process",
      "target": "solver-process--s5-7-rake-angle-推拉角",
      "group": "Position offsets",
      "label": "Rake angle · 开关",
      "value": "开启",
      "meaning": "允许求解调整焊枪推拉角",
      "effect": "开启后可在所设范围内改变沿焊缝方向的倾角。",
      "recommend": "按已验证工艺设定。"
    },
    {
      "id": "solver-process--p-position-offsets-rake-angle",
      "page": "solver-process",
      "target": "solver-process--s5-7-rake-angle-推拉角",
      "group": "Position offsets",
      "label": "Rake angle",
      "value": "-10 / -2 / 2 / 10°",
      "meaning": "推拉角的四个范围值",
      "effect": "负值 Push，正值 Pull。颜色可用于理解优选与扩展区，真实权重待确认。",
      "recommend": "初试保持当前范围，受实际工艺约束。"
    },
    {
      "id": "solver-process--p-position-offsets-rake-angle-value-1",
      "page": "solver-process",
      "target": "solver-process--s5-7-rake-angle-推拉角",
      "group": "Position offsets",
      "label": "Rake angle · 外侧下界",
      "value": "-10°",
      "meaning": "截图中从左数第 1 个 Rake angle 范围值。区间角色根据颜色作工程解释。",
      "effect": "负值 Push，正值 Pull。颜色可用于理解优选与扩展区，真实权重待确认。",
      "recommend": "原文初始组合中的对应值 -10°。"
    },
    {
      "id": "solver-process--p-position-offsets-rake-angle-value-2",
      "page": "solver-process",
      "target": "solver-process--s5-7-rake-angle-推拉角",
      "group": "Position offsets",
      "label": "Rake angle · 优选下界",
      "value": "-2°",
      "meaning": "截图中从左数第 2 个 Rake angle 范围值。区间角色根据颜色作工程解释。",
      "effect": "负值 Push，正值 Pull。颜色可用于理解优选与扩展区，真实权重待确认。",
      "recommend": "原文初始组合中的对应值 -2°。"
    },
    {
      "id": "solver-process--p-position-offsets-rake-angle-value-3",
      "page": "solver-process",
      "target": "solver-process--s5-7-rake-angle-推拉角",
      "group": "Position offsets",
      "label": "Rake angle · 优选上界",
      "value": "2°",
      "meaning": "截图中从左数第 3 个 Rake angle 范围值。区间角色根据颜色作工程解释。",
      "effect": "负值 Push，正值 Pull。颜色可用于理解优选与扩展区，真实权重待确认。",
      "recommend": "原文初始组合中的对应值 2°。"
    },
    {
      "id": "solver-process--p-position-offsets-rake-angle-value-4",
      "page": "solver-process",
      "target": "solver-process--s5-7-rake-angle-推拉角",
      "group": "Position offsets",
      "label": "Rake angle · 外侧上界",
      "value": "10°",
      "meaning": "截图中从左数第 4 个 Rake angle 范围值。区间角色根据颜色作工程解释。",
      "effect": "负值 Push，正值 Pull。颜色可用于理解优选与扩展区，真实权重待确认。",
      "recommend": "原文初始组合中的对应值 10°。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-angle-开关",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-angle-焊丝工作角偏移",
      "group": "Position offsets",
      "label": "Wire angle · 开关",
      "value": "开启",
      "meaning": "允许求解调整焊丝工作角",
      "effect": "改变接头两侧的焊丝角度。",
      "recommend": "先验证工艺允许的调整量。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-angle",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-angle-焊丝工作角偏移",
      "group": "Position offsets",
      "label": "Wire angle",
      "value": "-20 / -4 / 4 / 20°",
      "meaning": "焊丝工作角偏移的四个范围值",
      "effect": "放宽后允许更大的工作角变化，可能改变焊接姿态和工艺。",
      "recommend": "先试 -10 / -3 / 3 / 10°。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-angle-value-1",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-angle-焊丝工作角偏移",
      "group": "Position offsets",
      "label": "Wire angle · 外侧下界",
      "value": "-20°",
      "meaning": "截图中从左数第 1 个 Wire angle 范围值。区间角色根据颜色作工程解释。",
      "effect": "放宽后允许更大的工作角变化，可能改变焊接姿态和工艺。",
      "recommend": "原文初始组合中的对应值 -10°。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-angle-value-2",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-angle-焊丝工作角偏移",
      "group": "Position offsets",
      "label": "Wire angle · 优选下界",
      "value": "-4°",
      "meaning": "截图中从左数第 2 个 Wire angle 范围值。区间角色根据颜色作工程解释。",
      "effect": "放宽后允许更大的工作角变化，可能改变焊接姿态和工艺。",
      "recommend": "原文初始组合中的对应值 -3°。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-angle-value-3",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-angle-焊丝工作角偏移",
      "group": "Position offsets",
      "label": "Wire angle · 优选上界",
      "value": "4°",
      "meaning": "截图中从左数第 3 个 Wire angle 范围值。区间角色根据颜色作工程解释。",
      "effect": "放宽后允许更大的工作角变化，可能改变焊接姿态和工艺。",
      "recommend": "原文初始组合中的对应值 3°。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-angle-value-4",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-angle-焊丝工作角偏移",
      "group": "Position offsets",
      "label": "Wire angle · 外侧上界",
      "value": "20°",
      "meaning": "截图中从左数第 4 个 Wire angle 范围值。区间角色根据颜色作工程解释。",
      "effect": "放宽后允许更大的工作角变化，可能改变焊接姿态和工艺。",
      "recommend": "原文初始组合中的对应值 10°。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-roll-开关",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-roll-焊枪绕轴旋转",
      "group": "Position offsets",
      "label": "Wire roll · 开关",
      "value": "开启",
      "meaning": "允许求解使用 TCP 轴向旋转",
      "effect": "改变弯枪枪颈朝向，有助于局部避障。",
      "recommend": "检查电缆扭转及 J4、J6。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-roll",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-roll-焊枪绕轴旋转",
      "group": "Position offsets",
      "label": "Wire roll",
      "value": "-180 / -45 / 45 / 180°",
      "meaning": "沿 TCP Z 轴旋转的四个范围值",
      "effect": "扩大可增加枪颈旋转自由度。",
      "recommend": "可用原值测试，按电缆与关节限制收紧。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-roll-value-1",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-roll-焊枪绕轴旋转",
      "group": "Position offsets",
      "label": "Wire roll · 外侧下界",
      "value": "-180°",
      "meaning": "截图中从左数第 1 个 Wire roll 范围值。区间角色根据颜色作工程解释。",
      "effect": "扩大可增加枪颈旋转自由度。",
      "recommend": "原文初始组合中的对应值 -180°。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-roll-value-2",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-roll-焊枪绕轴旋转",
      "group": "Position offsets",
      "label": "Wire roll · 优选下界",
      "value": "-45°",
      "meaning": "截图中从左数第 2 个 Wire roll 范围值。区间角色根据颜色作工程解释。",
      "effect": "扩大可增加枪颈旋转自由度。",
      "recommend": "原文初始组合中的对应值 -45°。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-roll-value-3",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-roll-焊枪绕轴旋转",
      "group": "Position offsets",
      "label": "Wire roll · 优选上界",
      "value": "45°",
      "meaning": "截图中从左数第 3 个 Wire roll 范围值。区间角色根据颜色作工程解释。",
      "effect": "扩大可增加枪颈旋转自由度。",
      "recommend": "原文初始组合中的对应值 45°。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-roll-value-4",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-roll-焊枪绕轴旋转",
      "group": "Position offsets",
      "label": "Wire roll · 外侧上界",
      "value": "180°",
      "meaning": "截图中从左数第 4 个 Wire roll 范围值。区间角色根据颜色作工程解释。",
      "effect": "扩大可增加枪颈旋转自由度。",
      "recommend": "原文初始组合中的对应值 180°。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-offset-开关",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-offset-焊丝轴向偏移",
      "group": "Position offsets",
      "label": "Wire offset · 开关",
      "value": "关闭",
      "meaning": "允许全路径焊丝轴向偏移",
      "effect": "开启后有可能改变焊枪至工件的距离。",
      "recommend": "保持关闭。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-offset",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-offset-焊丝轴向偏移",
      "group": "Position offsets",
      "label": "Wire offset",
      "value": "0 / 0 mm · 灰显",
      "meaning": "全路径轴向偏移的两个边界",
      "effect": "放宽时可增加沿焊丝移动空间，同时改变工艺几何。",
      "recommend": "保持禁用。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-offset-value-1",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-offset-焊丝轴向偏移",
      "group": "Position offsets",
      "label": "Wire offset · 下界",
      "value": "0 mm · 灰显",
      "meaning": "截图中从左数第 1 个范围值。",
      "effect": "放宽时可增加沿焊丝移动空间，同时改变工艺几何。",
      "recommend": "保持禁用。"
    },
    {
      "id": "solver-process--p-position-offsets-wire-offset-value-2",
      "page": "solver-process",
      "target": "solver-process--s5-7-wire-offset-焊丝轴向偏移",
      "group": "Position offsets",
      "label": "Wire offset · 上界",
      "value": "0 mm · 灰显",
      "meaning": "截图中从左数第 2 个范围值。",
      "effect": "放宽时可增加沿焊丝移动空间，同时改变工艺几何。",
      "recommend": "保持禁用。"
    },
    {
      "id": "solver-process--p-start-end-offsets-flare-angle-开关",
      "page": "solver-process",
      "target": "solver-process--s5-8-flare-angle",
      "group": "Start/End offsets",
      "label": "Flare angle · 开关",
      "value": "开启",
      "meaning": "允许焊缝端部倾斜",
      "effect": "改变起点和终点附近的避障姿态。",
      "recommend": "按端板或内角工况验证。"
    },
    {
      "id": "solver-process--p-start-end-offsets-flare-angle",
      "page": "solver-process",
      "target": "solver-process--s5-8-flare-angle",
      "group": "Start/End offsets",
      "label": "Flare angle",
      "value": "0 / 45°",
      "meaning": "焊缝端部倾角范围",
      "effect": "放宽可以增加端部避障姿态候选。",
      "recommend": "普通焊缝 0～20° 起试。"
    },
    {
      "id": "solver-process--p-start-end-offsets-flare-angle-value-1",
      "page": "solver-process",
      "target": "solver-process--s5-8-flare-angle",
      "group": "Start/End offsets",
      "label": "Flare angle · 下界",
      "value": "0°",
      "meaning": "截图中从左数第 1 个 Flare angle 范围值。",
      "effect": "放宽可以增加端部避障姿态候选。",
      "recommend": "原文初始组合中的对应值 0°。"
    },
    {
      "id": "solver-process--p-start-end-offsets-flare-angle-value-2",
      "page": "solver-process",
      "target": "solver-process--s5-8-flare-angle",
      "group": "Start/End offsets",
      "label": "Flare angle · 上界",
      "value": "45°",
      "meaning": "截图中从左数第 2 个 Flare angle 范围值。",
      "effect": "放宽可以增加端部避障姿态候选。",
      "recommend": "原文初始组合中的对应值 20°。"
    },
    {
      "id": "solver-process--p-start-end-offsets-start-end-offset-开关",
      "page": "solver-process",
      "target": "solver-process--s5-8-start-end-offset",
      "group": "Start/End offsets",
      "label": "Start/End offset · 开关",
      "value": "关闭",
      "meaning": "允许调整焊缝端点",
      "effect": "开启后可能改变实际加工覆盖区。",
      "recommend": "保持关闭，除非工艺明确许可。"
    },
    {
      "id": "solver-process--p-start-end-offsets-start-end-offset",
      "page": "solver-process",
      "target": "solver-process--s5-8-start-end-offset",
      "group": "Start/End offsets",
      "label": "Start/End offset",
      "value": "0 / 0 mm · 灰显",
      "meaning": "端点位置偏移范围",
      "effect": "端点内移时实际覆盖长度可能变短。",
      "recommend": "保持禁用。"
    },
    {
      "id": "solver-process--p-start-end-offsets-start-end-offset-value-1",
      "page": "solver-process",
      "target": "solver-process--s5-8-start-end-offset",
      "group": "Start/End offsets",
      "label": "Start/End offset · 下界",
      "value": "0 mm · 灰显",
      "meaning": "截图中从左数第 1 个范围值。",
      "effect": "端点内移时实际覆盖长度可能变短。",
      "recommend": "保持禁用。"
    },
    {
      "id": "solver-process--p-start-end-offsets-start-end-offset-value-2",
      "page": "solver-process",
      "target": "solver-process--s5-8-start-end-offset",
      "group": "Start/End offsets",
      "label": "Start/End offset · 上界",
      "value": "0 mm · 灰显",
      "meaning": "截图中从左数第 2 个范围值。",
      "effect": "端点内移时实际覆盖长度可能变短。",
      "recommend": "保持禁用。"
    },
    {
      "id": "solver-process--p-start-end-offsets-wire-offset-开关",
      "page": "solver-process",
      "target": "solver-process--s5-8",
      "group": "Start/End offsets",
      "label": "Wire offset · 开关",
      "value": "关闭",
      "meaning": "允许端部焊丝轴向偏移",
      "effect": "改变引弧、收弧附近工具和工件的相对距离。",
      "recommend": "保持关闭。"
    },
    {
      "id": "solver-process--p-start-end-offsets-wire-offset",
      "page": "solver-process",
      "target": "solver-process--s5-8",
      "group": "Start/End offsets",
      "label": "Wire offset",
      "value": "0 / 0 mm · 灰显",
      "meaning": "焊缝端部轴向偏移边界",
      "effect": "改动会影响操作端部的相对位置。",
      "recommend": "保持禁用。"
    },
    {
      "id": "solver-process--p-start-end-offsets-wire-offset-value-1",
      "page": "solver-process",
      "target": "solver-process--s5-8",
      "group": "Start/End offsets",
      "label": "Wire offset · 下界",
      "value": "0 mm · 灰显",
      "meaning": "截图中从左数第 1 个范围值。",
      "effect": "改动会影响操作端部的相对位置。",
      "recommend": "保持禁用。"
    },
    {
      "id": "solver-process--p-start-end-offsets-wire-offset-value-2",
      "page": "solver-process",
      "target": "solver-process--s5-8",
      "group": "Start/End offsets",
      "label": "Wire offset · 上界",
      "value": "0 mm · 灰显",
      "meaning": "截图中从左数第 2 个范围值。",
      "effect": "改动会影响操作端部的相对位置。",
      "recommend": "保持禁用。"
    },
    {
      "id": "solver-process--p-process-groups-groups",
      "page": "solver-process",
      "target": "solver-process--groups",
      "group": "Process · Groups",
      "label": "Groups",
      "value": "截图仅见入口",
      "meaning": "进入 Process 内部分组配置的入口",
      "effect": "分组映射和实际可用字段未核对。附录保留原文的分组思路。",
      "recommend": "按焊缝类别组织求解预设，实际能力以软件为准。"
    },
    {
      "id": "solver-process--p-窗口按钮-apply-all",
      "page": "solver-process",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "Apply all",
      "value": "应用按钮",
      "meaning": "应用窗口相关配置",
      "effect": "在 VC 中应用设置。各机器人、既有路径和预设仍需分别检查。",
      "recommend": "应用、保存预设并复核测试路径。"
    },
    {
      "id": "solver-process--p-窗口按钮-close",
      "page": "solver-process",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "Close",
      "value": "关闭按钮",
      "meaning": "关闭 Robot settings 窗口",
      "effect": "退出当前设置窗口。",
      "recommend": "需要保留修改时先应用和保存。"
    },
    {
      "id": "solver-process--p-窗口按钮-右上角-x",
      "page": "solver-process",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "右上角 ×",
      "value": "关闭控件",
      "meaning": "窗口关闭入口",
      "effect": "具体未保存变更的提示依软件行为。",
      "recommend": "先确认配置已应用和保存。"
    },
    {
      "id": "solver-search--p-presets-use-legacy-solver",
      "page": "solver-search",
      "target": "solver-search--s6-1",
      "group": "Presets",
      "label": "Use Legacy Solver",
      "value": "关闭",
      "meaning": "选择是否切换到旧版求解器",
      "effect": "开启后采用旧版实现，同名参数的内部逻辑可能有版本差异。",
      "recommend": "使用新版时保持关闭。"
    },
    {
      "id": "solver-search--p-presets-presets",
      "page": "solver-search",
      "target": "solver-search--s6-1",
      "group": "Presets",
      "label": "Presets",
      "value": "空",
      "meaning": "选择当前求解预设",
      "effect": "切换后查看或编辑所选的一组参数。",
      "recommend": "建立 Frame_Search_Standard。"
    },
    {
      "id": "solver-search--p-presets-plus-新增预设",
      "page": "solver-search",
      "target": "solver-search--s6-1",
      "group": "Presets",
      "label": "＋ · 新增预设",
      "value": "按钮",
      "meaning": "建立一组独立求解参数",
      "effect": "在当前求解器类别内添加预设。",
      "recommend": "按用途命名。"
    },
    {
      "id": "solver-search--p-presets-x-删除预设",
      "page": "solver-search",
      "target": "solver-search--s6-1",
      "group": "Presets",
      "label": "× · 删除预设",
      "value": "按钮 · 灰显",
      "meaning": "删除所选预设",
      "effect": "删除当前选中的配置。",
      "recommend": "先确认预设及备份。"
    },
    {
      "id": "solver-search--p-presets-文件夹-打开文件",
      "page": "solver-search",
      "target": "solver-search--s6-1",
      "group": "Presets",
      "label": "文件夹 · 打开文件",
      "value": "按钮 · 灰显",
      "meaning": "预设文件按钮",
      "effect": "原文理解为打开或载入预设。图标含义按原文整理，准确方向需核对软件悬停提示。",
      "recommend": "先核对文件格式。"
    },
    {
      "id": "solver-search--p-presets-磁盘-保存预设",
      "page": "solver-search",
      "target": "solver-search--s6-1",
      "group": "Presets",
      "label": "磁盘 · 保存预设",
      "value": "按钮 · 灰显",
      "meaning": "保存当前配置",
      "effect": "有可保存的预设时用于保存修改。",
      "recommend": "核对目标预设后保存。"
    },
    {
      "id": "solver-search--p-presets-文件图标-1-箭头",
      "page": "solver-search",
      "target": "solver-search--s6-1",
      "group": "Presets",
      "label": "文件图标 1 · 箭头",
      "value": "按钮",
      "meaning": "与参数文件交换相关的图标",
      "effect": "原文推测用于导入或载入文件。图标含义按原文整理，准确方向需核对软件悬停提示。",
      "recommend": "悬停确认方向再操作。"
    },
    {
      "id": "solver-search--p-presets-文件图标-2-反向箭头",
      "page": "solver-search",
      "target": "solver-search--s6-1",
      "group": "Presets",
      "label": "文件图标 2 · 反向箭头",
      "value": "按钮",
      "meaning": "与参数文件交换相关的第二个图标",
      "effect": "原文推测用于导出或传递参数。图标含义按原文整理，准确方向需核对软件悬停提示。",
      "recommend": "悬停确认方向再操作。"
    },
    {
      "id": "solver-search--p-general-solution-time",
      "page": "solver-search",
      "target": "solver-search--s6-2",
      "group": "General",
      "label": "Solution time",
      "value": "50 s",
      "meaning": "寻找可执行测量路径的时间预算",
      "effect": "增大后能尝试更多路径，耗时可能增加。",
      "recommend": "原文初试 30～50 s。"
    },
    {
      "id": "solver-search--p-general-smooth-time",
      "page": "solver-search",
      "target": "solver-search--s6-2-smooth-time",
      "group": "General",
      "label": "Smooth time",
      "value": "50 s",
      "meaning": "对寻位路径平滑的时间预算",
      "effect": "延长可给连续性优化更多机会。",
      "recommend": "原文初试 20～30 s。"
    },
    {
      "id": "solver-search--p-general-interpolation-step",
      "page": "solver-search",
      "target": "solver-search--s6-2",
      "group": "General",
      "label": "Interpolation step",
      "value": "20 mm",
      "meaning": "寻位路径离散检查间距",
      "effect": "较小步长增加采样密度，可能增加求解时间。",
      "recommend": "原文初试 5～10 mm。"
    },
    {
      "id": "solver-search--p-general-keep-touch-count",
      "page": "solver-search",
      "target": "solver-search--s6-2-keep-touch-count",
      "group": "General",
      "label": "Keep touch count",
      "value": "关闭",
      "meaning": "保持原测量接触点数",
      "effect": "开启时应限制通过减少测量方向来取得可行路径。5.2 模式切换细节待确认。",
      "recommend": "正式程序建议开启，核对测量逻辑。"
    },
    {
      "id": "solver-search--p-external-joints-joint",
      "page": "solver-search",
      "target": "solver-search--s6-3",
      "group": "External joints",
      "label": "Joint",
      "value": "J1、J2、J3、Tilt、Roll",
      "meaning": "外部轴关节名称列",
      "effect": "标识对应的机构轴。",
      "recommend": "确认组件和轴方向。"
    },
    {
      "id": "solver-search--p-external-joints-solution",
      "page": "solver-search",
      "target": "solver-search--s6-3",
      "group": "External joints",
      "label": "Solution",
      "value": "3 个 Moving · 2 个 Original",
      "meaning": "外部轴求解模式列",
      "effect": "会影响外部轴是否在接触寻位过程中运动。",
      "recommend": "天轨试 Constant（若支持），变位机保留 Original。"
    },
    {
      "id": "solver-search--p-external-joints-j1-heavy-robot-gantry",
      "page": "solver-search",
      "target": "solver-search--s6-3",
      "group": "External joints",
      "label": "J1 (Heavy Robot Gantry)",
      "value": "Moving",
      "meaning": "天轨外部轴的 Solution 选择",
      "effect": "Original 保留原值。Constant 搜索沿路径不变的位置。Moving 允许沿路径改变位置。",
      "recommend": "常规寻位先试 Constant，需确认可用。"
    },
    {
      "id": "solver-search--p-external-joints-j2-heavy-robot-gantry",
      "page": "solver-search",
      "target": "solver-search--s6-3",
      "group": "External joints",
      "label": "J2 (Heavy Robot Gantry)",
      "value": "Moving",
      "meaning": "天轨外部轴的 Solution 选择",
      "effect": "Original 保留原值。Constant 搜索沿路径不变的位置。Moving 允许沿路径改变位置。",
      "recommend": "常规寻位先试 Constant，需确认可用。"
    },
    {
      "id": "solver-search--p-external-joints-j3-heavy-robot-gantry",
      "page": "solver-search",
      "target": "solver-search--s6-3",
      "group": "External joints",
      "label": "J3 (Heavy Robot Gantry)",
      "value": "Moving",
      "meaning": "天轨外部轴的 Solution 选择",
      "effect": "Original 保留原值。Constant 搜索沿路径不变的位置。Moving 允许沿路径改变位置。",
      "recommend": "常规寻位先试 Constant，需确认可用。"
    },
    {
      "id": "solver-search--p-external-joints-tilt-positioner-2-axis",
      "page": "solver-search",
      "target": "solver-search--s6-3",
      "group": "External joints",
      "label": "Tilt (Positioner - 2 Axis)",
      "value": "Original",
      "meaning": "工件变位机轴的 Solution 选择",
      "effect": "Original 保留原值。Constant 搜索沿路径不变的位置。Moving 允许沿路径改变位置。",
      "recommend": "保留 Original 以保留原始工艺姿态。"
    },
    {
      "id": "solver-search--p-external-joints-roll-positioner-2-axis",
      "page": "solver-search",
      "target": "solver-search--s6-3",
      "group": "External joints",
      "label": "Roll (Positioner - 2 Axis)",
      "value": "Original",
      "meaning": "工件变位机轴的 Solution 选择",
      "effect": "Original 保留原值。Constant 搜索沿路径不变的位置。Moving 允许沿路径改变位置。",
      "recommend": "保留 Original 以保留原始工艺姿态。"
    },
    {
      "id": "solver-search--p-external-joints-prefer-robot-positioner-motions",
      "page": "solver-search",
      "target": "solver-search--s6-3-prefer-robot-positioner-motions",
      "group": "External joints",
      "label": "Prefer Robot Positioner Motions",
      "value": "关闭",
      "meaning": "按名称理解为优先采用某类机器人变位相关机构运动",
      "effect": "适用机构、优先规则及求解结果待 5.2 验证。",
      "recommend": "保持关闭。"
    },
    {
      "id": "solver-search--p-position-offsets-position-offsets",
      "page": "solver-search",
      "target": "solver-search--s6-4",
      "group": "Position offsets",
      "label": "Position offsets · ?",
      "value": "帮助图标",
      "meaning": "截图中的姿态偏移帮助入口",
      "effect": "以实机弹出说明为准。",
      "recommend": "核对软件提示并参考原文说明。"
    },
    {
      "id": "solver-search--p-position-offsets-offset-ranges",
      "page": "solver-search",
      "target": "solver-search--s6-4-offset-ranges",
      "group": "Position offsets",
      "label": "Offset ranges",
      "value": "Range 1",
      "meaning": "选择要编辑的寻位偏移范围",
      "effect": "可以建立不同范围，5.2 范围尝试顺序待确认。",
      "recommend": "按普通和复杂工况分别验证。"
    },
    {
      "id": "solver-search--p-position-offsets-offset-ranges-plus",
      "page": "solver-search",
      "target": "solver-search--s6-4-offset-ranges",
      "group": "Position offsets",
      "label": "Offset ranges · ＋",
      "value": "按钮",
      "meaning": "增加一组范围",
      "effect": "新增预设中的范围组。",
      "recommend": "验证小范围后再增加。"
    },
    {
      "id": "solver-search--p-position-offsets-offset-ranges-x",
      "page": "solver-search",
      "target": "solver-search--s6-4-offset-ranges",
      "group": "Position offsets",
      "label": "Offset ranges · ×",
      "value": "按钮",
      "meaning": "移除选中的范围",
      "effect": "删除当前选定组。",
      "recommend": "先确认选中的是要删除的范围。"
    },
    {
      "id": "solver-search--p-position-offsets-wire-roll",
      "page": "solver-search",
      "target": "solver-search--s6-4-wire-roll",
      "group": "Position offsets",
      "label": "Wire roll",
      "value": "90 · 角度按原文",
      "meaning": "TCP 轴向姿态偏移",
      "effect": "影响枪颈朝向，寻位仍需使用正确的实际接触部位。",
      "recommend": "保守初试 45°。"
    },
    {
      "id": "solver-search--p-position-offsets-wire-angle",
      "page": "solver-search",
      "target": "solver-search--s6-4-wire-angle",
      "group": "Position offsets",
      "label": "Wire angle",
      "value": "60 · 角度按原文",
      "meaning": "寻位工具的倾角偏移",
      "effect": "增大可提供更多候选，也可能改变真实接触部位。",
      "recommend": "保守初试 15°～30°。"
    },
    {
      "id": "solver-search--p-position-offsets-twist-angle",
      "page": "solver-search",
      "target": "solver-search--s6-4-twist-angle",
      "group": "Position offsets",
      "label": "Twist angle",
      "value": "90 · 角度按原文",
      "meaning": "另一方向的工具旋转",
      "effect": "5.0 Search 帮助将相关旋转描述为围绕检测表面垂直轴。",
      "recommend": "保守初试 30°。"
    },
    {
      "id": "solver-search--p-constraints-polar-singularity",
      "page": "solver-search",
      "target": "solver-search--s6-5",
      "group": "Constraints",
      "label": "Polar singularity",
      "value": "100.0",
      "meaning": "极点奇异性约束",
      "effect": "同名旧版字段与腕部距第一轴有关，新版以运行结果验证。",
      "recommend": "100 mm（原文初始建议）。"
    },
    {
      "id": "solver-search--p-constraints-wrist-singularity",
      "page": "solver-search",
      "target": "solver-search--s6-5",
      "group": "Constraints",
      "label": "Wrist singularity",
      "value": "10.0",
      "meaning": "腕部奇异性约束",
      "effect": "增大通常收紧近奇异姿态。",
      "recommend": "10°（原文初始建议）。"
    },
    {
      "id": "solver-search--p-constraints-approach-tolerance",
      "page": "solver-search",
      "target": "solver-search--s6-5-approach-tolerance",
      "group": "Constraints",
      "label": "Approach tolerance",
      "value": "0.0",
      "meaning": "接近运动相关容差",
      "effect": "5.2 具体计算方式及单位待确认。",
      "recommend": "保持 0。"
    },
    {
      "id": "solver-search--p-constraints-pre-solve-with-tool",
      "page": "solver-search",
      "target": "solver-search--s6-5-pre-solve-with-tool",
      "group": "Constraints",
      "label": "Pre-solve with tool",
      "value": "关闭",
      "meaning": "可能先尝试工具姿态层求解",
      "effect": "影响局部方案的尝试次序。5.2 细节以软件验证为准。",
      "recommend": "初始关闭，遇工具干涉后按需测试。"
    },
    {
      "id": "solver-search--p-constraints-stretch-下限",
      "page": "solver-search",
      "target": "solver-search--s6-5-stretch",
      "group": "Constraints",
      "label": "Stretch · 下限",
      "value": "10%",
      "meaning": "用于限制寻位时机器人伸展的下端范围",
      "effect": "增大时更少使用收缩姿态。实际归一化待确认。",
      "recommend": "从 10% 起试。"
    },
    {
      "id": "solver-search--p-constraints-stretch-上限",
      "page": "solver-search",
      "target": "solver-search--s6-5-stretch",
      "group": "Constraints",
      "label": "Stretch · 上限",
      "value": "90%",
      "meaning": "用于限制寻位时机器人伸展的上端范围",
      "effect": "降低时更少使用极端伸展姿态。",
      "recommend": "从 90% 起试。"
    },
    {
      "id": "solver-search--p-constraints-via-clearance-via-clearance-第一个阈值",
      "page": "solver-search",
      "target": "solver-search--s6-5",
      "group": "Constraints · Via Clearance",
      "label": "Via Clearance · 第一个阈值",
      "value": "10 mm",
      "meaning": "较低过渡间隙阈值（工程理解）",
      "effect": "增大时可能更难通过狭窄区域。5.2 两阈值精确判据待确认。",
      "recommend": "保持 10 mm 初试。"
    },
    {
      "id": "solver-search--p-constraints-via-clearance-via-clearance-第二个阈值",
      "page": "solver-search",
      "target": "solver-search--s6-5",
      "group": "Constraints · Via Clearance",
      "label": "Via Clearance · 第二个阈值",
      "value": "100 mm",
      "meaning": "优选过渡间隙阈值（工程理解）",
      "effect": "增大可让过渡更保守。确切优选逻辑待确认。",
      "recommend": "保持 100 mm 初试。"
    },
    {
      "id": "solver-search--p-constraints-via-clearance-approach-departure",
      "page": "solver-search",
      "target": "solver-search--s6-5",
      "group": "Constraints · Via Clearance",
      "label": "Approach/Departure",
      "value": "30%",
      "meaning": "远端进出阶段间隙百分比",
      "effect": "增大后的工程预期是进出阶段更保守。实际换算关系待确认。",
      "recommend": "先保持 30%。"
    },
    {
      "id": "solver-search--p-constraints-via-clearance-near-away",
      "page": "solver-search",
      "target": "solver-search--s6-5",
      "group": "Constraints · Via Clearance",
      "label": "Near/Away",
      "value": "10%",
      "meaning": "近端进退阶段间隙百分比",
      "effect": "调低可允许近端动作更接近工件。实际换算关系待确认。",
      "recommend": "先保持 10%。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-joint",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Joint",
      "value": "机器人六轴及五个外部轴",
      "meaning": "期望范围对应的具体关节列",
      "effect": "让配置关联到目标关节。",
      "recommend": "先辨认关节和单位。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-enabled",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Enabled",
      "value": "所有可见行均关闭",
      "meaning": "是否启用该关节的期望范围列",
      "effect": "旧版作为优先尝试，新版约束是否同样为软约束待核对。",
      "recommend": "初始全部关闭。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-min",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Min",
      "value": "所有可见行为空",
      "meaning": "期望范围下限",
      "effect": "启用后改变约束或搜索偏好的下边界。",
      "recommend": "按实际模型和运动验证。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-max",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Max",
      "value": "所有可见行为空",
      "meaning": "期望范围上限",
      "effect": "启用后改变约束或搜索偏好的上边界。",
      "recommend": "按实际模型和运动验证。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-optimal-joints-axis1-arc-2000i",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Optimal joints · Axis1 (ARC-2000i)",
      "value": "Enabled 关闭 · Min、Max 空",
      "meaning": "该关节的期望范围设置行",
      "effect": "可以单独建立范围，5.2 是否硬限制待确认。",
      "recommend": "默认关闭，确认问题轴后再配置。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-optimal-joints-axis2-arc-2000i",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Optimal joints · Axis2 (ARC-2000i)",
      "value": "Enabled 关闭 · Min、Max 空",
      "meaning": "该关节的期望范围设置行",
      "effect": "可以单独建立范围，5.2 是否硬限制待确认。",
      "recommend": "默认关闭，确认问题轴后再配置。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-optimal-joints-axis3-arc-2000i",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Optimal joints · Axis3 (ARC-2000i)",
      "value": "Enabled 关闭 · Min、Max 空",
      "meaning": "该关节的期望范围设置行",
      "effect": "可以单独建立范围，5.2 是否硬限制待确认。",
      "recommend": "默认关闭，确认问题轴后再配置。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-optimal-joints-axis4-arc-2000i",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Optimal joints · Axis4 (ARC-2000i)",
      "value": "Enabled 关闭 · Min、Max 空",
      "meaning": "该关节的期望范围设置行",
      "effect": "可以单独建立范围，5.2 是否硬限制待确认。",
      "recommend": "默认关闭，确认问题轴后再配置。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-optimal-joints-axis5-arc-2000i",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Optimal joints · Axis5 (ARC-2000i)",
      "value": "Enabled 关闭 · Min、Max 空",
      "meaning": "该关节的期望范围设置行",
      "effect": "可以单独建立范围，5.2 是否硬限制待确认。",
      "recommend": "默认关闭，确认问题轴后再配置。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-optimal-joints-axis6-arc-2000i",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Optimal joints · Axis6 (ARC-2000i)",
      "value": "Enabled 关闭 · Min、Max 空",
      "meaning": "该关节的期望范围设置行",
      "effect": "可以单独建立范围，5.2 是否硬限制待确认。",
      "recommend": "默认关闭，确认问题轴后再配置。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-optimal-joints-j1-heavy-robot-gantry",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Optimal joints · J1 (Heavy Robot Gantry)",
      "value": "Enabled 关闭 · Min、Max 空",
      "meaning": "该关节的期望范围设置行",
      "effect": "可以单独建立范围，5.2 是否硬限制待确认。",
      "recommend": "默认关闭，确认问题轴后再配置。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-optimal-joints-j2-heavy-robot-gantry",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Optimal joints · J2 (Heavy Robot Gantry)",
      "value": "Enabled 关闭 · Min、Max 空",
      "meaning": "该关节的期望范围设置行",
      "effect": "可以单独建立范围，5.2 是否硬限制待确认。",
      "recommend": "默认关闭，确认问题轴后再配置。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-optimal-joints-j3-heavy-robot-gantry",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Optimal joints · J3 (Heavy Robot Gantry)",
      "value": "Enabled 关闭 · Min、Max 空",
      "meaning": "该关节的期望范围设置行",
      "effect": "可以单独建立范围，5.2 是否硬限制待确认。",
      "recommend": "默认关闭，确认问题轴后再配置。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-optimal-joints-tilt-positioner-2-axis",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Optimal joints · Tilt (Positioner - 2 Axis)",
      "value": "Enabled 关闭 · Min、Max 空",
      "meaning": "该关节的期望范围设置行",
      "effect": "可以单独建立范围，5.2 是否硬限制待确认。",
      "recommend": "默认关闭，确认问题轴后再配置。"
    },
    {
      "id": "solver-search--p-constraints-optimal-joints-optimal-joints-roll-positioner-2-axis",
      "page": "solver-search",
      "target": "solver-search--s6-6",
      "group": "Constraints · Optimal joints",
      "label": "Optimal joints · Roll (Positioner - 2 Axis)",
      "value": "Enabled 关闭 · Min、Max 空",
      "meaning": "该关节的期望范围设置行",
      "effect": "可以单独建立范围，5.2 是否硬限制待确认。",
      "recommend": "默认关闭，确认问题轴后再配置。"
    },
    {
      "id": "solver-search--p-窗口按钮-apply-all",
      "page": "solver-search",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "Apply all",
      "value": "应用按钮",
      "meaning": "应用窗口相关配置",
      "effect": "在 VC 中应用设置。各机器人、既有路径和预设仍需分别检查。",
      "recommend": "应用、保存预设并复核测试路径。"
    },
    {
      "id": "solver-search--p-窗口按钮-close",
      "page": "solver-search",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "Close",
      "value": "关闭按钮",
      "meaning": "关闭 Robot settings 窗口",
      "effect": "退出当前设置窗口。",
      "recommend": "需要保留修改时先应用和保存。"
    },
    {
      "id": "solver-search--p-窗口按钮-右上角-x",
      "page": "solver-search",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "右上角 ×",
      "value": "关闭控件",
      "meaning": "窗口关闭入口",
      "effect": "具体未保存变更的提示依软件行为。",
      "recommend": "先确认配置已应用和保存。"
    },
    {
      "id": "solver-via--p-presets-use-legacy-solver",
      "page": "solver-via",
      "target": "solver-via--s7-1",
      "group": "Presets",
      "label": "Use Legacy Solver",
      "value": "关闭",
      "meaning": "选择是否切换到旧版求解器",
      "effect": "开启后采用旧版实现，同名参数的内部逻辑可能有版本差异。",
      "recommend": "使用新版时保持关闭。"
    },
    {
      "id": "solver-via--p-presets-presets",
      "page": "solver-via",
      "target": "solver-via--s7-1",
      "group": "Presets",
      "label": "Presets",
      "value": "空",
      "meaning": "选择当前求解预设",
      "effect": "切换后查看或编辑所选的一组参数。",
      "recommend": "建立 Frame_Via_Standard。"
    },
    {
      "id": "solver-via--p-presets-plus-新增预设",
      "page": "solver-via",
      "target": "solver-via--s7-1",
      "group": "Presets",
      "label": "＋ · 新增预设",
      "value": "按钮",
      "meaning": "建立一组独立求解参数",
      "effect": "在当前求解器类别内添加预设。",
      "recommend": "按用途命名。"
    },
    {
      "id": "solver-via--p-presets-x-删除预设",
      "page": "solver-via",
      "target": "solver-via--s7-1",
      "group": "Presets",
      "label": "× · 删除预设",
      "value": "按钮 · 灰显",
      "meaning": "删除所选预设",
      "effect": "删除当前选中的配置。",
      "recommend": "先确认预设及备份。"
    },
    {
      "id": "solver-via--p-presets-文件夹-打开文件",
      "page": "solver-via",
      "target": "solver-via--s7-1",
      "group": "Presets",
      "label": "文件夹 · 打开文件",
      "value": "按钮 · 灰显",
      "meaning": "预设文件按钮",
      "effect": "原文理解为打开或载入预设。图标含义按原文整理，准确方向需核对软件悬停提示。",
      "recommend": "先核对文件格式。"
    },
    {
      "id": "solver-via--p-presets-磁盘-保存预设",
      "page": "solver-via",
      "target": "solver-via--s7-1",
      "group": "Presets",
      "label": "磁盘 · 保存预设",
      "value": "按钮 · 灰显",
      "meaning": "保存当前配置",
      "effect": "有可保存的预设时用于保存修改。",
      "recommend": "核对目标预设后保存。"
    },
    {
      "id": "solver-via--p-presets-文件图标-1-箭头",
      "page": "solver-via",
      "target": "solver-via--s7-1",
      "group": "Presets",
      "label": "文件图标 1 · 箭头",
      "value": "按钮",
      "meaning": "与参数文件交换相关的图标",
      "effect": "原文推测用于导入或载入文件。图标含义按原文整理，准确方向需核对软件悬停提示。",
      "recommend": "悬停确认方向再操作。"
    },
    {
      "id": "solver-via--p-presets-文件图标-2-反向箭头",
      "page": "solver-via",
      "target": "solver-via--s7-1",
      "group": "Presets",
      "label": "文件图标 2 · 反向箭头",
      "value": "按钮",
      "meaning": "与参数文件交换相关的第二个图标",
      "effect": "原文推测用于导出或传递参数。图标含义按原文整理，准确方向需核对软件悬停提示。",
      "recommend": "悬停确认方向再操作。"
    },
    {
      "id": "solver-via--p-general-solution-time",
      "page": "solver-via",
      "target": "solver-via--s7-1-solution-time",
      "group": "General",
      "label": "Solution time",
      "value": "40 s",
      "meaning": "寻找有效空走连接的时间预算",
      "effect": "复杂布局和多个外部轴可能需要更多时间。",
      "recommend": "先试 40 s。"
    },
    {
      "id": "solver-via--p-general-smooth-time",
      "page": "solver-via",
      "target": "solver-via--s7-1-smooth-time",
      "group": "General",
      "label": "Smooth time",
      "value": "40 s",
      "meaning": "优化连接路径的时间预算",
      "effect": "可用于改善连续性及精简冗余点。",
      "recommend": "试 20～40 s，推荐预设为 30 s。"
    },
    {
      "id": "solver-via--p-general-interpolation-step",
      "page": "solver-via",
      "target": "solver-via--s7-1-interpolation-step",
      "group": "General",
      "label": "Interpolation step",
      "value": "10 mm",
      "meaning": "空走路径插值采样间距",
      "effect": "较小步长对局部路径检查更细。",
      "recommend": "5～10 mm。"
    },
    {
      "id": "solver-via--p-general-always-add-path",
      "page": "solver-via",
      "target": "solver-via--s7-1-always-add-path",
      "group": "General",
      "label": "Always add path",
      "value": "关闭",
      "meaning": "是否始终生成显式过渡路径",
      "effect": "原文按名称推测可能在已有连接可用时仍添加路径。",
      "recommend": "一般关闭。"
    },
    {
      "id": "solver-via--p-general-ptp-speed",
      "page": "solver-via",
      "target": "solver-via--s7-1-ptp-speed",
      "group": "General",
      "label": "PTP speed",
      "value": "50.0",
      "meaning": "点到点的关节型运动速度",
      "effect": "单位按旧版参考为百分比，实际 TCP 速度因关节和姿态变化。",
      "recommend": "30～50%，推荐预设为 40%。"
    },
    {
      "id": "solver-via--p-general-lin-speed",
      "page": "solver-via",
      "target": "solver-via--s7-1-lin-speed",
      "group": "General",
      "label": "LIN speed",
      "value": "500.0",
      "meaning": "直线型运动速度",
      "effect": "按旧版参考通常以 mm/s 表示。",
      "recommend": "300～500 mm/s，推荐预设为 400 mm/s。"
    },
    {
      "id": "solver-via--p-general-near-speed",
      "page": "solver-via",
      "target": "solver-via--s7-1-near-speed",
      "group": "General",
      "label": "Near speed",
      "value": "100.0",
      "meaning": "近目标连接段速度",
      "effect": "按旧版参考通常以 mm/s 表示。",
      "recommend": "50～100 mm/s。"
    },
    {
      "id": "solver-via--p-general-ptp-only",
      "page": "solver-via",
      "target": "solver-via--s7-1-ptp-only",
      "group": "General",
      "label": "PTP only",
      "value": "关闭",
      "meaning": "是否仅允许使用关节型过渡动作",
      "effect": "开启时仅允许 PTP，TCP 的路径通常更难直接预测。",
      "recommend": "保持关闭。"
    },
    {
      "id": "solver-via--p-safe-states-always-use-safe-states",
      "page": "solver-via",
      "target": "solver-via--s7-2-always-use-safe-states",
      "group": "Safe states",
      "label": "Always use safe states",
      "value": "关闭",
      "meaning": "是否始终让安全状态参与规划",
      "effect": "可能提高跨区域路径稳定性，也可能造成短距离绕行。",
      "recommend": "先关闭，建立并验证状态后测试。"
    },
    {
      "id": "solver-via--p-safe-states-ultra-ext-ranges",
      "page": "solver-via",
      "target": "solver-via--s7-2-ultra-ext-ranges",
      "group": "Safe states",
      "label": "Ultra ext ranges",
      "value": "[]",
      "meaning": "外部轴高级区域",
      "effect": "旧版用于指定允许机器人第一轴有较大旋转空间的外部轴区域。",
      "recommend": "保持空数组，核对实际结构及索引。"
    },
    {
      "id": "solver-via--p-safe-states-distance-factors",
      "page": "solver-via",
      "target": "solver-via--s7-2-distance-factors",
      "group": "Safe states",
      "label": "Distance factors",
      "value": "[1.0,1.0,…多个 0.0]",
      "meaning": "安全状态距离评价的关节权重",
      "effect": "旧版说明数值较高时该轴在距离评价中的权重较高。",
      "recommend": "保持原值，先确认关节索引。"
    },
    {
      "id": "solver-via--p-safe-states-search-step-size",
      "page": "solver-via",
      "target": "solver-via--s7-2-search-step-size",
      "group": "Safe states",
      "label": "Search step size",
      "value": "50.0",
      "meaning": "搜索有效状态的关节采样步长",
      "effect": "数值增大时搜索更粗。旧版含义随轴为 mm 或度。",
      "recommend": "从 50 起试，以轴类型核对单位。"
    },
    {
      "id": "solver-via--p-safe-states-search-range",
      "page": "solver-via",
      "target": "solver-via--s7-2-search-range",
      "group": "Safe states",
      "label": "Search range",
      "value": "500.0",
      "meaning": "搜索安全状态时的最大关节变化范围",
      "effect": "增大可尝试更广的关节值。旧版单位随轴。",
      "recommend": "从 500 起试。"
    },
    {
      "id": "solver-via--p-safe-states-states-plus-add",
      "page": "solver-via",
      "target": "solver-via--s7-3",
      "group": "Safe states · States",
      "label": "＋ · Add",
      "value": "按钮",
      "meaning": "新增一个安全状态",
      "effect": "增加一组可记录的机器人及外部轴状态。",
      "recommend": "先明确要覆盖的运动区域。"
    },
    {
      "id": "solver-via--p-safe-states-states-x-delete",
      "page": "solver-via",
      "target": "solver-via--s7-3",
      "group": "Safe states · States",
      "label": "× · Delete",
      "value": "按钮 · 灰显",
      "meaning": "删除选定安全状态",
      "effect": "移除所选择的状态。",
      "recommend": "确认名称及使用情况。"
    },
    {
      "id": "solver-via--p-safe-states-states-记录图标",
      "page": "solver-via",
      "target": "solver-via--s7-3",
      "group": "Safe states · States",
      "label": "记录图标",
      "value": "按钮 · 灰显",
      "meaning": "原文推测用于记录当前状态",
      "effect": "确切动作需核对 Tooltip。",
      "recommend": "先在实机软件中核对悬停提示。"
    },
    {
      "id": "solver-via--p-safe-states-states-跳转图标",
      "page": "solver-via",
      "target": "solver-via--s7-3",
      "group": "Safe states · States",
      "label": "跳转图标",
      "value": "按钮 · 灰显",
      "meaning": "原文推测用于跳转到所选状态",
      "effect": "确切动作需核对 Tooltip。",
      "recommend": "先在实机软件中核对悬停提示。"
    },
    {
      "id": "solver-via--p-safe-states-states-states",
      "page": "solver-via",
      "target": "solver-via--s7-3-states",
      "group": "Safe states · States",
      "label": "States",
      "value": "空",
      "meaning": "选择已经建立的安全状态",
      "effect": "决定当前查看或编辑哪一组状态。",
      "recommend": "按经验证的区域状态选择。"
    },
    {
      "id": "solver-via--p-safe-states-states-name",
      "page": "solver-via",
      "target": "solver-via--s7-3-name",
      "group": "Safe states · States",
      "label": "Name",
      "value": "空",
      "meaning": "状态名称",
      "effect": "便于管理和识别。",
      "recommend": "采用描述作业区域或构型的名称。"
    },
    {
      "id": "solver-via--p-safe-states-states-level",
      "page": "solver-via",
      "target": "solver-via--s7-3-level",
      "group": "Safe states · States",
      "label": "Level",
      "value": "0",
      "meaning": "安全状态等级",
      "effect": "旧版用 0 表示普通、1 表示 Super safe。新版切换机制待确认。",
      "recommend": "先定义区域状态并验证完整路径。"
    },
    {
      "id": "solver-via--p-safe-states-states-config",
      "page": "solver-via",
      "target": "solver-via--s7-3-config",
      "group": "Safe states · States",
      "label": "Config",
      "value": "0 · 灰显",
      "meaning": "安全状态关联的机器人构型",
      "effect": "同一 TCP 可有不同手臂占用空间。",
      "recommend": "记录实际已验证的构型。"
    },
    {
      "id": "solver-via--p-safe-states-states-joints",
      "page": "solver-via",
      "target": "solver-via--s7-3-joints",
      "group": "Safe states · States",
      "label": "Joints",
      "value": "空",
      "meaning": "选择要查看或配置的关节",
      "effect": "切换到相应机器人轴或外部轴。",
      "recommend": "按轴名称、方向和单位核对。"
    },
    {
      "id": "solver-via--p-safe-states-states-joint-value",
      "page": "solver-via",
      "target": "solver-via--s7-3-joint-value",
      "group": "Safe states · States",
      "label": "Joint value",
      "value": "0 · 灰显",
      "meaning": "该状态下所选轴的关节值",
      "effect": "影响状态的机械姿态。线性轴一般采用 mm，旋转轴一般采用度。",
      "recommend": "按实测姿态及运动范围设置。"
    },
    {
      "id": "solver-via--p-safe-states-states-inherit",
      "page": "solver-via",
      "target": "solver-via--s7-3-inherit",
      "group": "Safe states · States",
      "label": "Inherit",
      "value": "关闭",
      "meaning": "从相关当前运动状态继承轴值",
      "effect": "例如固定收臂姿态而沿用当前天轨位置。",
      "recommend": "先验证继承后全部组合的碰撞情况。"
    },
    {
      "id": "solver-via--p-safe-states-states-solve",
      "page": "solver-via",
      "target": "solver-via--s7-3-solve",
      "group": "Safe states · States",
      "label": "Solve",
      "value": "关闭",
      "meaning": "允许求解进一步调整所选轴",
      "effect": "可在受控范围内尝试其他可用轴值。",
      "recommend": "仅对明确允许改变的轴启用。"
    },
    {
      "id": "solver-via--p-constraints-min-stretch",
      "page": "solver-via",
      "target": "solver-via--s7-4",
      "group": "Constraints",
      "label": "Min stretch",
      "value": "5.0",
      "meaning": "空走的最小伸展约束",
      "effect": "提高可限制过度收缩姿态。",
      "recommend": "原文建议 5%。"
    },
    {
      "id": "solver-via--p-constraints-max-stretch",
      "page": "solver-via",
      "target": "solver-via--s7-4",
      "group": "Constraints",
      "label": "Max stretch",
      "value": "99.0",
      "meaning": "空走的最大伸展约束",
      "effect": "降低可收紧接近工作空间边界的动作。",
      "recommend": "原文保守试验值 95%。"
    },
    {
      "id": "solver-via--p-constraints-polar-singularity",
      "page": "solver-via",
      "target": "solver-via--s7-4",
      "group": "Constraints",
      "label": "Polar singularity",
      "value": "50.0",
      "meaning": "极点奇异性约束",
      "effect": "可由原文和旧版定义理解，核对运动表现。",
      "recommend": "原文 50～100 mm 起试。"
    },
    {
      "id": "solver-via--p-constraints-wrist-singularity",
      "page": "solver-via",
      "target": "solver-via--s7-4",
      "group": "Constraints",
      "label": "Wrist singularity",
      "value": "1.0",
      "meaning": "空走腕部奇异约束",
      "effect": "当前阈值较宽松，检查腕部翻转及速度突变。",
      "recommend": "原文保守试验值 5°。"
    },
    {
      "id": "solver-via--p-constraints-tolerances",
      "page": "solver-via",
      "target": "solver-via--s7-4-tolerances",
      "group": "Constraints",
      "label": "Tolerances",
      "value": "[-1.0]",
      "meaning": "高级容差数组",
      "effect": "5.2 特殊值、确切单位及含义待确认。",
      "recommend": "保持默认。"
    },
    {
      "id": "solver-via--p-窗口按钮-apply-all",
      "page": "solver-via",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "Apply all",
      "value": "应用按钮",
      "meaning": "应用窗口相关配置",
      "effect": "在 VC 中应用设置。各机器人、既有路径和预设仍需分别检查。",
      "recommend": "应用、保存预设并复核测试路径。"
    },
    {
      "id": "solver-via--p-窗口按钮-close",
      "page": "solver-via",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "Close",
      "value": "关闭按钮",
      "meaning": "关闭 Robot settings 窗口",
      "effect": "退出当前设置窗口。",
      "recommend": "需要保留修改时先应用和保存。"
    },
    {
      "id": "solver-via--p-窗口按钮-右上角-x",
      "page": "solver-via",
      "target": "solver-via--actions",
      "group": "窗口按钮",
      "label": "右上角 ×",
      "value": "关闭控件",
      "meaning": "窗口关闭入口",
      "effect": "具体未保存变更的提示依软件行为。",
      "recommend": "先确认配置已应用和保存。"
    }
  ],
  "headings": [
    {
      "id": "common--第一章-common-通用设置",
      "title": "第一章 Common — 通用设置",
      "page": "common",
      "toc": true
    },
    {
      "id": "common--s1-1",
      "title": "1.1 General — 常规设置",
      "page": "common",
      "toc": true
    },
    {
      "id": "common--s1-1-hide-handle",
      "title": "Hide handle",
      "page": "common",
      "toc": false
    },
    {
      "id": "common--s1-1-auto-check-points",
      "title": "Auto check points",
      "page": "common",
      "toc": false
    },
    {
      "id": "common--s1-1-saved-programs",
      "title": "Saved programs",
      "page": "common",
      "toc": false
    },
    {
      "id": "common--s1-1-motion-speed-unit",
      "title": "Motion speed unit",
      "page": "common",
      "toc": false
    },
    {
      "id": "common--s1-2",
      "title": "1.2 Simulation speed — 仿真速度",
      "page": "common",
      "toc": true
    },
    {
      "id": "common--s1-2-process-speed-override",
      "title": "Process speed override",
      "page": "common",
      "toc": false
    },
    {
      "id": "common--s1-2-control-simulation-speed",
      "title": "Control simulation speed",
      "page": "common",
      "toc": false
    },
    {
      "id": "common--s1-3",
      "title": "1.3 Tool appearance — 工具显示外观",
      "page": "common",
      "toc": true
    },
    {
      "id": "common--s1-3-style",
      "title": "Style",
      "page": "common",
      "toc": false
    },
    {
      "id": "common--s1-3-opacity",
      "title": "Opacity",
      "page": "common",
      "toc": false
    },
    {
      "id": "path--第二章-path-路径设置",
      "title": "第二章 Path — 路径设置",
      "page": "path",
      "toc": true
    },
    {
      "id": "path--s2-1",
      "title": "2.1 首先理解各种路径点",
      "page": "path",
      "toc": true
    },
    {
      "id": "path--s2-2",
      "title": "2.2 General — 常规设置",
      "page": "path",
      "toc": true
    },
    {
      "id": "path--s2-2-wps-file",
      "title": "WPS file",
      "page": "path",
      "toc": false
    },
    {
      "id": "path--s2-2-feature-templates",
      "title": "Feature templates",
      "page": "path",
      "toc": false
    },
    {
      "id": "path--s2-2-group-templates",
      "title": "Group templates",
      "page": "path",
      "toc": false
    },
    {
      "id": "path--s2-2-path-handler",
      "title": "Path handler",
      "page": "path",
      "toc": false
    },
    {
      "id": "path--s2-3",
      "title": "2.3 Process — 加工过程设置",
      "page": "path",
      "toc": true
    },
    {
      "id": "path--s2-3-simulate-weaving-摆动焊接仿真",
      "title": "Simulate weaving — 摆动焊接仿真",
      "page": "path",
      "toc": false
    },
    {
      "id": "path--s2-3-3d-trace-on",
      "title": "3D trace on",
      "page": "path",
      "toc": false
    },
    {
      "id": "path--s2-3-3d-trace-color",
      "title": "3D trace color",
      "page": "path",
      "toc": false
    },
    {
      "id": "path--s2-3-process-on-template-process-off-te",
      "title": "Process on template / Process off template",
      "page": "path",
      "toc": false
    },
    {
      "id": "path--s2-3-multipass-file",
      "title": "Multipass file",
      "page": "path",
      "toc": false
    },
    {
      "id": "path--s2-3-sparks-火花效果",
      "title": "Sparks — 火花效果",
      "page": "path",
      "toc": false
    },
    {
      "id": "path--s2-4",
      "title": "2.4 Search — 寻位扩展设置",
      "page": "path",
      "toc": true
    },
    {
      "id": "path--s2-5",
      "title": "2.5 Speeds — 速度设置",
      "page": "path",
      "toc": true
    },
    {
      "id": "path--s2-5-当前速度与初始调试建议对比",
      "title": "当前速度与初始调试建议对比",
      "page": "path",
      "toc": false
    },
    {
      "id": "path--s2-6",
      "title": "2.6 Motion types — 运动类型",
      "page": "path",
      "toc": true
    },
    {
      "id": "path--s2-7",
      "title": "2.7 Accuracy values — 路径点精度",
      "page": "path",
      "toc": true
    },
    {
      "id": "auto-search--第三章-auto-search-自动寻位设置",
      "title": "第三章 Auto search — 自动寻位设置",
      "page": "auto-search",
      "toc": true
    },
    {
      "id": "auto-search--s3-1",
      "title": "3.1 General — 常规设置",
      "page": "auto-search",
      "toc": true
    },
    {
      "id": "auto-search--s3-1-auto-search-enabled",
      "title": "Auto search enabled",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "auto-search--s3-1-device-寻位设备",
      "title": "Device — 寻位设备",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "auto-search--s3-1-touch-type-接触类型",
      "title": "Touch type — 接触类型",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "auto-search--s3-2",
      "title": "3.2 Drive distance 1 / 2 / 3",
      "page": "auto-search",
      "toc": true
    },
    {
      "id": "auto-search--s3-3",
      "title": "3.3 Tangent distance 1 / 2 / 3",
      "page": "auto-search",
      "toc": true
    },
    {
      "id": "auto-search--s3-4",
      "title": "3.4 Start offset 1 / 2",
      "page": "auto-search",
      "toc": true
    },
    {
      "id": "auto-search--s3-4-start-from-3rd-surface",
      "title": "Start from 3rd surface",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "auto-search--s3-5",
      "title": "3.5 Min / Max memory slot",
      "page": "auto-search",
      "toc": true
    },
    {
      "id": "auto-search--s3-6",
      "title": "3.6 寻位位置选择",
      "page": "auto-search",
      "toc": true
    },
    {
      "id": "auto-search--s3-7",
      "title": "3.7 Advanced — 高级设置",
      "page": "auto-search",
      "toc": true
    },
    {
      "id": "auto-search--s3-7-save-candidates",
      "title": "Save candidates",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "auto-search--s3-7-assign-search-variables-to",
      "title": "Assign search variables to",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "auto-search--s3-7-search-variable-fixed-string",
      "title": "Search variable fixed string",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "auto-search--s3-8",
      "title": "3.8 Cast pattern — 射线搜索参数",
      "page": "auto-search",
      "toc": true
    },
    {
      "id": "auto-search--s3-8-cast-pattern-safety",
      "title": "Cast pattern safety",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "auto-search--s3-8-search-distance-filter",
      "title": "Search distance filter",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "auto-search--s3-8-search-surface-angle-filter",
      "title": "Search surface angle filter",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "auto-search--s3-8-search-sequencing",
      "title": "Search sequencing",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "auto-search--s3-9",
      "title": "3.9 Via points — 寻位进出路径点",
      "page": "auto-search",
      "toc": true
    },
    {
      "id": "auto-search--s3-10",
      "title": "3.10 Scenario Defaults — 寻位场景默认参数",
      "page": "auto-search",
      "toc": true
    },
    {
      "id": "auto-search--s3-10-corner-oriented",
      "title": "Corner oriented",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "auto-search--s3-10-下方五组图标参数",
      "title": "下方五组图标参数",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "auto-search--s3-10-advanced-parameter-value",
      "title": "Advanced / Parameter / Value",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "auto-search--s3-10-reset-to-defaults",
      "title": "Reset to defaults",
      "page": "auto-search",
      "toc": false
    },
    {
      "id": "setup--第四章-setup-工站及机器人基础设置",
      "title": "第四章 Setup — 工站及机器人基础设置",
      "page": "setup",
      "toc": true
    },
    {
      "id": "setup--s4-1",
      "title": "4.1 Cell setup — 工站配置",
      "page": "setup",
      "toc": true
    },
    {
      "id": "setup--s4-1-gantry-track",
      "title": "Gantry/Track",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-1-positioner",
      "title": "Positioner",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-1-end-of-arm-tool",
      "title": "End of arm tool",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-1-run-setup",
      "title": "Run setup",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-2",
      "title": "4.2 Multi-robot — 多机器人设置",
      "page": "setup",
      "toc": true
    },
    {
      "id": "setup--s4-2-sync-enabled",
      "title": "Sync enabled",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-2-sequence-name-filter",
      "title": "Sequence name filter",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-2-handling-guide",
      "title": "Handling Guide",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-3",
      "title": "4.3 Kinematics — 运动学",
      "page": "setup",
      "toc": true
    },
    {
      "id": "setup--s4-3-wrist-singularity",
      "title": "Wrist singularity",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-4",
      "title": "4.4 Default config, base, tool",
      "page": "setup",
      "toc": true
    },
    {
      "id": "setup--s4-4-config",
      "title": "Config",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-4-base",
      "title": "Base",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-4-process-tool-search-tool-search",
      "title": "Process tool / Search tool / Search external tool",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-4-turn-j1-j4-j6",
      "title": "Turn J1 / J4 / J6",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-5",
      "title": "4.5 Tool settings — 工具配置",
      "page": "setup",
      "toc": true
    },
    {
      "id": "setup--s4-5-dimensions-工具几何尺寸",
      "title": "Dimensions — 工具几何尺寸",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-5-tandem-twin",
      "title": "Tandem / twin",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-5-advanced-approach-axis-orientati",
      "title": "Advanced — Approach axis / Orientation axis",
      "page": "setup",
      "toc": false
    },
    {
      "id": "setup--s4-6",
      "title": "4.6 Robot collision detectors — 碰撞检测器",
      "page": "setup",
      "toc": true
    },
    {
      "id": "setup--s4-6-大型双机器人焊接工站碰撞关系建议",
      "title": "大型双机器人焊接工站碰撞关系建议",
      "page": "setup",
      "toc": false
    },
    {
      "id": "solver-process--第五章-solver-process-presets",
      "title": "第五章 Solver → Process → Presets",
      "page": "solver-process",
      "toc": true
    },
    {
      "id": "solver-process--焊接加工路径自动求解器",
      "title": "焊接加工路径自动求解器",
      "page": "solver-process",
      "toc": true
    },
    {
      "id": "solver-process--s5-1",
      "title": "5.1 Preset — 求解预设管理",
      "page": "solver-process",
      "toc": true
    },
    {
      "id": "solver-process--s5-1-use-legacy-solver",
      "title": "Use Legacy Solver",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-2",
      "title": "5.2 General — 常规求解参数",
      "page": "solver-process",
      "toc": true
    },
    {
      "id": "solver-process--s5-2-solution-time-求解时间",
      "title": "Solution time — 求解时间",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-2-optimize-time-优化时间",
      "title": "Optimize Time — 优化时间",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-2-interpolation-step-插值步长",
      "title": "Interpolation step — 插值步长",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-2-tool",
      "title": "Tool",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-2-config",
      "title": "Config",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-3",
      "title": "5.3 Constraints — 运动约束",
      "page": "solver-process",
      "toc": true
    },
    {
      "id": "solver-process--s5-3-polar-singularity-极点奇异性",
      "title": "Polar singularity — 极点奇异性",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-3-wrist-singularity-腕部奇异点",
      "title": "Wrist singularity — 腕部奇异点",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-4",
      "title": "5.4 Via Clearance — 过渡路径间隙",
      "page": "solver-process",
      "toc": true
    },
    {
      "id": "solver-process--s5-5",
      "title": "5.5 Stretch — 机器人伸展程度",
      "page": "solver-process",
      "toc": true
    },
    {
      "id": "solver-process--s5-6",
      "title": "5.6 External joints — 外部轴求解",
      "page": "solver-process",
      "toc": true
    },
    {
      "id": "solver-process--s5-6-original",
      "title": "Original",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-6-constant",
      "title": "Constant",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-6-moving",
      "title": "Moving",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-7",
      "title": "5.7 Position offsets — 焊枪姿态与位置偏移",
      "page": "solver-process",
      "toc": true
    },
    {
      "id": "solver-process--s5-7-四个数值与颜色的含义",
      "title": "四个数值与颜色的含义",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-7-rake-angle-推拉角",
      "title": "Rake angle — 推拉角",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-7-wire-angle-焊丝工作角偏移",
      "title": "Wire angle — 焊丝工作角偏移",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-7-wire-roll-焊枪绕轴旋转",
      "title": "Wire roll — 焊枪绕轴旋转",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-7-wire-offset-焊丝轴向偏移",
      "title": "Wire offset — 焊丝轴向偏移",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-8",
      "title": "5.8 Start/End offsets — 起点与终点偏移",
      "page": "solver-process",
      "toc": true
    },
    {
      "id": "solver-process--s5-8-flare-angle",
      "title": "Flare angle",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-8-start-end-offset",
      "title": "Start/End offset",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-process--s5-8-wire-offset-start-end",
      "title": "Wire offset（Start/End）",
      "page": "solver-process",
      "toc": false
    },
    {
      "id": "solver-search--第六章-solver-search",
      "title": "第六章 Solver → Search",
      "page": "solver-search",
      "toc": true
    },
    {
      "id": "solver-search--寻位路径自动求解器",
      "title": "寻位路径自动求解器",
      "page": "solver-search",
      "toc": true
    },
    {
      "id": "solver-search--s6-1",
      "title": "6.1 Presets — 寻位求解预设",
      "page": "solver-search",
      "toc": true
    },
    {
      "id": "solver-search--s6-2",
      "title": "6.2 General — 常规设置",
      "page": "solver-search",
      "toc": true
    },
    {
      "id": "solver-search--s6-2-smooth-time",
      "title": "Smooth time",
      "page": "solver-search",
      "toc": false
    },
    {
      "id": "solver-search--s6-2-keep-touch-count",
      "title": "Keep touch count",
      "page": "solver-search",
      "toc": false
    },
    {
      "id": "solver-search--s6-3",
      "title": "6.3 External joints — 外部轴",
      "page": "solver-search",
      "toc": true
    },
    {
      "id": "solver-search--s6-3-prefer-robot-positioner-motions",
      "title": "Prefer Robot Positioner Motions",
      "page": "solver-search",
      "toc": false
    },
    {
      "id": "solver-search--s6-4",
      "title": "6.4 Position offsets — 寻位姿态偏移",
      "page": "solver-search",
      "toc": true
    },
    {
      "id": "solver-search--s6-4-offset-ranges",
      "title": "Offset ranges",
      "page": "solver-search",
      "toc": false
    },
    {
      "id": "solver-search--s6-4-wire-roll",
      "title": "Wire roll",
      "page": "solver-search",
      "toc": false
    },
    {
      "id": "solver-search--s6-4-wire-angle",
      "title": "Wire angle",
      "page": "solver-search",
      "toc": false
    },
    {
      "id": "solver-search--s6-4-twist-angle",
      "title": "Twist angle",
      "page": "solver-search",
      "toc": false
    },
    {
      "id": "solver-search--s6-5",
      "title": "6.5 Constraints — 约束设置",
      "page": "solver-search",
      "toc": true
    },
    {
      "id": "solver-search--s6-5-approach-tolerance",
      "title": "Approach tolerance",
      "page": "solver-search",
      "toc": false
    },
    {
      "id": "solver-search--s6-5-pre-solve-with-tool",
      "title": "Pre-solve with tool",
      "page": "solver-search",
      "toc": false
    },
    {
      "id": "solver-search--s6-5-stretch",
      "title": "Stretch",
      "page": "solver-search",
      "toc": false
    },
    {
      "id": "solver-search--s6-6",
      "title": "6.6 Optimal joints — 最优关节范围",
      "page": "solver-search",
      "toc": true
    },
    {
      "id": "solver-via--第七章-solver-via",
      "title": "第七章 Solver → Via",
      "page": "solver-via",
      "toc": true
    },
    {
      "id": "solver-via--空走路径自动求解器",
      "title": "空走路径自动求解器",
      "page": "solver-via",
      "toc": true
    },
    {
      "id": "solver-via--s7-1",
      "title": "7.1 General — 常规设置",
      "page": "solver-via",
      "toc": true
    },
    {
      "id": "solver-via--s7-1-solution-time",
      "title": "Solution time",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-1-smooth-time",
      "title": "Smooth time",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-1-interpolation-step",
      "title": "Interpolation step",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-1-always-add-path",
      "title": "Always add path",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-1-ptp-speed",
      "title": "PTP speed",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-1-lin-speed",
      "title": "LIN speed",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-1-near-speed",
      "title": "Near speed",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-1-ptp-only",
      "title": "PTP only",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-2",
      "title": "7.2 Safe states — 安全状态",
      "page": "solver-via",
      "toc": true
    },
    {
      "id": "solver-via--s7-2-always-use-safe-states",
      "title": "Always use safe states",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-2-ultra-ext-ranges",
      "title": "Ultra ext ranges",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-2-distance-factors",
      "title": "Distance factors",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-2-search-step-size",
      "title": "Search step size",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-2-search-range",
      "title": "Search range",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-3",
      "title": "7.3 Safe states — 安全状态创建及管理",
      "page": "solver-via",
      "toc": true
    },
    {
      "id": "solver-via--s7-3-操作按钮",
      "title": "操作按钮",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-3-states",
      "title": "States",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-3-name",
      "title": "Name",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-3-level",
      "title": "Level",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-3-config",
      "title": "Config",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-3-joints",
      "title": "Joints",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-3-joint-value",
      "title": "Joint value",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-3-inherit",
      "title": "Inherit",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-3-solve",
      "title": "Solve",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-3-inherit-与-solve-的区别",
      "title": "Inherit 与 Solve 的区别",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "solver-via--s7-4",
      "title": "7.4 Constraints — 空走约束",
      "page": "solver-via",
      "toc": true
    },
    {
      "id": "solver-via--s7-4-tolerances",
      "title": "Tolerances",
      "page": "solver-via",
      "toc": false
    },
    {
      "id": "common--overview",
      "title": "00. Robot Settings 整体功能架构",
      "page": "common",
      "toc": true
    },
    {
      "id": "solver-process--groups",
      "title": "附录 · Solver → Process → Groups",
      "page": "solver-process",
      "toc": true
    },
    {
      "id": "solver-process--求解分组管理",
      "title": "求解分组管理",
      "page": "solver-process",
      "toc": true
    },
    {
      "id": "solver-process--recommend",
      "title": "第九章 针对车架焊接的完整推荐配置",
      "page": "solver-process",
      "toc": true
    },
    {
      "id": "solver-process--s9-1",
      "title": "9.1 Process Solver 四套预设",
      "page": "solver-process",
      "toc": true
    },
    {
      "id": "solver-search--recommend-search",
      "title": "9.2 Search Solver 推荐预设",
      "page": "solver-search",
      "toc": true
    },
    {
      "id": "solver-via--recommend-via",
      "title": "9.3 Via Solver 推荐预设",
      "page": "solver-via",
      "toc": true
    },
    {
      "id": "solver-via--troubleshoot",
      "title": "第十章 Solver 求解失败时应该修改什么参数？",
      "page": "solver-via",
      "toc": true
    },
    {
      "id": "solver-via--焊接工艺参数的调整优先级",
      "title": "焊接工艺参数的调整优先级",
      "page": "solver-via",
      "toc": true
    },
    {
      "id": "solver-via--workflow",
      "title": "第十一章 新版 Solver 的完整操作流程",
      "page": "solver-via",
      "toc": true
    },
    {
      "id": "solver-via--checklist",
      "title": "工站调试检查表",
      "page": "solver-via",
      "toc": true
    },
    {
      "id": "solver-via--actions",
      "title": "Apply all 与 Close",
      "page": "solver-via",
      "toc": true
    },
    {
      "id": "solver-via--references",
      "title": "第十二章 官方帮助文档及学习资料",
      "page": "solver-via",
      "toc": true
    },
    {
      "id": "solver-via--最后的配置建议",
      "title": "最后的配置建议",
      "page": "solver-via",
      "toc": true
    }
  ],
  "presets": [
    {
      "name": "01_Frame_Quick",
      "label": "快速",
      "description": "简单短焊缝的离线试调组合。",
      "overrides": {
        "Solution time": "10 s",
        "Optimize Time": "5 s",
        "Interpolation step": "10 mm"
      },
      "rows": [
        [
          "Use Legacy Solver",
          "Off"
        ],
        [
          "Solution time",
          "10 s"
        ],
        [
          "Optimize Time",
          "5 s"
        ],
        [
          "Interpolation step",
          "10 mm"
        ],
        [
          "Tool",
          "Default"
        ],
        [
          "Config",
          "Default"
        ],
        [
          "Polar singularity",
          "100 mm"
        ],
        [
          "Wrist singularity",
          "10°"
        ],
        [
          "Via Clearance",
          "10 / 100 mm"
        ],
        [
          "Approach/Departure",
          "30%"
        ],
        [
          "Near/Away",
          "10%"
        ],
        [
          "Stretch",
          "5 / 20 / 80 / 95%"
        ],
        [
          "天轨主行走轴",
          "Constant"
        ],
        [
          "天轨其他轴",
          "Constant"
        ],
        [
          "Positioner Tilt",
          "Original"
        ],
        [
          "Positioner Roll",
          "Original"
        ],
        [
          "Rake angle",
          "-10 / -2 / 2 / 10"
        ],
        [
          "Wire angle",
          "-10 / -3 / 3 / 10"
        ],
        [
          "Wire roll",
          "-180 / -45 / 45 / 180"
        ],
        [
          "Wire offset",
          "Off"
        ],
        [
          "Flare angle",
          "0 / 20"
        ],
        [
          "Start/End offset",
          "Off"
        ],
        [
          "Start/End Wire offset",
          "Off"
        ]
      ]
    },
    {
      "name": "02_Frame_Standard",
      "label": "标准",
      "description": "一般车架角焊缝，建议作为常规主配置。",
      "overrides": {},
      "rows": [
        [
          "Use Legacy Solver",
          "Off"
        ],
        [
          "Solution time",
          "20 s"
        ],
        [
          "Optimize Time",
          "10 s"
        ],
        [
          "Interpolation step",
          "5 mm"
        ],
        [
          "Tool",
          "Default"
        ],
        [
          "Config",
          "Default"
        ],
        [
          "Polar singularity",
          "100 mm"
        ],
        [
          "Wrist singularity",
          "10°"
        ],
        [
          "Via Clearance",
          "10 / 100 mm"
        ],
        [
          "Approach/Departure",
          "30%"
        ],
        [
          "Near/Away",
          "10%"
        ],
        [
          "Stretch",
          "5 / 20 / 80 / 95%"
        ],
        [
          "天轨主行走轴",
          "Constant"
        ],
        [
          "天轨其他轴",
          "Constant"
        ],
        [
          "Positioner Tilt",
          "Original"
        ],
        [
          "Positioner Roll",
          "Original"
        ],
        [
          "Rake angle",
          "-10 / -2 / 2 / 10"
        ],
        [
          "Wire angle",
          "-10 / -3 / 3 / 10"
        ],
        [
          "Wire roll",
          "-180 / -45 / 45 / 180"
        ],
        [
          "Wire offset",
          "Off"
        ],
        [
          "Flare angle",
          "0 / 20"
        ],
        [
          "Start/End offset",
          "Off"
        ],
        [
          "Start/End Wire offset",
          "Off"
        ]
      ]
    },
    {
      "name": "03_Frame_Long",
      "label": "长焊缝",
      "description": "长连续焊缝的离线试调组合，天轨主行走轴采用 Moving。",
      "overrides": {
        "Solution time": "45 s",
        "Optimize Time": "25 s",
        "天轨主行走轴": "Moving"
      },
      "rows": [
        [
          "Use Legacy Solver",
          "Off"
        ],
        [
          "Solution time",
          "45 s"
        ],
        [
          "Optimize Time",
          "25 s"
        ],
        [
          "Interpolation step",
          "5 mm"
        ],
        [
          "Tool",
          "Default"
        ],
        [
          "Config",
          "Default"
        ],
        [
          "Polar singularity",
          "100 mm"
        ],
        [
          "Wrist singularity",
          "10°"
        ],
        [
          "Via Clearance",
          "10 / 100 mm"
        ],
        [
          "Approach/Departure",
          "30%"
        ],
        [
          "Near/Away",
          "10%"
        ],
        [
          "Stretch",
          "5 / 20 / 80 / 95%"
        ],
        [
          "天轨主行走轴",
          "Moving"
        ],
        [
          "天轨其他轴",
          "Constant"
        ],
        [
          "Positioner Tilt",
          "Original"
        ],
        [
          "Positioner Roll",
          "Original"
        ],
        [
          "Rake angle",
          "-10 / -2 / 2 / 10"
        ],
        [
          "Wire angle",
          "-10 / -3 / 3 / 10"
        ],
        [
          "Wire roll",
          "-180 / -45 / 45 / 180"
        ],
        [
          "Wire offset",
          "Off"
        ],
        [
          "Flare angle",
          "0 / 20"
        ],
        [
          "Start/End offset",
          "Off"
        ],
        [
          "Start/End Wire offset",
          "Off"
        ]
      ]
    },
    {
      "name": "04_Frame_Complex",
      "label": "疑难",
      "description": "疑难路径的离线试调组合，增加搜索时间并细化采样。",
      "overrides": {
        "Solution time": "90 s",
        "Optimize Time": "45 s",
        "Interpolation step": "2 mm"
      },
      "rows": [
        [
          "Use Legacy Solver",
          "Off"
        ],
        [
          "Solution time",
          "90 s"
        ],
        [
          "Optimize Time",
          "45 s"
        ],
        [
          "Interpolation step",
          "2 mm"
        ],
        [
          "Tool",
          "Default"
        ],
        [
          "Config",
          "Default"
        ],
        [
          "Polar singularity",
          "100 mm"
        ],
        [
          "Wrist singularity",
          "10°"
        ],
        [
          "Via Clearance",
          "10 / 100 mm"
        ],
        [
          "Approach/Departure",
          "30%"
        ],
        [
          "Near/Away",
          "10%"
        ],
        [
          "Stretch",
          "5 / 20 / 80 / 95%"
        ],
        [
          "天轨主行走轴",
          "Constant"
        ],
        [
          "天轨其他轴",
          "Constant"
        ],
        [
          "Positioner Tilt",
          "Original"
        ],
        [
          "Positioner Roll",
          "Original"
        ],
        [
          "Rake angle",
          "-10 / -2 / 2 / 10"
        ],
        [
          "Wire angle",
          "-10 / -3 / 3 / 10"
        ],
        [
          "Wire roll",
          "-180 / -45 / 45 / 180"
        ],
        [
          "Wire offset",
          "Off"
        ],
        [
          "Flare angle",
          "0 / 20"
        ],
        [
          "Start/End offset",
          "Off"
        ],
        [
          "Start/End Wire offset",
          "Off"
        ]
      ]
    }
  ]
};
