---
title: "Automated Code Generation of High-Order Stencils for a Dataflow Architecture"
description: "SC 2024 · Compiler Analysis and Code Generation · 面向数据流架构的高阶模板计算自动代码生成"
tags:
  - "SC2024"
  - "Accelerators"
  - "Compilers"
  - "Embedded and/or Reconfigurable Systems"
---

# Automated Code Generation of High-Order Stencils for a Dataflow Architecture

**中文标题：** 面向数据流架构的高阶模板计算自动代码生成

**所属 Session：** [Compiler Analysis and Code Generation](index.md) · [SC 2024](../index.md)

**作者：** Ryuichi Sai, John Mellor-Crummey, Jinfan Xu, Mauricio Araya-Polo

**来源：** SC 2024，pp. 264–276；[DOI](https://doi.org/10.1109/SC41406.2024.00025)

## 英文摘要

Finite-difference methods based on high-order stencils are widely used in seismic simulations, weather forecasting, and computational fluid dynamics. Recently, multiple research groups have begun exploring the use of dataflow architectures, such as Cerebras’ wafer-scale engine, to accelerate stencil computations. However, implementations of stencil computations for dataflow architectures must address unique challenges, such as managing the routing of data communications and accommodating a significantly constrained memory footprint. These make hand-crafting code for a dataflow architecture difficult and time-consuming. This paper describes a framework for developing portable, high-performance implementations of stencil computations for modern node architectures. The paper focuses on code generation strategies for the Cerebras wafer-scale engine, including code generation of router configurations and sequencing of communication for high-order stencils. A 25-point star-shaped stencil written using our tool is 7× shorter than hand-crafted code written in Cerebras Software Language (CSL), and it delivers comparable performance to manually written code.

## 中文摘要

基于高阶模板（stencil）的有限差分方法被广泛应用于地震模拟、天气预报和计算流体力学。近来，多个研究团队开始探索使用数据流架构（例如 Cerebras 的晶圆级引擎）来加速模板计算。然而，面向数据流架构的模板计算实现必须应对独特的挑战，例如管理数据通信的路由、以及在容量受到极大限制的内存占用下进行适配。这些因素使得为数据流架构手工编写代码既困难又耗时。本文描述了一个用于为现代节点架构开发可移植、高性能模板计算实现的框架。本文重点关注针对 Cerebras 晶圆级引擎的代码生成策略，包括路由器配置的代码生成以及高阶模板的通信时序编排。使用我们的工具编写的 25 点星形模板代码，比用 Cerebras 软件语言（CSL）手工编写的代码短 7×，并能提供与手工编写代码相当的性能。

## 英文关键词

domain specific language, automated code generation, dataflow architecture, high-order stencil, cerebras

## 中文关键词

领域特定语言；自动化代码生成；数据流架构；高阶模板计算；Cerebras

[返回 Compiler Analysis and Code Generation](index.md) · [SC 2024 主页](../index.md)
