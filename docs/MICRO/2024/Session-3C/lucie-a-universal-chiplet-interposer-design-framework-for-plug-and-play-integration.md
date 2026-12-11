---
title: "LUCIE: A Universal Chiplet-Interposer Design Framework for Plug-and-Play Integration"
description: "MICRO 2024 · Session 3C · LUCIE：面向即插即用集成的通用芯粒中介层设计框架"
tags:
  - "MICRO2024"
  - "Chiplets"
  - "Multichip Modules"
  - "Heterogeneous Integration"
---

# LUCIE: A Universal Chiplet-Interposer Design Framework for Plug-and-Play Integration

**中文标题：** LUCIE：面向即插即用集成的通用芯粒中介层设计框架

**所属 Session：** [Session 3C](index.md) · [MICRO 2024](../index.md)

**作者：** Zixi Li, David Wentzlaff

**来源：** MICRO 2024，pp. 423–436；[DOI](https://doi.org/10.1109/MICRO61859.2024.00039)

## 英文摘要

Multi-chip modules, recently also known as chiplets, are a promising approach to building large-scale silicon in the post-Moore's Law era. While chiplet-based designs offer advantages like averting manufacturing yield issues and enabling heterogeneous integration, there has not been a standard for seamless communication and integration of chiplets. This paper proposes LUCIE, a lightweight Universal Chiplet-Interposer Ecosystem that provides a universal, modular, and reconfigurable framework for plug-and-play integration of chiplets. The key ideas behind LUCIE include a flexible 2D grid-based interposer design and a placement tool to aid chiplet integration. Its lightweight design and direct connection between chiplets allowed designs to fit into the LUCIE framework with minimal effort while achieving great performance. Performance analysis showed that LUCIE's performance is comparable to custom interposers, up to twice as fast as NoC-on-NoP designs in certain scenarios, and around 20% more power efficient than NoC-on-NoP designs. Compared to using custom interposers, cost analysis showed that LUCIE saves up to 18.9% of manufacturing cost, $60,000 of Non-Recurring Engineering cost, and 30 weeks less time-to-market. The LUCIE framework is more flexible and ideal for more topologies, such as 2D mesh and star topology. With the development of a novel, graph-based placement algorithm, LUCIE significantly reduces design complexity compared to monolithic and custom interposer-based chiplet systems while providing a high degree of modularity and reconfigurability.

## 中文摘要

多芯片模块（近来也称为芯粒，chiplet）是后摩尔定律时代构建大规模硅片的一条有前景的路径。基于芯粒的设计虽具备规避制造良率问题、支持异质集成等优势，但芯粒之间尚无无缝通信与集成的标准。本文提出 LUCIE——一个轻量级通用芯粒中介层生态（Universal Chiplet-Interposer Ecosystem），为芯粒的即插即用集成提供通用、模块化且可重构的框架。LUCIE 的核心思想包括灵活的二维网格中介层设计，以及辅助芯粒集成的布局工具。其轻量设计与众芯粒间的直接连接，使各类设计能以极小代价纳入 LUCIE 框架，同时取得出色性能。性能分析表明，LUCIE 的性能与定制中介层相当，在某些场景下比 NoC-on-NoP 设计快达两倍，并比 NoC-on-NoP 设计能效高约 20%。与使用定制中介层相比，成本分析表明 LUCIE 最高节省 18.9% 的制造成本、6 万美元的一次性工程（NRE）费用，并缩短 30 周上市时间。LUCIE 框架更具灵活性，更适合二维网格与星形等更多拓扑。借助一种新颖的基于图的布局算法，LUCIE 相较单片式与定制中介层的芯粒系统显著降低了设计复杂度，同时提供高度的模块化与可重构性。

## 英文关键词

Chiplets; Multichip modules; Heterogeneous integration; Cost analysis

## 中文关键词

芯粒；多芯片模块；异质集成；成本分析

[返回 Session 3C](index.md) · [MICRO 2024 主页](../index.md)
