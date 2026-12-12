---
title: "Contigra: Graph Mining with Containment Constraints"
description: "EuroSys 2024 · Session A · Contigra：带包含约束的图挖掘"
tags:
  - "EuroSys2024"
  - "subgraph exploration"
  - "graph mining"
  - "maximality"
---

# Contigra: Graph Mining with Containment Constraints

**中文标题：** Contigra：带包含约束的图挖掘

**所属 Session：** [Session A](index.md) · [EuroSys 2024](../index.md)

**作者：** Joanna Che, Kasra Jamshidi, Keval Vora（Simon Fraser University）

**来源：** EuroSys 2024，pp. 50–65；[DOI](https://doi.org/10.1145/3627703.3629589)

## 英文摘要

While graph mining systems employ efficient task-parallel strategies to quickly explore subgraphs of interest (or matches), they remain oblivious to containment constraints like maximality and minimality, resulting in expensive constraint checking on every explored match as well as redundant explorations that limit their scalability. In this paper, we develop Contigra for efficient graph mining with containment constraints. We first model the impact of constraints in terms of dependencies across exploration tasks, and then exploit the dependencies to develop: (a) task fusion that merges correlated tasks to increase cache reuse; (b) task promotion that allows explorations to continue from available subgraphs and skip re-exploring subgraphs from scratch; (c) task cancelations that avoid unnecessary constraint checking and prioritizes faster constraint validations; and (d) task skipping that safely skips certain exploration and validation tasks. Experimental results show that Contigra scale to graph mining workloads with containment constraints, which could not be handled by existing state-of-the-art systems.

## 中文摘要

图挖掘系统采用高效的任务并行策略来快速探索感兴趣的子图（即匹配），但它们对极大性（maximality）、极小性（minimality）等包含约束（containment constraints）视而不见，导致对每个已探索匹配都要付出高昂的约束检查开销，并产生大量冗余探索，从而限制了系统可扩展性。本文提出 Contigra，用于高效执行带包含约束的图挖掘。作者首先把约束的影响建模为探索任务之间的依赖关系，进而利用这些依赖实现了四项技术：(a) 任务融合（task fusion），合并相关联的任务以提高缓存复用；(b) 任务提升（task promotion），使探索能够从已有的子图继续，避免从头重新探索子图；(c) 任务取消（task cancelations），避免不必要的约束检查，并优先进行更快的约束验证；(d) 任务跳过（task skipping），安全地跳过某些探索与验证任务。实验结果表明，Contigra 能够扩展到带包含约束的图挖掘工作负载，而这是现有最先进系统无法处理的。

## 英文关键词

subgraph exploration; graph mining; maximality; quasi-cliques; nested queries; keyword search; motifs

## 中文关键词

子图探索；图挖掘；极大性；准团；嵌套查询；关键词搜索；模体

[返回 Session A](index.md) · [EuroSys 2024 主页](../index.md)
