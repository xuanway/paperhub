---
title: "Constable: Improving Performance and Power Efficiency by Safely Eliminating Load Instruction Execution"
description: "ISCA 2024 · Session 2 · Constable：通过安全消除加载指令执行来提升性能与能效"
tags:
  - "ISCA2024"
  - "microarchitecture"
  - "instruction-level parallelism"
---

# Constable: Improving Performance and Power Efficiency by Safely Eliminating Load Instruction Execution

**中文标题：** Constable：通过安全消除加载指令执行来提升性能与能效

**所属 Session：** [Session 2](index.md) · [ISCA 2024](../index.md)

**作者：** Rahul Bera, Adithya Ranganathan, Joydeep Rakshit, Sujit Mahto, Anant V. Nori, Jayesh Gaur, Ataberk Olgun, Konstantinos Kanellopoulos, Mohammad Sadrosadati, Sreenivas Subramoney, Onur Mutlu

**来源：** ISCA 2024，pp. 88–102；[DOI](https://doi.org/10.1109/ISCA59077.2024.00017)

## 英文摘要

Load instructions often limit instruction-level parallelism (ILP) in modern processors due to data and resource dependences they cause. Prior techniques like Load Value Prediction (LVP) and Memory Renaming (MRN) mitigate load data dependence by predicting the data value of a load instruction. However, they fail to mitigate load resource dependence as the predicted load instruction gets executed nonetheless (even on a correct prediction), which consumes hard-to-scale pipeline resources that otherwise could have been used to execute other load instructions. Our goal in this work is to improve ILP by mitigating both load data dependence and resource dependence. To this end, we propose a purely-microarchitectural technique called Constable, that safely eliminates the execution of load instructions. Constable dynamically identifies load instructions that have repeatedly fetched the same data from the same load address. We call such loads likely-stable. For every likely-stable load, Constable (1) tracks modifications to its source architectural registers and memory location via lightweight hardware structures, and (2) eliminates the execution of subsequent instances of the load instruction until there is a write to its source register or a store or snoop request to its load address. Our extensive evaluation using a wide variety of 90 workloads shows that Constable improves performance by 5.1% while reducing the core dynamic power consumption by 3.4% on average over a strong baseline system that implements MRN and other dynamic instruction optimizations (e.g., move and zero elimination, constant and branch folding). In presence of 2-way simultaneous multi-threading (SMT), Constable's performance improvement increases to 8.8% over the baseline system. When combined with a state-of-the-art load value predictor (EVES), Constable provides an additional 3.7% and 7.8% average performance benefit over the load value predictor alone, in the baseline system without and with 2-way SMT, respectively.

## 中文摘要

加载指令所造成的数据相关和资源相关，常常限制了现代处理器中的指令级并行（ILP）。已有的加载值预测（Load Value Prediction，LVP）和内存重命名（Memory Renaming，MRN）等技术通过预测加载指令的数据值来缓解加载数据相关。然而，这些技术无法缓解加载资源相关，因为被预测的加载指令仍然会被执行（即使预测正确），从而消耗难以扩展的流水线资源，而这些资源本可用于执行其他加载指令。本文工作的目标是通过同时缓解加载数据相关与资源相关来提升 ILP。为此，我们提出一种纯微架构的技术，称为 Constable，它能够安全地消除加载指令的执行。Constable 动态地识别那些反复从同一加载地址取回相同数据的加载指令，我们称这类加载为“可能稳定”（likely-stable）加载。对于每一条可能稳定的加载，Constable（1）通过轻量级硬件结构跟踪对其源架构寄存器和内存位置的修改，（2）消除该加载指令后续实例的执行，直到其源寄存器被写入，或者其加载地址出现存储或监听（snoop）请求为止。我们使用 90 个多样化工作负载进行的广泛评估表明，在实现了 MRN 以及其他动态指令优化（如 move 与 zero 消除、常量折叠和分支折叠）的强基线系统之上，Constable 平均提升性能 5.1%，同时将核心动态功耗降低 3.4%。在 2 路同时多线程（SMT）的情况下，Constable 相对基线系统的性能提升增加到 8.8%。当与最先进的加载值预测器（EVES）结合时，在不启用和启用 2 路 SMT 的基线系统中，Constable 分别比单独的加载值预测器额外带来平均 3.7% 和 7.8% 的性能收益。

## 英文关键词

microarchitecture; instruction-level parallelism

## 中文关键词

微架构；指令级并行

[返回 Session 2](index.md) · [ISCA 2024 主页](../index.md)
