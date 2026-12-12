---
title: "TAROT: A CXL SmartNIC-Based Defense Against Multi-bit Errors by Row-Hammer Attacks"
description: "ASPLOS 2024 · Session 1D · TAROT：基于 CXL SmartNIC 的 Row-Hammer 攻击多比特错误防御"
tags:
  - "ASPLOS2024"
  - "Row Hammer"
  - "DRAM"
  - "SmartNIC"
---

# TAROT: A CXL SmartNIC-Based Defense Against Multi-bit Errors by Row-Hammer Attacks

**中文标题：** TAROT：基于 CXL SmartNIC 的 Row-Hammer 攻击多比特错误防御

**所属 Session：** [Session 1D](index.md) · [ASPLOS 2024](../index.md)

**作者：** Chihun Song, Michael Jaemin Kim, Tianchen Wang, Houxiang Ji, Jinghan Huang, Ipoom Jeong, Jaehyun Park, Hwayong Nam, Minbok Wi, Jung Ho Ahn, Nam Sung Kim

**来源：** ASPLOS 2024 第 3 卷，pp. 981–998；[DOI](https://doi.org/10.1145/3620666.3651325)

## 英文摘要

Row Hammer (RH) has been demonstrated as a security vulnerability in modern systems. Although commodity CPUs can handle RH-induced single-bit errors in DRAM through ECC, RH can still give rise to multi-bit uncorrectable errors (UEs) and crash the systems. Meanwhile, recent work has indicated that the DRAM cells vulnerable to RH are determined by manufacturing imperfections and resulting defects. Taking one step further from the recent work, we first conduct RH experiments on contemporary DRAM modules for 3 weeks. This demonstrates that RH-induced UEs occur only at specific DRAM addresses (RH-UE-vulnerable addresses) and the percentage of such addresses is small in these DRAM modules. Second, to protect the systems from RH-induced UEs, we propose two RH defense solutions: Hand S-TAROT (TArgeted ROw-Hammer Therapy). H-TAROT is a software-based solution running on the host CPU. It obtains RH-UE-vulnerable addresses during the system boot and then periodically accesses such addresses before UEs may occur. Since it accesses only a small percentage of addresses, it does not incur a notable performance penalty for throughput applications (e.g., a 1.5% increase in execution time of the SPECrate 2017 benchmark suite running on a system even with 128GB of DRAM). Yet, it imposes a significant performance penalty on latency-sensitive applications (e.g., a 28.2% increase in tail latency of Redis). To minimize the performance penalty, for a system with a SmartNIC (SNIC), S-TAROT offloads H-TAROT from the host CPU to the SNIC CPU. Our experiment shows that S-TAROT increases the execution time and tail latency of the SPECrate 2017 benchmark suite and Redis by only 0.1% and 1.0%, respectively.

## 中文摘要

Row Hammer（RH）已被证明是现代系统中的一个安全漏洞。尽管商用 CPU 能够通过 ECC 处理 RH 引起的 DRAM 单比特错误，但 RH 仍可导致多比特不可纠正错误（UE）并使系统崩溃。同时，近期工作指出，对 RH 敏感的 DRAM 单元是由制造不完美及其导致的缺陷所决定的。在近期工作基础上更进一步，我们首先在当代 DRAM 模块上进行了为期 3 周的 RH 实验。这表明 RH 引起的 UE 仅发生在特定的 DRAM 地址（RH-UE 易感地址），并且这些地址在这些 DRAM 模块中所占比例很小。其次，为保护系统免受 RH 引起的 UE 影响，我们提出两种 RH 防御方案：H-TAROT 和 S-TAROT（TArgeted ROw-Hammer Therapy）。H-TAROT 是一种在宿主 CPU 上运行的基于软件的方案。它在系统启动期间获取 RH-UE 易感地址，然后在 UE 可能出现之前周期性地访问这些地址。由于它仅访问一小部分地址，对吞吐型应用不会产生显著的性能损失（例如，即使是在具有 128GB DRAM 的系统上运行 SPECrate 2017 基准测试套件，执行时间也仅增加 1.5%）。然而，它会对时延敏感型应用造成显著的性能损失（例如 Redis 的尾时延增加 28.2%）。为最小化性能损失，对于配有 SmartNIC（SNIC）的系统，S-TAROT 将 H-TAROT 从宿主 CPU 卸载到 SNIC CPU。我们的实验表明，S-TAROT 仅使 SPECrate 2017 基准测试套件和 Redis 的执行时间与尾时延分别增加 0.1% 和 1.0%。

## 英文关键词

Row Hammer ; DRAM ; SmartNIC ; CXL ; ECC

## 中文关键词

Row Hammer；DRAM；SmartNIC；CXL；ECC

[返回 Session 1D](index.md) · [ASPLOS 2024 主页](../index.md)