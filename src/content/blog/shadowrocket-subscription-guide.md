---
title: "Shadowrocket 机场订阅教程：iOS 小火箭下载、导入与连通性设置"
description: "详解 iOS 平台 Shadowrocket（小火箭）的正版获取方式、订阅导入步骤、延迟测试与按需连接省电技巧。"
category: "客户端教程"
primaryKeyword: "Shadowrocket教程"
publishDate: "2026-12-15"
updatedDate: "2026-12-15"
verifiedDate: "2026-12-15"
directAnswer: "在 iOS 上使用 Shadowrocket，需先使用非中国大陆区 Apple ID 在 App Store 购买下载正版，随后在机场控制台点击“一键导入 Shadowrocket”或复制订阅链接粘贴添加，最后在“全局路由”保持“配置”模式并打开顶部连接开关。"
scope: "适用于 iPhone 与 iPad（iOS / iPadOS）用户。"
limitation: "切勿在网上搜索并登录来历不明的共享 Apple ID 下载，谨防设备被远程锁死（Activation Lock）。"
sources:
  - "jichangcom.click 使用教程中心（/guides/#shadowrocket）"
isPillar: false
faqs:
  - q: "Shadowrocket 里的“全局路由”应该选“配置”还是“代理”？"
    a: "日常使用务必选择“配置（Config）”，这样国内流量会直连不耗费机场流量；只有在临时排查分流规则问题时才需要切到“代理”。"
---

**Shadowrocket（俗称小火箭）** 是 iOS 生态中最经典、最轻量的代理客户端之一，对电池续航极其友好，且兼容绝大多数机场的订阅格式。

## 一、下载前的账号安全提醒
Shadowrocket 在中国大陆区 App Store 未上架，且为付费应用。请务必**自己注册一个美区/港区等非大陆区 Apple ID** 并通过正规礼品卡购买，**绝对不要在设置 → iCloud 中登录任何陌生人的共享账号**。

## 二、导入机场订阅的两种方法

1. **Safari 一键导入（最省事）**：用 iPhone 自带 Safari 浏览器登录机场控制面板，点击“导入到 Shadowrocket”，系统会弹出提示询问是否打开 Shadowrocket，确认后即可自动拉取全部节点。
2. **手动粘贴订阅链接**：在机场面板点击“复制订阅链接”，打开 Shadowrocket → 点击右上角 `+` 号 → 类型选择 `Subscribe` → 将链接粘贴到 `URL` 栏 → 点击右上角“保存”。

## 三、推荐的基础设置（省电 + 防偷跑流量）

- **全局路由设为「配置」**：在首页点击“全局路由”，确保选中 **配置（Config）**，切勿长期选“代理”（相当于全局代理，会浪费流量且拖慢国内 App）。
- **开启「打开时自动更新订阅」**：进入底部「设置 → 订阅」，开启“打开时更新”，这样每次打开小火箭都会静默同步机场最新节点。
- **使用连通性测试**：点击首页「连通性测试」，延迟数字越小通常代表握手越快，但若遇到看视频卡顿，建议手动切换到其他 `1x` 倍率节点对比体验。
