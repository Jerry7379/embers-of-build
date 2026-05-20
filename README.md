# 割草 ARPG Phaser 原型

当前执行口径：先用 Phaser 开发 Web/H5 可玩原型，暂不考虑 Android / Windows 发布。

## 技术栈

- Vite
- Vue 3
- TypeScript
- Phaser
- Pinia
- mitt
- Vitest

## 架构边界

```txt
core/runtime = 唯一游戏真相源，负责数值、阶段、升级、快照
Phaser = 战斗画布、输入、刷怪、移动、攻击表现
Vue = HUD、升级三选一、暂停、调试面板等 UI
```

硬规则：

```txt
Vue 不直接改 Phaser 对象
Phaser 不直接操作 Vue 组件
Pinia 只保存 runtime snapshot 的 UI 镜像，不当真相源
Vue -> Phaser/runtime 只能发 command
runtime -> Vue 只能发 snapshot/event
```

## 常用命令

```bash
npm install
npm run dev
npm run typecheck
npm run test
npm run build
```

默认开发服务：`http://localhost:5173`

## 当前 V0.1 骨架

- WASD 控制玩家移动
- Phaser 自动刷怪
- 自动攻击范围内最近敌人
- Runtime 统计击败、经验、等级
- 升级时暂停战斗并由 Vue 展示三选一
- 选择升级后回到战斗
- Vue HUD / Debug 面板只展示 runtime snapshot
