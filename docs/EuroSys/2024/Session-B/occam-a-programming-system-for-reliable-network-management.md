---
title: "Occam: A Programming System for Reliable Network Management"
description: "EuroSys 2024 · Session B · Occam：面向可靠网络管理的编程系统"
tags:
  - "EuroSys2024"
  - "Network management"
  - "Reliability"
---

# Occam: A Programming System for Reliable Network Management

**中文标题：** Occam：面向可靠网络管理的编程系统

**所属 Session：** [Session B](index.md) · [EuroSys 2024](../index.md)

**作者：** Jiarong Xing（Rice University）；Kuo-Feng Hsu（Meta）；Yiting Xia（Max Planck Institute for Informatics）；Yan Cai, Yanping Li, Ying Zhang（Meta）；Ang Chen（University of Michigan）

**来源：** EuroSys 2024，pp. 148–162；[DOI](https://doi.org/10.1145/3627703.3650086)

## 英文摘要

The complexity of large networks makes their management a daunting task. State-of-the-art network management tools use workflow systems for automation, but they donot adequately address the substantial challenges in operation reliability. This paper presents Occam, a programming system that simplifies the development of reliable network management tasks. We leverage the fact that most modern network management systems are backed with a source-of-truth database, and thus customize database techniques to the context of network management. Occam exposes an easy-to-use programming model for network operators to express the key management logic, while shielding them from reliability concerns, such as operational conflicts and task atomicity. Instead, the Occam runtime provides these reliability guardrails automatically. Our evaluation demonstrates Occam's effectiveness in simplifying management tasks, minimizing network vulnerable time and assisting with failure recovery.

## 中文摘要

大型网络的复杂性使其管理成为一项艰巨任务。最先进的网络管理工具借助工作流系统实现自动化，但未能充分应对运维可靠性方面的重大挑战。本文提出 Occam：一个简化可靠网络管理任务开发的编程系统。作者利用了一个事实：现代网络管理系统大多由单一事实来源（source-of-truth）数据库支撑，因而把数据库技术定制到网络管理的语境中。Occam 为网络运维人员提供易用的编程模型来表达核心管理逻辑，同时使其无需关注运维冲突、任务原子性等可靠性问题——这些可靠性护栏由 Occam 运行时自动提供。评估表明，Occam 在简化管理任务、最小化网络脆弱时间以及辅助故障恢复方面均行之有效。

## 英文关键词

Network management; Reliability

## 中文关键词

网络管理；可靠性

[返回 Session B](index.md) · [EuroSys 2024 主页](../index.md)
