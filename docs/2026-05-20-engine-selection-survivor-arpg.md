# 割草 ARPG 项目选型与玩法方向沉淀

> 生成日期：2026-05-20  
> 讨论主题：Phaser-first 决策、暂不考虑 Android / Windows 发布、暗黑/POE 式装备词条与天赋树、Phaser 上限、技能特效可行性。

## 0. 2026-05-20 最新决策

当前执行决策已经收敛为：

```txt
先用 Phaser 开发 Web/H5 可玩原型
第一阶段只验证核心玩法、数值、Build 深度和战斗爽感
暂不考虑 Android 发布
暂不考虑 Windows 发布
暂不进入 Cocos / Unity 项目搭建
```

这意味着后续开发不要再被“首发 Windows / Android”牵着走。第一阶段的成功标准不是能不能打包上架，而是：

1. 30 秒内割草战斗是否爽；
2. 5 分钟内是否能形成 Build；
3. 装备词条、技能 tag、天赋节点是否能稳定驱动玩法变化；
4. 一局结束后是否有继续刷装备、刷构筑的动力。

Cocos / Unity 只作为后续评估项保留：只有当 Phaser 原型证明玩法成立，并且重新明确需要 Android / Windows 正式发布时，才重新进入选型讨论。

## 1. 当前项目目标

希望做一款不断升级的割草小游戏，但不是简单复制《Vampire Survivors》。目标方向更接近：

```txt
割草爽感
+ 局内升级成长
+ 暗黑破坏神 3 / 流放之路式装备词条
+ 天赋树
+ 技能 Build 联动
+ 先跑通 Web/H5 可玩原型
+ Android / Windows 发布后置
```

初始关键词：

- 割草；
- 不断升级；
- 天赋系统；
- 装备系统；
- 暗黑 3 / POE 词条；
- 天赋树；
- 第一阶段不考虑 Windows / Android 发布；
- 希望成品质量“做得好一点”。

## 2. 总体选型结论

现在的结论已经不是“三选一继续摇摆”，而是明确进入 Phaser-first 路线。

当前判断：

| 目标 | 更推荐 |
|---|---|
| 当前第一阶段：Web/H5 可玩原型 | Phaser |
| 快速做 Web/H5 原型 | Phaser |
| 2D 割草 + 深数值系统 + 低成本验证 | Phaser |
| 安卓优先、TS 技术栈、轻量跨端 | Cocos Creator |
| Windows + Android 正式成品、后续上 Steam、强特效和工具链 | Unity |
| 最接近暗黑 3 的固定斜俯视 3D ARPG | Unity |

一句话：

```txt
当前执行：Phaser
当前不做：Android / Windows 发布链路
后续再评估：Cocos / Unity 是否值得切入正式跨端成品
```

## 3. Phaser 的定位、上限与局限

### 3.1 Phaser 能做什么

Phaser 可以做出高完成度的 2D survivor-like / ARPG-lite，包括：

- 俯视角割草战斗；
- 多角色；
- 多技能；
- 上百种装备；
- 随机词条；
- 套装 / 传奇效果；
- 被动天赋树；
- 局内升级三选一；
- 局外养成；
- 存档；
- 轻量排行榜；
- 未来可选的桌面 / 移动包壳（非第一阶段目标）。

它的合理上限是：

```txt
高完成度 2D 割草 ARPG-lite
```

也就是：

```txt
吸血鬼幸存者的爽感
+ 简化暗黑装备
+ 简化 POE 天赋树
```

### 3.2 Phaser 的主要局限

Phaser 的局限不在装备词条、天赋树、数值系统。这些都能用 TypeScript 实现。

真正局限在：

1. **Windows / Android 不是 Phaser 的第一阶段问题**
   - Windows 通常要用 Electron / Tauri 包壳；
   - Android 通常要用 Capacitor / Cordova / WebView；
   - 本质是 Web 游戏套桌面/移动壳；
   - 当前已经决定暂不考虑 Android / Windows 发布，所以这些发布链路全部后置，不要污染原型阶段。

2. **性能上限低于 Unity / Cocos 原生路线**
   - JS 主线程容易被大量怪物、弹幕、掉落物、伤害数字和粒子压爆；
   - 如果未来再做 Android WebView，低端机才会成为重点风险；
   - GC 抖动可能影响手感；
   - 必须重视对象池和特效预算。

3. **缺少成熟编辑器和内容生产管线**
   - 没有 Unity/Cocos 那种成熟场景编辑器、Prefab、动画时间线、资源引用管理、策划配置工具；
   - 内容量一大，工具链要自己补。

4. **复杂游戏 UI 要单独设计边界**
   - 背包、装备、词条 tooltip、天赋树可以用 HTML/React 叠在 Phaser 上；
   - 第一阶段先处理缩放、全屏、键鼠输入；触摸、输入焦点、Android WebView 差异后置。

5. **3D 光影和强空间表现不是 Phaser 主场**
   - 可以做 2D、像素风、伪 3D、简单 Shader；
   - 不适合强行追暗黑 3 那种 3D 模型、动态光照、复杂技能体积感。

### 3.3 如果坚持 Phaser，推荐边界

第一阶段适合 Phaser 的目标边界：

```txt
2D 俯视角
单机为主
轻量局外养成
装备词条深
天赋树中等规模
特效克制
怪物数量可控
Web/H5 本地开发与浏览器运行
不做 Electron/Tauri 桌面包
不做 Capacitor/WebView 移动包
```

不建议一开始追：

```txt
超大地图
超多同屏单位
强联网
复杂 3D 光影
重度动作判定
大量骨骼动画
原生手游级性能
POE 级别全量天赋树
```

## 4. Cocos 的定位

Cocos Creator 更适合：

- 安卓优先；
- Windows 也要；
- 希望比 Phaser 更接近原生游戏；
- 希望使用 TypeScript；
- 需要编辑器、Prefab、场景、动画、资源管理；
- 未来可能扩到 H5 / 小游戏平台。

推荐技术方案：

```txt
Cocos Creator 3.8 LTS + TypeScript
```

Cocos 的优势是跨端发布和编辑器生产力更正统；缺点是生态、商业 PC/Steam 经验和重度工具链不如 Unity。

## 5. Unity 的定位

Unity 曾经值得认真参考，尤其是在“做得好一点 + 首发 Windows / Android”这个前提成立时。

但当前已经决定第一阶段不考虑 Android / Windows 发布，所以 Unity 暂时不进入执行栈，只保留为未来正式成品化阶段的候选。

Unity 优势：

- Windows 成品感强；
- Android 商业游戏链路成熟；
- C# 适合复杂装备、词条、天赋、数值系统；
- ScriptableObject 适合配置装备模板、词条池、技能和天赋节点；
- 工具链、Profiler、资源管理、特效、编辑器扩展更成熟；
- 更适合 Steam / Android 双端正式成品。

Unity 代价：

- 学习成本高；
- 项目更重；
- 构建、包体、资源管理复杂；
- 商业授权和定价策略要在商业化前重新确认。

如果目标是正式做成 Windows + Android 成品，推荐路线：

```txt
Unity 6 LTS + C# + URP 2D/3D 固定斜俯视相机
```

## 6. 暗黑 3 视角判断

暗黑 3 不能自由旋转视角，但这不代表它是 2D。

准确说：

```txt
暗黑 3 = 3D 游戏 + 固定俯视斜角镜头
```

玩家口语里也可以叫：

```txt
2.5D 视角的 3D ARPG
```

技术上它是 3D：

- 角色是 3D 模型；
- 怪物是 3D 模型；
- 场景是 3D 场景；
- 技能特效、光照、阴影属于 3D 渲染体系；
- 镜头只是被锁定在斜俯视角。

因此：

- 如果只要暗黑式构筑和割草爽感，Phaser 可以；
- 如果想要暗黑 3 那种空间感、模型、光影、技能体积感，优先 Unity。

## 7. Phaser 是否能做链式雷电攻击

结论：能。

Phaser 很适合做 2D 屏幕空间的链式雷电效果，例如：

- 怪物之间跳跃的链式闪电；
- 锯齿状雷电线；
- 蓝白色外发光；
- 端点爆闪；
- 命中火花粒子；
- 每次跳跃 0.05s 左右延迟；
- 雷电线快速抖动几帧后消失；
- 连锁次数、距离、伤害衰减可配置。

需要拆成两层：

```txt
链式攻击逻辑：找目标、跳转、伤害衰减
雷电视觉特效：画闪电、发光、抖动、粒子
```

第一版可以用 Phaser `Graphics` 画锯齿线；第二版加粒子；更高级再考虑 Shader / RenderTexture。

性能预算建议：

```txt
屏幕上 1-5 条链式闪电
每条链 3-8 个目标
每段持续 0.1-0.2 秒
```

如果几十条链式闪电同时存在，每条十几段，还加粒子、发光、屏幕震动，就必须做对象池、特效等级和低端机降级。

## 8. “超越吸血鬼幸存者”的可行性

要先定义“超越”。

现实判断：

| 目标 | 可行性 |
|---|---|
| 做出能玩的割草游戏 | 高 |
| 做出比《Vampire Survivors》更深的装备/天赋系统 | 中高 |
| 做出比《Vampire Survivors》更爽的核心循环 | 中 |
| 做成 Steam 小爆款 | 中低，但可以冲 |
| 商业规模、奖项、历史影响力超过《Vampire Survivors》 | 很低 |

更合理的目标不是喊“全面超越吸血鬼幸存者”，而是：

```txt
做一款比 Vampire Survivors 更有 ARPG Build 深度的 2D 割草游戏。
```

核心机会在：

```txt
吸血鬼幸存者的爽感
+ 暗黑/POE 的装备词条
+ 可读、可控、可构筑的天赋树
+ 更强技能联动
```

核心风险是：

```txt
别把复杂度当深度。
```

装备、词条、天赋树必须服务“每隔很短时间玩家都觉得自己变强”的节奏；如果玩家看词条看半天还不知道哪个强，就是失败。

第一阶段应验证三件事：

1. 30 秒内爽不爽；
2. 5 分钟内有没有 Build 成型感；
3. 一局结束后玩家想不想再刷一把装备。

## 9. 推荐项目架构原则

无论最终选 Phaser、Cocos 还是 Unity，核心玩法系统都不要绑死具体引擎。

如果用 Phaser，推荐：

```txt
src/
  core/
    stats/
    modifier/
    item/
    affix/
    skill/
    passive-tree/
    drop/
    save/
  game/
    phaser-scenes/
    render/
    input/
    effects/
  data/
    items/
    affixes/
    skills/
    passive_nodes/
  ui/
    inventory/
    equipment/
    passive-tree/
```

原则：

```txt
核心数值、装备、词条、天赋树 = 纯逻辑
Phaser/Cocos/Unity = 表现层和输入层
```

这样如果 Phaser 顶不住，迁移到 Cocos/Unity 时，至少核心系统不用全重写。

## 10. 建议的 MVP 路线

### V0.1：割草核心

- 玩家移动；
- 自动攻击；
- 怪物刷波；
- 经验球；
- 升级三选一；
- 10 分钟生存局。

### V0.2：装备词条

- 武器 / 护甲 / 饰品；
- 白 / 蓝 / 黄 / 橙品质；
- 随机 prefix / suffix；
- 基础掉落权重；
- 装备影响角色属性和技能标签。

### V0.3：天赋树

- 50 个节点以内；
- 3 条主路线：攻击流、技能流、生存流；
- 每条路线 1-2 个大节点；
- 大节点改变机制，小节点提供数值。

### V0.4：Build 成型

- 技能标签：projectile、area、fire、cold、lightning、summon；
- 装备词条按 tag 生效；
- 天赋改变技能机制；
- 示例：
  - 火球变穿透火球；
  - 冰环变持续冰域；
  - 闪电链增加弹跳；
  - 投射物 +1 但伤害降低。

## 11. Phaser 官方 skills 发现

讨论中确认：Phaser 官方仓库里存在一套 `skills/`，它们不是游戏内技能系统，而是给 AI/Codex 这类工具使用的 Phaser 4 开发指导 skill。

已确认的官方 skill 类型包括：

- `actions-and-utilities`
- `animations`
- `audio-and-sound`
- `cameras`
- `curves-and-paths`
- `data-manager`
- `events-system`
- `filters-and-postfx`
- `game-object-components`
- `game-setup-and-config`
- `geometry-and-math`
- `graphics-and-shapes`
- `groups-and-containers`
- `input-keyboard-mouse-touch`
- `loading-assets`
- `particles`
- `physics-arcade`
- `physics-matter`
- `render-textures`
- `scale-and-responsive`
- `scenes`
- `sprites-and-images`
- `text-and-bitmaptext`
- `tilemaps`
- `time-and-timers`
- `tweens`
- `v3-to-v4-migration`
- `v4-new-features`

对本项目最有价值的 Phaser skills：

```txt
particles                  // 雷电、爆炸、火花、命中特效
graphics-and-shapes         // 闪电线、范围圈、技能轨迹
physics-arcade              // 玩家/怪物/碰撞/拾取
groups-and-containers       // 怪物池、子弹池、对象池
time-and-timers             // 刷怪、技能 CD、DOT tick
cameras                     // 震屏、闪白、跟随玩家
filters-and-postfx          // glow、bloom、blur、后处理
render-textures             // 残影、轨迹、离屏渲染
scale-and-responsive        // 浏览器窗口、不同屏幕比例和全屏适配
input-keyboard-mouse-touch  // 第一阶段以键鼠为主，触摸/手柄后置
```

但这些官方 skills 主要覆盖 Phaser API，不覆盖完整割草 ARPG 架构。因此如果项目决定用 Phaser，建议补一份项目自己的开发规范，例如：

```txt
phaser-survivor-arpg
```

内容覆盖：

- 技能系统；
- 装备词条系统；
- 天赋树；
- 对象池；
- 怪物刷波；
- 未来 Android / Windows 包壳评估；
- 性能预算；
- 未来迁移到 Cocos/Unity 的隔离边界。

## 12. 当前推荐决策

当前推荐不再是“继续纠结 Phaser / Cocos / Unity”，而是直接执行：

```txt
Phaser-first
先做 Web/H5 可玩原型
暂不考虑 Android
暂不考虑 Windows
暂不做跨端发布工程
```

### 12.1 第一阶段只做什么

第一阶段只围绕玩法闭环：

```txt
玩家移动
自动攻击
怪物刷波
经验球
升级三选一
装备掉落
装备词条
技能 tag
天赋节点
Build 联动
一局结束后的结算与继续游玩动机
```

工程上优先保证：

```txt
核心数值系统尽量纯逻辑
Phaser 只负责场景、输入、碰撞、表现和特效
UI 和配置先保持简单可迭代
```

### 12.2 第一阶段明确不做什么

第一阶段不要碰这些：

```txt
Android 打包
Windows 打包
Electron / Tauri
Capacitor / Cordova
Steam 发布链路
应用商店发布链路
Unity 项目搭建
Cocos 项目搭建
```

这些不是当前问题。现在拿 Android / Windows 发布来压 Phaser 选型，属于把后期约束提前塞进原型期，会拖慢验证速度。

### 12.3 何时重新评估 Cocos / Unity

只有当以下条件同时成立，才重新评估 Cocos / Unity：

1. Phaser 原型已经证明核心玩法成立；
2. 装备词条、天赋树、技能 Build 确实有留存潜力；
3. 项目重新明确要做 Android / Windows 正式发布；
4. Phaser 在性能、编辑器、内容管线或包壳体验上出现实际瓶颈。

在这之前，结论就是：

```txt
别再摇摆，先用 Phaser 把游戏做出来。
```

## 13. 参考资料

- [Phaser 官方仓库](https://github.com/phaserjs/phaser)
- [Phaser 官方 skills 目录](https://github.com/phaserjs/phaser/tree/master/skills)
- [Phaser API 文档](https://docs.phaser.io/api-documentation/namespace/phaser)
- [Cocos Creator 3.8 发布平台文档](https://docs.cocos.com/creator/3.8/manual/en/editor/publish/)
- [Cocos Creator Android 发布文档](https://docs.cocos.com/creator/3.8/manual/en/editor/publish/android/)
- [Cocos Creator Windows 发布文档](https://docs.cocos.com/creator/3.8/manual/en/editor/publish/windows/)
- [Unity 支持平台说明](https://support.unity.com/hc/en-us/articles/206336795-What-platforms-are-supported-by-Unity-)
- [Unity 6 LTS 支持路线](https://unity.com/releases/unity-6/support)
- [Vampire Survivors Steam 页面](https://store.steampowered.com/app/1794680/Vampire_Survivors/)
- [BAFTA 2023 Games Awards 获奖公告](https://www.bafta.org/media-centre/press-releases/bafta-announces-the-winners-of-the-2023-bafta-games-awards/)
