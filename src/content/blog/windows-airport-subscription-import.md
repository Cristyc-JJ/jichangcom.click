---
title: "Windows 机场订阅导入教程：从系统代理、TUN 模式到浏览器排错"
description: "专为 Windows 10/11 用户编写的机场订阅导入完整流程，涵盖客户端选择、杀毒软件误报处理、TUN 服务安装与端口冲突排查。"
category: "客户端教程"
primaryKeyword: "Windows机场订阅导入"
publishDate: "2026-12-15"
updatedDate: "2026-12-15"
verifiedDate: "2026-12-15"
directAnswer: "Windows 用户推荐安装 Clash Verge Rev 或 Mihomo Party，从机场面板复制订阅链接导入并启用“系统代理”。若发现 Git、Docker 或终端不走代理，请安装服务模式并开启 TUN 虚拟网卡，同时关闭浏览器多余的代理插件。"
scope: "适用于 Windows 10 / Windows 11 桌面与笔记本用户。"
limitation: "部分第三方杀毒软件可能拦截开源代理内核，下载后建议核对官方发布页哈希值。"
sources:
  - "jichangcom.click 使用教程中心（/guides/#windows）"
isPillar: false
faqs:
  - q: "Windows 开启代理后为什么电脑完全断网了？"
    a: "常见原因是同时开了两个代理软件抢占了端口，或者关闭客户端前没有先关闭“系统代理”。遇到断网可去 Windows 设置 → 网络和 Internet → 代理，手动关闭使用代理服务器。"
---

在 Windows 电脑上配置机场订阅其实只需几分钟，但很多新手常常卡在“浏览器扩展冲突”“杀毒软件拦截”或“终端命令不走代理”这三个细节上。

## 一、标准导入流程（以 Clash Verge Rev 为例）
1. 登录机场控制面板（如 [边缘节点](/brands/edgenova/) 等品牌），点击“复制订阅链接”。
2. 打开 Clash Verge Rev，进入 **订阅（Profiles）**，粘贴链接并点击 **导入**。
3. 选中导入后的配置，进入 **代理（Proxies）** 确认处于 **Rule（规则）** 模式。
4. 进入 **设置（Settings）**，打开 **系统代理（System Proxy）**。

## 二、Windows 上常见的三个坑与解决办法
- **坑 1：浏览器装了 SwitchyOmega 等插件**：如果浏览器扩展接管了代理并指向了一个错误的旧端口，系统代理开关就会失效。建议日常只用系统代理，把浏览器代理插件设为“使用系统代理”或直接禁用。
- **坑 2：系统时间不准导致全部节点超时**：右键任务栏右下角时间 → 调整日期和时间 → 点击“立即同步”，确保时间误差在数秒内。
- **坑 3：命令行工具（Git/npm/pip）不走代理**：打开客户端里的 **TUN 模式**（首次需点击小盾牌安装服务模式），即可在底层网卡接管所有终端流量。
