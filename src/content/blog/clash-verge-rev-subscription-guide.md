---
title: "Clash Verge Rev 机场订阅教程：下载、导入配置与开启 TUN 模式"
description: "手把手教你使用开源桌面客户端 Clash Verge Rev 导入机场订阅、设置自动更新、开启系统代理或 TUN 虚拟网卡模式。"
category: "客户端教程"
primaryKeyword: "Clash Verge Rev教程"
publishDate: "2026-12-15"
updatedDate: "2026-12-15"
verifiedDate: "2026-12-15"
directAnswer: "Clash Verge Rev 是目前 Windows 与 macOS 上最主流的开源图形客户端（内置 Mihomo 内核）。只需在机场控制面板复制订阅链接，粘贴到「订阅 / Profiles」输入框点击导入，选中配置后打开「系统代理」或「TUN 模式」即可上网。"
scope: "适用于 Windows 10/11 与 macOS 用户。"
limitation: "请务必从 Clash Verge Rev 官方 GitHub Releases 下载安装包，切勿在第三方未知下载站获取。"
sources:
  - "jichangcom.click 使用教程中心（/guides/#clash-verge-rev）"
isPillar: false
faqs:
  - q: "Clash Verge Rev 和以前的 Clash for Windows 有什么区别？"
    a: "Clash for Windows 已停止维护；Clash Verge Rev 仍在活跃更新，内置性能更强、协议支持更全的 Mihomo 内核，支持 VLESS Reality、Hysteria2 等新协议。"
---

随着老牌客户端 Clash for Windows 成为历史，**Clash Verge Rev** 凭借简洁的界面、基于 Rust/Tauri 的低内存占用以及活跃的开源社区维护，已经成为 2026 年桌面端最受推荐的选择。

## 一、导入机场订阅的四个标准步骤

1. **获取订阅链接**：登录你所使用的机场控制面板（例如 [边缘节点](/brands/edgenova/) 等收录品牌控制台），找到“一键导入”或“复制订阅链接”（优先选择 Clash 格式）。
2. **粘贴并下载配置**：打开 Clash Verge Rev，点击左侧菜单栏的 **订阅（Profiles）**，将链接粘贴到顶部输入框中，点击右侧 **导入（Import）**。
3. **激活配置文件**：导入成功后，在下方列表中**点击选中**刚刚生成的配置卡片，使其处于激活高亮状态。
4. **开启代理开关**：切换到左侧 **设置（Settings）** 页面，打开 **系统代理（System Proxy）** 开关。此时浏览器与支持系统代理的应用即可正常通过节点分流访问。

## 二、什么时候需要开启 TUN 模式？
系统代理只能接管遵循系统 Proxy 设置的软件（如主流浏览器），但命令行终端（Git、curl、pip、npm）以及部分桌面游戏或 UWP 应用往往不走系统代理。
此时你可以在设置中开启 **TUN 模式**（Windows 首次开启需授权服务模式安装并赋予管理员权限），它会在系统底层创建一块虚拟网卡，接管全局流量并按规则分流。

## 三、推荐的日常维护设置
- **规则模式保持在 Rule**：进入「代理（Proxies）」页面，确认顶部模式为 **规则（Rule）**，不要误点成全局（Global），否则访问国内网站也会消耗机场流量。
- **开启订阅定时更新**：右键配置卡片 → 编辑信息 → 将更新间隔设为 `1440` 分钟（每 24 小时自动同步一次最新节点）。
