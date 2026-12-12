---
title: "SPFuzz: Stateful Path based Parallel Fuzzing for Protocols in Autonomous Vehicles"
description: "DAC 2024 · Challenging the Autonomy Challenges · SPFuzz：面向自动驾驶汽车协议的基于有状态路径的并行模糊测试"
tags:
  - "DAC2024"
  - "parallel fuzzing"
  - "protocol state model"
  - "autonomous vehicle protocols"
---

# SPFuzz: Stateful Path based Parallel Fuzzing for Protocols in Autonomous Vehicles

**中文标题：** SPFuzz：面向自动驾驶汽车协议的基于有状态路径的并行模糊测试

**所属 Session：** [Challenging the Autonomy Challenges](index.md) · [DAC 2024](../index.md)

**作者：** Junze Yu, Zhengxiong Luo, Fangshangyuan Xia, Yanyang Zhao, Heyuan Shi, Yu Jiang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a118；[DOI](https://doi.org/10.1145/3649329.3658270)

## 英文摘要

Protocols in autonomous vehicles are essential for efficient invehicle network communication. To ensure their security, many research efforts have been paid to the fuzz testing of their implementations. However, those fuzzing optimizations often struggle to manage the protocols' complex state, resulting in low efficiency in branch covering and vulnerability detection. This paper introduces SPFuzz, a stateful path based parallel fuzzing framework to improve the testing performance of protocols in autonomous vehicles. The basic idea is to accelerate fuzzing speed by dividing tasks to reduce conflicts and dispatching them on different fuzzing instances. SPFuzz first leverages protocol state and data models to generate stateful paths, then divides them into discrete tasks and dispatches them based on their complexity and diversity, ensuring a balanced workload distribution across all fuzzing instances. For evaluation, we implement SPFuzz on top of the state- of-the-art protocol fuzzer Peach and conduct experiments on four prominent vehicle protocols, including ZMTP, MQTT, DDS, and DoIP. The results show that, compared to the original parallel mode of Peach, SPFuzz achieves the same code coverage at a speed of 2.8X-473.2X, with 5.52% more branch coverage within 24 hours. SPFuzz uncovered six previously unknown vulnerabilities in those protocol implementations, with five CVEs assigned in the national vulnerability database. Additionally, SPFuzz has been adapted to ECUs from several vendors, such as NISSAN, and triggered a total of four vulnerabilities that may cause system crashes.

## 中文摘要

自动驾驶汽车中的协议对于高效的车内网络通信至关重要。为确保其安全性，已有大量研究工作投入到其实现的模糊测试中。然而，这些模糊测试优化往往难以管理协议的复杂状态，导致分支覆盖与漏洞检测效率低下。本文提出 SPFuzz，一个基于有状态路径的并行模糊测试框架，用于提升自动驾驶汽车中协议的测试性能。其基本思想是通过划分任务来减少冲突，并将任务分派到不同的模糊测试实例上，从而加快模糊测试速度。SPFuzz 首先利用协议状态模型与数据模型生成有状态路径，然后将其划分为离散任务，并依据任务的复杂度与多样性进行分派，从而确保所有模糊测试实例之间的负载分布均衡。在评估方面，我们在最先进的协议模糊测试器 Peach 之上实现了 SPFuzz，并在四种主流车辆协议上开展实验，包括 ZMTP、MQTT、DDS 和 DoIP。结果表明，与 Peach 原有的并行模式相比，SPFuzz 以 2.8×–473.2× 的速度达到相同的代码覆盖率，并在 24 小时内获得多出 5.52% 的分支覆盖率。SPFuzz 在这些协议实现中发现了六个此前未知的漏洞，其中五个在国家漏洞数据库中分配了 CVE 编号。此外，SPFuzz 已被适配到来自 NISSAN 等多家厂商的 ECU 上，并共触发了四个可能导致系统崩溃的漏洞。

## 英文关键词

parallel fuzzing ; protocol state model ; autonomous vehicle protocols ; branch coverage ; stateful paths

## 中文关键词

并行模糊测试；协议状态模型；自动驾驶汽车协议；分支覆盖率；有状态路径

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
