---
title: "MIRAGE: Quantum Circuit Decomposition and Routing Collaborative Design Using Mirror Gates"
description: "HPCA 2024 · Emerging Technology"
tags:
  - "HPCA2024"
  - "Emerging Technology"
---

# MIRAGE: Quantum Circuit Decomposition and Routing Collaborative Design Using Mirror Gates

**作者：** Evan McKinney, Michael Hatridge, Alex K. Jones（University of Pittsburgh）

**会议：** HPCA 2024，pp. 704–718；[DOI](https://doi.org/10.1109/HPCA57654.2024.00060)

---

## 中文标题

MIRAGE：利用镜像门协同设计量子线路的分解与路由

## 英文摘要

Building efficient large-scale quantum computers is a significant challenge due to limited qubit connectivities and noisy hardware operations. Transpilation is critical to ensure that quantum gates are on physically linked qubits, while minimizing SWAP gates and simultaneously finding efficient decomposition into native basis gates. The goal of this multifaceted optimization step is typically to minimize circuit depth and to achieve the best possible execution fidelity. In this work, we propose MIRAGE, a collaborative design and transpilation approach to minimize SWAP gates while improving decomposition using mirror gates. Mirror gates utilize the same underlying physical interactions, but when their outputs are reversed, they realize a different or mirrored quantum operation. Given the recent attention to iSWAP as a powerful basis gate with decomposition advantages over CNOT, we show how systems that implement the iSWAP family of gates can particularly benefit from mirror gates. Further, MIRAGE uses mirror gates to reduce routing pressure and reduce true circuit depth instead of just minimizing SWAPs. We explore the benefits of decomposition for iSWAP and √iSWAP using mirror gates, including both expanding Haar coverage and conducting a detailed fault rate analysis trading off circuit depth against approximate gate decomposition. We also describe a novel greedy approach accepting mirror substitution at different aggression levels within MIRAGE. For iSWAP systems that use square-lattice topologies, MIRAGE provides an average of 29.6% reduction in circuit depth by eliminating an average of 59.9% SWAP gates, with a relative decrease in infidelity of 28%. MIRAGE also improves circuit depth and decreases relative infidelity by 25% and 21% for CNOT-based and 23% and 19% SYC-based machines, respectively.

## 中文摘要

由于量子比特连接度受限且硬件操作含噪，构建高效的大规模量子计算机是一项重大挑战。转译（transpilation）对于确保量子门落在物理相连的量子比特上至关重要，同时需最小化 SWAP 门，并找到到原生基门的有效分解。这一多方位优化步骤的目标通常是减小线路深度并获得尽可能好的执行保真度。本工作提出 MIRAGE——一种协同设计与转译方法，利用镜像门（mirror gate）在最小化 SWAP 门的同时改进分解。镜像门利用相同的底层物理相互作用，但当其输出反转时，可实现另一种（镜像的）量子操作。鉴于近来 iSWAP 作为强大基门受到关注、且较 CNOT 具有分解优势，我们展示了实现 iSWAP 门族的系统如何特别受益于镜像门。此外，MIRAGE 利用镜像门降低路由压力并减少真实线路深度，而不只是最小化 SWAP。我们探讨了利用镜像门对 iSWAP 与 √iSWAP 进行分解的收益，包括扩展 Haar 覆盖范围，以及开展细致的故障率分析，在线路深度与近似门分解之间权衡。我们还描述了 MIRAGE 中一种新颖的贪心方法，可在不同激进程度下接受镜像替换。对于采用方格拓扑的 iSWAP 系统，MIRAGE 通过平均消除 59.9% 的 SWAP 门，使线路深度平均降低 29.6%，不保真度相对下降 28%。对基于 CNOT 与基于 SYC 的机器，MIRAGE 也分别使线路深度改善 25% 与 23%、不保真度相对下降 21% 与 19%。

## 英文关键词

quantum transpilation; mirror gates; iSWAP; SWAP gates; circuit depth

## 中文关键词

量子线路转译；镜像门；iSWAP；SWAP 门；线路深度

[返回 Session 6B](index.md) · [HPCA 2024 主页](../index.md)
