---
title: "NetCL: A Unified Programming Framework for In-Network Computing"
description: "SC 2024 · Parallel Programming Frameworks, Libraries and Runtimes · NetCL：面向网内计算的统一编程框架"
tags:
  - "SC2024"
  - "Distributed Computing"
  - "Heterogeneous Computing"
  - "Programming Frameworks and System Software"
---

# NetCL: A Unified Programming Framework for In-Network Computing

**中文标题：** NetCL：面向网内计算的统一编程框架

**所属 Session：** [Parallel Programming Frameworks, Libraries and Runtimes](index.md) · [SC 2024](../index.md)

**作者：** George Karlos, Henri Bal, Lin Wang

**来源：** SC 2024，pp. 710–729；[DOI](https://doi.org/10.1109/SC41406.2024.00051)

## 英文摘要

The emergence of programmable data planes (PDPs) has paved the way for in-network computing (INC), a paradigm wherein networking devices actively participate in distributed computations. However, PDPs are still a niche technology, mostly available to network operators, and rely on packet-processing DSLs like P4. This necessitates great networking expertise from INC programmers to articulate computational tasks in networking terms and reason about their code. To lift this barrier to INC we propose a unified compute interface for the data plane. We introduce C/C++ extensions that allow INC to be expressed as kernel functions processing in-flight messages, and APIs for establishing INC-aware communication. We develop a compiler that translates kernels into P4, and thin runtimes that handle the required network plumbing, shielding INC programmers from low-level networking details. We evaluate our system using common INC applications from the literature.

## 中文摘要

可编程数据平面（PDP）的出现为网内计算（INC）铺平了道路，后者是一种由网络设备主动参与分布式计算的范式。然而，PDP 仍是一项小众技术，主要面向网络运营商，并且依赖 P4 等包处理 DSL。这要求 INC 程序员具备深厚的网络专业知识，以便用网络术语表述计算任务并对其代码进行推理。为消除 INC 的这一障碍，我们提出一种面向数据平面的统一计算接口。我们引入 C/C++ 扩展，使 INC 能够以处理在途消息的内核函数形式表达，并提供用于建立 INC 感知通信的 API。我们开发了一个将内核转换为 P4 的编译器，以及处理所需网络管线的轻量级运行时，使 INC 程序员无需关注底层网络细节。我们使用文献中常见的 INC 应用对本系统进行评估。

## 英文关键词

Distributed computing, In-network computing, Programmable data plane, Programming languages, Compilers

## 中文关键词

分布式计算；网内计算；可编程数据平面；编程语言；编译器

[返回 Parallel Programming Frameworks, Libraries and Runtimes](index.md) · [SC 2024 主页](../index.md)
