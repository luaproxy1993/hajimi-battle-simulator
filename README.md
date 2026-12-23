# 基米斗模拟器 · 战神哈基米之路

🐱 化身战神哈基米，打翻所有 cat meme！

## ▶️ 在线试玩

**https://luaproxy1993.github.io/hajimi-battle-simulator/**

电脑和手机浏览器都能直接打开玩。

## 游戏简介

- **8 只中外热门猫梗斗士**：圆头耄耋、老吴哈基米、餐桌白猫、礼貌猫、啵啵猫、啊？猫、旋转猫 OIIA、哭哭赞猫，全部为精细抠图的透明立绘。
- **两种模式**：🏆 战神车轮战（连续击败其余 7 只猫，对手会越来越强，最后迎战最终 BOSS）和 ⚔️ 自由单挑。
- **四个可无限叠加的技能**，共用极速冷却（0.48 秒），越叠越爽：
  | 按键 | 技能 | 效果 |
  | --- | --- | --- |
  | `1` / `Q` | 👊 基米轰拳 | 造成伤害，哈气越多越痛 |
  | `2` / `W` | 😾 基米哈气 | 增伤 +32% |
  | `3` / `E` | 🍬 嚼口香糖 | 回复生命，嚼出泡泡 |
  | `4` / `R` | 👑 王之斜视 | 斜视 +1，每层提升减伤 |
- 每个技能都有专属动画和特效，所有猫梗角色通用；配有战斗音效和激昂配乐。

## 🎵 配乐致谢

战斗 BGM：**JRPG Epic Rock Battle Theme #1** — HydroGene，来自 [OpenGameArt.org](https://opengameart.org/)，以 **CC0**（公有领域）授权发布。感谢作者！

## 本地运行

需要 Node.js 18 或以上。

```bash
npm install
npm run dev
```

构建静态站点（输出到 `docs/`，用于 GitHub Pages）：

```bash
npm run build
```

## 目录结构

- `src/HajimiBattle.tsx`：游戏主体（含内嵌的 8 张透明 WebP 立绘）
- `src/grok-canvas-shim.tsx`：独立网页运行所需的轻量兼容层
- `public/hajimi_battle_bgm.mp3`：战斗 BGM
- `docs/`：已构建好的静态网页（GitHub Pages 从这里发布）

---

猫梗图片来自网络公开的 meme 素材，仅用于同好交流的非商业小游戏。
