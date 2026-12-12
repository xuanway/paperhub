---
title: "RTL-Repair: Fast Symbolic Repair of Hardware Design Code"
description: "ASPLOS 2024 · Session 7B · RTL-Repair：硬件设计代码的快速符号化修复"
tags:
  - "ASPLOS2024"
  - "RTL repair"
  - "SMT-based fault localization"
  - "adaptive windowing"
---

# RTL-Repair: Fast Symbolic Repair of Hardware Design Code

**中文标题：** RTL-Repair：硬件设计代码的快速符号化修复

**所属 Session：** [Session 7B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Kevin Laeufer, Brandon Fajardo, Abhik Ahuja, Vighnesh Iyer, Borivoje Nikolić, Koushik Sen

**来源：** ASPLOS 2024 第 3 卷，pp. 867–881；[DOI](https://doi.org/10.1145/3620666.3651346)

## 英文摘要

We present RTL-Repair, a semantics-based repair tool for register transfer level circuit descriptions. Compared to the previous state-of-the-art tool, RTL-Repair generates more correct repairs within seconds instead of minutes or even hours. We imagine that RTL-Repair could thus be integrated into an IDE to give developers repair suggestions promptly. Our new SMT-based one-step fault localization and repair algorithm for digital hardware designs uses optimization to generate minimal changes that a user can easily understand. A novel adaptive windowing approach allows us to avoid scalability issues by focusing the repair search on the parts of the test that matter the most. RTL-Repair provides repairs that pass their testbench for 9 out of 12 real bugs collected from open-source hardware projects. Two repairs fully match the ground truth, one partially, four more repairs change the correct expression but in a way that overfits the testbench, and only three repairs differ strongly from the ground truth.

## 中文摘要

我们提出 RTL-Repair，一种基于语义的寄存器传输级（RTL）电路描述修复工具。与之前的最先进工具相比，RTL-Repair 能在数秒内（而非数分钟甚至数小时）生成更正确的修复。我们设想 RTL-Repair 因此可以集成到 IDE 中，及时向开发者提供修复建议。我们面向数字硬件设计的新 SMT 单步故障定位与修复算法利用优化来生成用户易于理解的最小修改。一种新颖的自适应窗口方法将修复搜索聚焦于测试中最关键的部分，从而避免可扩展性问题。在从开源硬件项目收集的 12 个真实 bug 中，RTL-Repair 为其中 9 个提供了能通过其测试平台的修复。其中两个修复与基准答案完全一致，一个部分一致，另有四个修复修改了正确的表达式，但以过拟合测试平台的方式修改，只有三个修复与基准答案差异较大。

## 英文关键词

RTL repair ; SMT-based fault localization ; adaptive windowing ; testbench ; symbolic repair

## 中文关键词

RTL 修复；基于 SMT 的故障定位；自适应窗口；测试平台；符号化修复

[返回 Session 7B](index.md) · [ASPLOS 2024 主页](../index.md)