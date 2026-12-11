---
title: "Alternate Path μ-op Cache Prefetching"
description: "ISCA 2024 · Session 10A · 交替路径 μ-op 缓存预取"
tags:
  - "ISCA2024"
  - "Micro-op Cache"
  - "processor front-end"
  - "core design"
---

# Alternate Path μ-op Cache Prefetching

**中文标题：** 交替路径 μ-op 缓存预取

**所属 Session：** [Session 10A](index.md) · [ISCA 2024](../index.md)

**作者：** Sawan Singh, Arthur Perais, Alexandra Jimborean, Alberto Ros

**来源：** ISCA 2024，pp. 1230–1245；[DOI](https://doi.org/10.1109/ISCA59077.2024.00092)

## 英文摘要

Datacenter applications are well-known for their large code footprints. This has caused front-end design to evolve by implementing decoupled fetching and large prediction structures – branch predictors, Branch Target Buffers (BTBs) – to mitigate the stagnating size of the instruction cache by prefetching instructions well in advance. In addition, many designs feature a micro operation (μ-op) cache, which primarily provides power savings by bypassing the instruction cache and decoders once warmed up. However, this μ-op cache often has lower reach than the instruction cache, and it is not filled up speculatively using the decoupled fetcher. As a result, the μ-op cache is often over-subscribed by datacenter applications, up to the point of becoming a burden. This paper first shows that because of this pressure, blindly prefetching into the μ-op cache using state-of-the-art standalone prefetchers would not provide significant gains. As a consequence, this paper proposes to prefetch only critical μ-ops into the μ- op cache, by focusing on execution points where the μ-op cache provides the most gains: Pipeline refills. Concretely, we use hard-to-predict conditional branches as indicators that a pipeline refill is likely to happen in the near future, and prefetch into the μ-op cache the μ-ops that belong to the path opposed to the predicted path, which we call alternate path. Identifying hard-to-predict branches requires no additional state if the branch predictor confidence is used to classify branches. Including extra alternate branch predictors with limited budget (8.95KB to 12.95KB), our proposal provides average speedups of 1.9% to 2% and as high as 12% on a subset of CVP-1 traces.

## 中文摘要

数据中心应用以其庞大的代码足迹而闻名。这促使前端设计不断演进，实现了去耦取指（decoupled fetching）与大型预测结构——分支预测器、分支目标缓冲（Branch Target Buffers，BTB）——以便通过提前充分预取指令来缓解指令缓存规模停滞的问题。此外，许多设计还配备了微操作（micro operation，μ-op）缓存，其主要作用是在预热之后绕过指令缓存与译码器，从而节省功耗。然而，该 μ-op 缓存的覆盖范围往往小于指令缓存，且不会由去耦取指器进行推测性填充。结果，μ-op 缓存常常被数据中心应用过度占用，甚至成为一种负担。本文首先表明，由于这种压力，使用最先进的独立预取器盲目地向 μ-op 缓存预取并不会带来显著收益。因此，本文提出只将关键的 μ-op 预取进 μ-op 缓存，其思路是聚焦于 μ-op 缓存收益最大的执行时刻：流水线重新填充。具体而言，我们使用难预测的条件分支作为指示信号，表明流水线重新填充很可能在不久的将来发生，并把属于与预测路径相反的路径——我们称之为交替路径——的 μ-op 预取进 μ-op 缓存。若使用分支预测器置信度来对分支进行分类，则识别难预测分支不需要任何额外状态。在包含有限预算（8.95KB 至 12.95KB）的额外交替分支预测器的情况下，我们的方案在 CVP-1 迹的一个子集上提供 1.9% 至 2% 的平均加速，最高可达 12%。

## 英文关键词

Micro-op Cache; processor front-end; core design; prefetching; hard-to-predict branches

## 中文关键词

微操作缓存；处理器前端；核心设计；预取；难预测分支

[返回 Session 10A](index.md) · [ISCA 2024 主页](../index.md)
