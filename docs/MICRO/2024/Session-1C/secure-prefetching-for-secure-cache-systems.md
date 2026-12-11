---
title: "Secure Prefetching for Secure Cache Systems"
description: "MICRO 2024 · Session 1C · 面向安全缓存系统的安全预取"
tags:
  - "MICRO2024"
  - "Secure Cache"
  - "Hardware Prefetcher"
  - "Side-Channel"
---

# Secure Prefetching for Secure Cache Systems

**中文标题：** 面向安全缓存系统的安全预取

**所属 Session：** [Session 1C](index.md) · [MICRO 2024](../index.md)

**作者：** Sumon Nath, Agustín Navarro-Torres, Alberto Ros, Biswabandan Panda

**来源：** MICRO 2024，pp. 92–104；[DOI](https://doi.org/10.1109/MICRO61859.2024.00017)

## 英文摘要

Transient execution attacks like Spectre and its variants can cause information leakage through a cache hierarchy. There are two classes of techniques that mitigate speculative execution attacks: delay-based and invisible speculation. Invisible speculation-based techniques like GhostMinion are the high-performing yet secure techniques that mitigate all kinds of speculative execution attacks. Similar to a cache system, hardware prefetchers can also cause speculative information leakage. To mitigate it, GhostMinion advocates on-commit prefetching on top of strictness ordering in the cache system. Our experiments show that the GhostMinion cache system interacts negatively with the hardware prefetchers leading to redundant traffic between different levels of cache. This traffic causes contention and increases the miss latency leading to performance loss. Next, we observe that on-commit prefetching enforced by GhostMinion leads to performance loss as it affects the prefetcher timeliness. We perform the first thorough analysis of the interaction between state-of-the-art prefetching techniques and the secure cache system. Based on this, we propose two microarchitectural solutions that ensure high performance while designing secure prefetchers on top of secure cache system. The first solution detects and filters redundant traffic when updating the cache hierarchy non-speculatively. The second solution ensures the timeliness of the prefetcher to compensate for the delayed triggering of prefetch requests at commit, resulting in a secure yet high-performing prefetcher. Overall, our enhancements are secure and provide synergistic interactions between hardware prefetchers and a secure cache system. Our experiments show that our filter consistently improves the performance of secure cache systems like GhostMinion in the presence of state-of-the-art prefetchers (by 1.9% for single-core and 19.0% for multi-core for the top-performing prefetcher). We see a synergistic behavior of the filter with our proposed secure prefetcher, which leads to a further increase in performance by 6.3% and 23.0% (over the top-performing prefetcher), for single-core and multi-core systems, respectively. Our enhancements are extremely lightweight incurring a storage overhead of 0.59 KB per core.

## 中文摘要

Spectre 及其变体等瞬时执行攻击会通过缓存层次结构造成信息泄漏。缓解推测执行攻击的技术分为两类：基于延迟的方法与不可见推测（invisible speculation）。诸如 GhostMinion 的不可见推测类技术既能保持高性能，又能缓解各类推测执行攻击。与缓存系统类似，硬件预取器同样会引发推测性信息泄漏；为此 GhostMinion 主张在缓存系统严格顺序（strictness ordering）之上采用提交时预取（on-commit prefetching）。我们的实验表明，GhostMinion 缓存系统与硬件预取器会产生负面交互，导致不同缓存层之间出现冗余流量；这些流量加剧争用并抬高缺失时延，进而造成性能损失。我们还观察到，GhostMinion 强制执行的提交时预取会影响预取器的及时性，从而带来性能损失。本文首次对最先进预取技术与安全缓存系统之间的交互进行了详尽分析。基于该分析，我们提出两种微架构方案，在安全缓存系统之上设计安全预取器时兼顾高性能：第一种方案在非推测地更新缓存层次时检测并过滤冗余流量；第二种方案保证预取器的及时性，以补偿预取请求在提交时才被触发的延迟，从而得到既安全又高性能的预取器。总体而言，我们的增强方案是安全的，并使硬件预取器与安全缓存系统之间产生协同效应。实验表明，在配备最先进预取器的情况下，我们的过滤器能够稳定提升 GhostMinion 等安全缓存系统的性能（对表现最佳的预取器，单核提升 1.9%、多核提升 19.0%）。过滤器与我们所提安全预取器还能产生协同效果，使单核与多核系统性能在表现最佳的预取器之上分别进一步提升 6.3% 与 23.0%。我们的增强极其轻量，每核仅带来 0.59 KB 的存储开销。

## 英文关键词

secure cache system; hardware prefetcher; transient execution attack; speculative information leakage; redundant traffic filtering

## 中文关键词

安全缓存系统；硬件预取器；瞬时执行攻击；推测性信息泄漏；冗余流量过滤

[返回 Session 1C](index.md) · [MICRO 2024 主页](../index.md)
