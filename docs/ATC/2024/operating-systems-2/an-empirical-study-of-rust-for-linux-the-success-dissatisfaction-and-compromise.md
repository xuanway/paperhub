---
title: "An Empirical Study of Rust-for-Linux: The Success, Dissatisfaction, and Compromise"
description: "ATC 2024 · Operating Systems 2 · Rust-for-Linux 的实证研究：成功、不满与妥协"
tags:
  - "ATC2024"
  - "Rust-for-Linux"
  - "empirical study"
  - "memory safety"
---

# An Empirical Study of Rust-for-Linux: The Success, Dissatisfaction, and Compromise

**中文标题：** Rust-for-Linux 的实证研究：成功、不满与妥协

**所属 Session：** [Operating Systems 2](index.md) · [ATC 2024](../index.md)

**作者：** Hongyu Li, Liwei Guo, Yexuan Yang, Shangguang Wang, Mengwei Xu

**来源：** ATC 2024，pp. 425–444；[官方页面](https://www.usenix.org/conference/atc24/presentation/li-hongyu)

## 英文摘要

Developed for over 30 years, Linux has already become the computing foundation for today's digital world; from gigantic, complex mainframes (e.g., supercomputers) to cheap, wimpy embedded devices (e.g., IoTs), countless applications are built on top of it. Yet, such an infrastructure has been plagued by numerous memory and concurrency bugs since the day it was born, due to many rogue memory operations are permitted by C language. A recent project Rust-for-Linux (RFL) has the potential to address Linux's safety concerns once and for all – by embracing Rust's static ownership and type checkers into the kernel code, the kernel may finally be free from memory and concurrency bugs without hurting its performance. While it has been gradually matured and even merged into Linux mainline, however, RFL is rarely studied and still remains unclear whether it has indeed reconciled the safety and performance dilemma for the kernel. To this end, we conduct the first empirical study on RFL to understand its status quo and benefits, especially on how Rust fuses with Linux and whether the fusion assures driver safety without overhead. We collect and analyze 6 key RFL drivers, which involve hundreds of issues and PRs, thousands of Github commits and mail exchanges of the Linux mailing list, as well as over 12K discussions on Zulip. We have found while Rust mitigates kernel vulnerabilities, it is beyond Rust's capability to fully eliminate them; what is more, if not handled properly, its safety assurance even costs the developers dearly in terms of both runtime overhead and development efforts.

## 中文摘要

经过 30 多年的发展，Linux 已成为当今数字世界的计算基础；从庞大复杂的大型机（如超级计算机）到廉价弱小的嵌入式设备（如 IoT 设备），无数应用构建在其之上。然而，由于 C 语言允许许多不安全的（rogue）内存操作，这一基础设施自诞生之日起就饱受大量内存与并发缺陷的困扰。最近的 Rust-for-Linux（RFL）项目有潜力一劳永逸地解决 Linux 的安全问题——通过把 Rust 的静态所有权与类型检查机制引入内核代码，内核或许最终能在不损害性能的前提下摆脱内存与并发缺陷。然而，尽管该项目已逐步成熟甚至被合并进 Linux 主线，RFL 却鲜有研究，而且它是否真正化解了内核在安全与性能之间的两难仍不清楚。为此，我们对 RFL 开展了首个实证研究，以理解其现状与收益，尤其关注 Rust 如何与 Linux 融合，以及这种融合能否在无额外开销的前提下保证驱动安全。我们收集并分析了 6 个关键的 RFL 驱动，涉及数百个 issue 与 PR、数千次 GitHub 提交与 Linux 邮件列表上的邮件往来，以及 Zulip 上超过 12K 条讨论。我们发现，虽然 Rust 缓解了内核漏洞，但完全消除漏洞已超出 Rust 的能力；更有甚者，如果处理不当，其安全保障甚至在运行时开销与开发投入两方面都让开发者付出高昂代价。

## 英文关键词

Rust-for-Linux ; empirical study ; memory safety ; concurrency bugs ; kernel drivers

## 中文关键词

Rust-for-Linux；实证研究；内存安全；并发缺陷；内核驱动

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
