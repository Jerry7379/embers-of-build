# Phaser + Vue + Runtime 基建边界

> 日期：2026-05-20  
> 目标：防止 Phaser 项目接入 Vue 后出现两套状态、两套流程、两套真相源。

## 结论

本项目允许使用 Vue，但 Vue 只做 UI 壳和复杂面板。游戏战斗仍由 Phaser 负责，核心规则由纯 TypeScript runtime 负责。

```txt
Runtime 管规则
Phaser 管战斗
Vue 管展示和点击
```

## 唯一真相源

`GameRuntime` 是当前原型的唯一游戏状态真相源。

它负责：

- 当前阶段：playing / paused / selecting-upgrade / game-over；
- 玩家生命、等级、经验；
- 击败数量、场上敌人数量、运行时间；
- 升级选项生成与应用；
- 对外输出 `GameSnapshot`。

Pinia 只保存 `GameSnapshot` 的 UI 镜像，不直接承载游戏规则。

## 通信规则

```txt
Vue 发 command
Runtime 产 snapshot/event
Phaser 消费 command 并驱动实时战斗
Vue 订阅 snapshot 并展示 UI
```

禁止：

- Vue 直接修改 Phaser GameObject；
- Phaser 直接 import Vue 组件；
- Pinia 存每个怪物、子弹、坐标等逐帧数据；
- Phaser Scene 和 Vue Store 各自维护一份背包、等级、属性。

## 第一阶段范围

当前只做：

- Phaser 画布初始化；
- WASD 玩家移动；
- 怪物刷波；
- 自动攻击；
- 经验和升级；
- Vue HUD；
- Vue 升级三选一；
- Vue Debug 面板。

暂不做：

- Android 打包；
- Windows 打包；
- Electron / Tauri；
- Capacitor / Cordova；
- 复杂背包拖拽；
- 完整天赋树 UI；
- 服务端账号系统。
