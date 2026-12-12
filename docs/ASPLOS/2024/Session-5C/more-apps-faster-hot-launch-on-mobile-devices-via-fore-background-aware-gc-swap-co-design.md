---
title: "More Apps, Faster Hot-Launch on Mobile Devices via Fore/Background-aware GC-Swap Co-design"
description: "ASPLOS 2024 · Session 5C · 基于前台/后台感知 GC-Swap 协同设计的移动设备更多应用与更快热启动"
tags:
  - "ASPLOS2024"
  - "Garbage Collection"
  - "Operating Systems"
  - "Memory Management"
---

# More Apps, Faster Hot-Launch on Mobile Devices via Fore/Background-aware GC-Swap Co-design

**中文标题：** 基于前台/后台感知 GC-Swap 协同设计的移动设备更多应用与更快热启动

**所属 Session：** [Session 5C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Jiacheng Huang, Yunmo Zhang, Junqiao Qiu, Yu Liang, Rachata Ausavarungnirun, Qingan Li, Chun Jason Xue

**来源：** ASPLOS 2024 第 3 卷，pp. 654–670；[DOI](https://doi.org/10.1145/3620666.3651377)

## 英文摘要

Faster app launching is crucial for the user experience on mobile devices. Apps launched from a background cached state, called hot-launching, have much better performance than apps launched from scratch. To increase the number of hot-launches, leading mobile vendors now cache more apps in the background by enabling swap. Recent work also proposed reducing the Java heap to increase the number of cached apps. However, this paper found that existing methods deteriorate app hot-launch performance while increasing the number of cached apps. To simultaneously improve the number of cached apps and hot-launch performance, this paper proposes Fleet, a foreground/background-aware GC-swap co-design framework. To enhance app-caching capacity, Fleet limits the tracing range of GC to background objects only, avoiding touching long-lifetime foreground objects. To improve hot-launch performance, Fleet identifies objects that will be accessed during the next hot-launch and uses runtime information to guide the swap scheme in the OS. In addition, Fleet aggregates small objects with similar access patterns into the same pages to improve swap efficiency. We implemented Fleet in AOSP and evaluated its performance with different types of apps. Experimental results show that Fleet achieves a 1.59× faster hot-launch time and caches 1.21× more apps than Android.

## 中文摘要

更快的应用启动对移动设备的用户体验至关重要。从后台缓存状态启动的应用（称为热启动）比从零启动的应用性能好得多。为增加热启动的数量，领先的移动厂商现在通过启用 swap 在后台缓存更多应用。近期工作还提出缩小 Java 堆以增加缓存应用的数量。然而，本文发现，现有方法在增加缓存应用数量的同时会恶化应用的热启动性能。为同时提升缓存应用数量与热启动性能，本文提出 Fleet，一个前台/后台感知的 GC-Swap 协同设计框架。为提升应用缓存容量，Fleet 将 GC 的追踪范围限制为仅后台对象，避免触及生命周期长的前台对象。为改善热启动性能，Fleet 识别出下一次热启动期间将被访问的对象，并利用运行时信息指导操作系统中的 swap 方案。此外，Fleet 将访问模式相似的小对象聚合到同一页面，以提高 swap 效率。我们在 AOSP 中实现了 Fleet，并用不同类型的应用评估其性能。实验结果表明，与 Android 相比，Fleet 的热启动时间快 1.59×，缓存的应用数量多 1.21×。

## 英文关键词

Garbage Collection ; Operating Systems ; Memory Management ; Mobile Systems

## 中文关键词

垃圾回收；操作系统；内存管理；移动系统

[返回 Session 5C](index.md) · [ASPLOS 2024 主页](../index.md)