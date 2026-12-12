---
title: "Adaptable Runtime Monitoring for Intermittent Systems"
description: "EuroSys 2024 · Session L · 面向间歇系统的可适配运行时监控"
tags:
  - "EuroSys2024"
  - "Intermittent Computing"
  - "Runtime Monitoring"
  - "Batteryless Internet of Things"
---

# Adaptable Runtime Monitoring for Intermittent Systems

**中文标题：** 面向间歇系统的可适配运行时监控

**所属 Session：** [Session L](index.md) · [EuroSys 2024](../index.md)

**作者：** Eren Yildiz（Ege University）；Khakim Akhunov, Lorenzo Antonio Riva（University of Trento）；Arda Goknil（SINTEF Digital）；Ivan Kurtev（Eindhoven University of Technology）；Kasim Sinan Yildirim（University of Trento）

**来源：** EuroSys 2024，pp. 1175–1191；[DOI](https://doi.org/10.1145/3627703.3650070)

## 英文摘要

Batteryless energy harvesting devices compute intermit tently due to power failures that frequently interrupt the computational activity and lead to charging delays. To ensure functional correctness in intermittent computing, applications must e xhibit several unique properties, such as guarantees for computational progress despite power failures and prevention of stale operations caused by charging delays. Weobserve that current software support for intermittent computing allows for checking only a fixed set of properties and leads to tightly coupled application and property-checking, thus hampering modularity, scalability, and maintainability. In this paper, we present ARTEMIS, the first framework designed to facilitate flexible property checking of intermittent programs at runtime. ARTEMIS is developed based on techniques from the area of runtime monitoring, offers a specification language for specifying an open set of properties, and provides automatic generation of monitors responsible for checking the properties. Our evaluation showed that ARTEMIS achieves comparable efficiency to state-of-the-art solutions while significantly preventing failure scenarios through its monitoring capabilities.

## 中文摘要

无电池的能量采集设备由于供电故障会频繁中断计算活动并导致充电延迟，因而其计算是间歇性的。为保证间歇计算中的功能正确性，应用必须表现出若干独有的性质，例如在供电故障下仍保证计算能够推进，以及防止由充电延迟引起的过期操作。我们观察到，当前针对间歇计算的软件支持只允许检查一组固定的性质，并导致应用与性质检查紧密耦合，从而损害了模块化、可扩展性与可维护性。本文提出 ARTEMIS，这是首个旨在支持在运行时对间歇程序进行灵活性质检查的框架。ARTEMIS 基于运行时监控领域的技术而构建，提供一种规格说明语言以指定一个开放集合的性质，并能够自动生成负责检查这些性质的监控器。我们的评估表明，ARTEMIS 达到了与现有最先进方案相当的效率，同时通过其监控能力显著地预防了失效场景。

## 英文关键词

Intermittent Computing; Runtime Monitoring; Batteryless Internet of Things

## 中文关键词

间歇计算；运行时监控；无电池物联网

[返回 Session L](index.md) · [EuroSys 2024 主页](../index.md)
