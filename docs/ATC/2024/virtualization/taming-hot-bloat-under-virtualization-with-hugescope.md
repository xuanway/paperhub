---
title: "Taming Hot Bloat Under Virtualization with HUGESCOPE"
description: "ATC 2024 · Virtualization · 用 HUGESCOPE 驯服虚拟化下的热点膨胀"
tags:
  - "ATC2024"
  - "huge page"
  - "hot bloat"
  - "virtualization"
---

# Taming Hot Bloat Under Virtualization with HUGESCOPE

**中文标题：** 用 HUGESCOPE 驯服虚拟化下的热点膨胀

**所属 Session：** [Virtualization](index.md) · [ATC 2024](../index.md)

**作者：** Chuandong Li, Sai Sha, Yangqing Zeng, Xiran Yang, Yingwei Luo, Xiaolin Wang, Zhenlin Wang, Michigan Tech, Diyu Zhou

**来源：** ATC 2024，pp. 999–1012；[官方页面](https://www.usenix.org/conference/atc24/presentation/li-chuandong)

## 英文摘要

Huge pages are effective in reducing the address translation overhead under virtualization. However, huge pages suffer from the hot bloat problem, where accesses to a huge page are skewed towards a few base pages (i.e., 4KB page), making the hypervisor (mistakenly) classify the whole huge page as hot. Hot bloat renders several critical techniques used in virtualization ineffective, including tiered memory and page sharing. Prior work addressing hot bloat either requires hardware modification or targets a specific scenario and is not applicable to a hypervisor. This paper presents HugeScope, a lightweight, effective and generic system that addresses the hot bloat problem under virtualization based on commodity hardware. HugeScope includes an efficient and precise page tracking mechanism, leveraging the other level of indirect memory translation in the hypervisor. HugeScope provides a generic framework to support page splitting and coalescing policies, considering the memory pressure, as well as the recency, frequency, and skewness of page access. Moreover, HugeScope is general and modular, thereby can be easily applied to various scenarios concerning hot bloat, including tiered memory management (HS-TMM) and page sharing (HS-Share). Evaluation shows that HugeScope incurs less than 4% overhead, and by addressing hot bloat, HS-TMM improves performance by up to 61% over vTMM while HSShare saves 41% more memory than Ingens while offering comparable performance.

## 中文摘要

大页能有效降低虚拟化下的地址翻译开销。然而大页存在热点膨胀（hot bloat）问题，即对一个巨大页面的访问偏向少数基页（即 4KB 页面），使 hypervisor（错误地）将整个巨大页面归类为热。热点膨胀使虚拟化中若干关键技术失效，包括分层内存和页面共享。先前解决热点膨胀的工作要么需要硬件修改，要么针对特定场景而无法适用于 hypervisor。本文提出 HugeScope，一个基于商用硬件、轻量、有效且通用的系统，用于解决虚拟化下的热点膨胀问题。HugeScope 包含一种高效且精确的页面跟踪机制，利用 hypervisor 中的另一级间接内存翻译。HugeScope 提供了一个通用框架来支持页面分裂与合并策略，兼顾内存压力以及页面访问的新近度、频率和倾斜度。此外，HugeScope 通用且模块化，因此可轻松应用于涉及热点膨胀的各种场景，包括分层内存管理（HS-TMM）和页面共享（HS-Share）。评估表明 HugeScope 带来的开销低于 4%，并且通过解决热点膨胀，HS-TMM 相比 vTMM 最高提升性能 61%，而 HS-Share 相比 Ingens 多节省 41% 的内存，同时提供相当的性能。

## 英文关键词

huge page ; hot bloat ; virtualization ; tiered memory ; page sharing

## 中文关键词

大页；热点膨胀；虚拟化；分层内存；页面共享

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
