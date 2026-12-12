---
title: "MAGPY: Compiling Eager Mode DNN Programs by Monitoring Execution States"
description: "ATC 2024 · ML-System Co-Design · MAGPY：通过监控执行状态编译 eager 模式的 DNN 程序"
tags:
  - "ATC2024"
  - "deep learning compiler"
  - "eager mode"
  - "operator graph"
---

# MAGPY: Compiling Eager Mode DNN Programs by Monitoring Execution States

**中文标题：** MAGPY：通过监控执行状态编译 eager 模式的 DNN 程序

**所属 Session：** [ML-System Co-Design](index.md) · [ATC 2024](../index.md)

**作者：** Chen Zhang, Rongchao Dong, Haojie Wang, Runxin Zhong, Jike Chen, Jidong Zhai

**来源：** ATC 2024，pp. 683–698；[官方页面](https://www.usenix.org/conference/atc24/presentation/zhang-chen)

## 英文摘要

Real-world deep learning programs are often developed with dynamic programming languages like Python, which usually have complex features, such as built-in functions and dynamic typing. These programs typically execute in eager mode, where tensor operators run without compilation, resulting in poor performance. Conversely, deep learning compilers rely on operator-based computation graphs to optimize program execution. However, complexities in dynamic languages often prevent the conversion of these programs into complete operator graphs, leading to sub-optimal performance. To address this challenge, we introduce MAGPY to optimize the generation of operator graphs from deep learning programs. MAGPY generates more complete operator graphs by collecting key runtime information through monitoring program execution. MAGPY provides a reference graph to record program execution states and leverages reference relationships to identify state changes that can impact program outputs. This approach significantly reduces analysis complexity, leading to more complete operator graphs. Experimental results demonstrate that MAGPY accelerates complex deep learning programs by up to 2.88× (1.55× on average), and successfully instantiates 93.40% of 1191 real user programs into complete operator graphs.

## 中文摘要

真实世界的深度学习程序通常用 Python 等动态编程语言开发，这类语言往往具有复杂特性，例如内置函数与动态类型。这些程序通常以 eager 模式执行，张量算子不经编译即运行，导致性能不佳。相反，深度学习编译器依赖基于算子的计算图来优化程序执行。然而，动态语言的复杂性常常阻碍把这些程序转换为完整的算子图，导致性能次优。为应对这一挑战，我们提出 MAGPY，以优化从深度学习程序生成算子图的过程。MAGPY 通过监控程序执行收集关键运行时信息，从而生成更完整的算子图。MAGPY 提供参考图（reference graph）来记录程序执行状态，并利用引用关系来识别会影响程序输出的状态变化。该方法显著降低了分析复杂度，从而得到更完整的算子图。实验结果表明，MAGPY 把复杂深度学习程序加速最多 2.88×（平均 1.55×），并成功把 1191 个真实用户程序中的 93.40% 实例化为完整的算子图。

## 英文关键词

deep learning compiler ; eager mode ; operator graph ; execution state ; program monitoring

## 中文关键词

深度学习编译器；eager 模式；算子图；执行状态；程序监控

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
