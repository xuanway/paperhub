---
title: "CodeCrunch: Improving Serverless Performance via Function Compression and Cost-Aware Warmup Location Optimization"
description: "ASPLOS 2024 · Session 4B · CodeCrunch：通过函数压缩与成本感知的预热位置优化提升无服务器性能"
tags:
  - "ASPLOS2024"
  - "Serverless Computing"
  - "Function Compression"
---

# CodeCrunch: Improving Serverless Performance via Function Compression and Cost-Aware Warmup Location Optimization

**中文标题：** CodeCrunch：通过函数压缩与成本感知的预热位置优化提升无服务器性能

**所属 Session：** [Session 4B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Rohan Basu Roy, Tirthak Patel, Rohan Garg, Devesh Tiwari

**来源：** ASPLOS 2024 第 1 卷，pp. 85–101；[DOI](https://doi.org/10.1145/3617232.3624866)

## 英文摘要

Serverless computing has a critical problem of function cold starts. To minimize cold starts, state-of-the-art techniques predict function invocation times to warm them up. Warmed-up functions occupy space in memory and incur a keep-alive cost, which can become exceedingly prohibitive under bursty load. To address this issue, we design CodeCrunch, which introduces the concept of serverless function compression and exploits server heterogeneity to make serverless computing more efficient, especially under high memory pressure.

## 中文摘要

无服务器计算存在函数冷启动的关键问题。为了尽量降低冷启动，最先进的技术会预测函数调用时间并对其预热。预热后的函数占用内存空间并产生保活（keep-alive）成本，在突发负载下这种成本可能变得极其高昂。为解决这一问题，我们设计了 CodeCrunch，它引入了无服务器函数压缩的概念，并利用服务器异构性使无服务器计算更加高效，尤其是在高内存压力下。

## 英文关键词

Serverless Computing ; Function Compression

## 中文关键词

无服务器计算；函数压缩

[返回 Session 4B](index.md) · [ASPLOS 2024 主页](../index.md)