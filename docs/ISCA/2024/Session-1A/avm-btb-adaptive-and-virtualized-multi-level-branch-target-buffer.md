---
title: "AVM-BTB: Adaptive and Virtualized Multi-level Branch Target Buffer"
description: "ISCA 2024 · Session 1A · AVM-BTB：自适应且虚拟化的多级分支目标缓冲"
tags:
  - "ISCA2024"
  - "branch target buffer"
  - "multi-level BTB"
  - "frontend stalls"
---

# AVM-BTB: Adaptive and Virtualized Multi-level Branch Target Buffer

**中文标题：** AVM-BTB：自适应且虚拟化的多级分支目标缓冲

**所属 Session：** [Session 1A](index.md) · [ISCA 2024](../index.md)

**作者：** Yunzhe Liu, Xinyu Li, Tingting Zhang, Tianyi Liu, Qi Guo, Fuxin Zhang, Jian Wang

**来源：** ISCA 2024，pp. 17–31；[DOI](https://doi.org/10.1109/ISCA59077.2024.00012)

## 英文摘要

Branch Target Buffer (BTB) plays an important role in modern processors. It is used to identify branches in the instruction stream and predict branch targets. The accuracy of BTB is highly impacted by BTB capacity. However, expanding BTB capacity using traditional methods requires valuable on-chip SRAM. Both timing and area restriction make these approaches unsustainable. Moreover, these methods overlook the different demands of various applications, leading to increased power consumption and resource waste in some cases. To address this problem, we propose AVM-BTB. The key observations behind AVM-BTB come from three aspects: 1) BTB requirements vary over different applications and even over different running stages of the same application. 2) Microoperation Cache (Uop Cache) and ICache exhibit inefficiency when confronted with instruction footprints that greatly exceed their capacity. 3) In specific scenarios of front-end overload, reducing cache capacity and increasing BTB size can effectively mitigate expensive branch prediction errors. Simultaneously, the implementation of Fetch Directed Instruction Prefetching (FDIP) can offset the limitations in cache capacity to some extent. These observations reveal the feasibility of dynamically borrowing cache capacity as temporary BTB and returning these BTB to cache when they are not needed, further resulting in an adaptive and virtualized multi-level BTB scheme. However, such a BTB structure is non-trivial. In this work, from the perspective of instructions, the cache hierarchy stores instruction data, while the BTB stores metadata used for branch prediction and instruction prefetch. Targeting high performance, AVM-BTB maintains a dynamic balance between data and metadata by monitoring the BTB error rate and effective accesses. Evaluation with 1253 traces shows that AVM-BTB is suitable for both front-end-bound and front-end-friendly scenarios, without consuming additional SRAM and with reasonable implementation efforts. Compared to baseline, AVM-BTB delivers an average performance boost of 18.22% and a power consumption reduction of 2.77%. It also outperforms the five state-of-the-art solutions by 6.26%-18.26% on average in terms of IPC.

## 中文摘要

分支目标缓冲（BTB）在现代处理器中扮演重要角色，用于识别指令流中的分支并预测分支目标。BTB 的准确率受其容量影响极大。然而，用传统方法扩展 BTB 容量需要占用宝贵的片上 SRAM，时序与面积的双重约束使这些方法难以为继。此外，这些方法忽略了不同应用之间的需求差异，在某些情况下反而增加了功耗与资源浪费。为解决该问题，我们提出 AVM-BTB。其背后的关键观察来自三个方面：1）BTB 需求随应用不同而变化，甚至在同一应用的不同运行阶段也会变化；2）微操作缓存（Uop Cache）与 ICache 在面对远超其容量的指令足迹时表现出低效；3）在前端过载的特定场景下，减少缓存容量并增大 BTB 容量可有效缓解代价高昂的分支预测错误，同时采用取指定向指令预取（FDIP）可在一定程度上弥补缓存容量的不足。这些观察揭示了将缓存容量动态借用为临时 BTB、并在不需要时归还给缓存的可行性，进而形成一种自适应且虚拟化的多级 BTB 方案。然而，这样的 BTB 结构并非易事。本文从指令的视角出发：缓存层次存储指令数据，而 BTB 存储用于分支预测与指令预取的元数据。为追求高性能，AVM-BTB 通过监测 BTB 错误率与有效访问次数，在数据与元数据之间维持动态平衡。基于 1253 条 trace 的评估表明，AVM-BTB 既适用于前端受限场景，也适用于前端友好场景，且不额外消耗 SRAM，实现代价合理。与基线相比，AVM-BTB 平均带来 18.22% 的性能提升与 2.77% 的功耗下降；在 IPC 上亦平均优于五种最先进方案 6.26%–18.26%。

## 英文关键词

branch target buffer; multi-level BTB; frontend stalls; resource allocation

## 中文关键词

分支目标缓冲；多级 BTB；前端停顿；资源分配

[返回 Session 1A](index.md) · [ISCA 2024 主页](../index.md)
