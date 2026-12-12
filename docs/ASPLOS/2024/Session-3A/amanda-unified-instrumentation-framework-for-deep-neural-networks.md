---
title: "Amanda: Unified Instrumentation Framework for Deep Neural Networks"
description: "ASPLOS 2024 · Session 3A · Amanda：面向深度神经网络的统一插桩框架"
tags:
  - "ASPLOS2024"
  - "Deep Neural Network"
  - "Instrumentation"
---

# Amanda: Unified Instrumentation Framework for Deep Neural Networks

**中文标题：** Amanda：面向深度神经网络的统一插桩框架

**所属 Session：** [Session 3A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Yue Guan, Yuxian Qiu, Jingwen Leng, Fan Yang, Shuo Yu, Yunxin Liu, Yu Feng, Yuhao Zhu, Lidong Zhou, Yun Liang, Chen Zhang, Chao Li, Minyi Guo

**来源：** ASPLOS 2024 第 1 卷，pp. 1–18；[DOI](https://doi.org/10.1145/3617232.3624864)

## 英文摘要

The success of deep neural networks (DNNs) has sparked efforts to analyze (e.g., tracing) and optimize (e.g., pruning) them. These tasks have specific requirements and ad-hoc implementations in current execution backends like TensorFlow/PyTorch, which require developers to manage fragmented interfaces and adapt their codes to diverse models. In this study, we propose a new framework called Amanda to streamline the development of these tasks. We formalize the implementation of these tasks as neural network instrumentation, which involves introducing instrumentation into the operator level of DNNs. This allows us to abstract DNN analysis and optimization tasks as instrumentation tools on various DNN models. We build Amanda with two levels of APIs to achieve a unified, extensible, and efficient instrumentation design. The user-level API provides a unified operator-grained instrumentation API for different backends. Meanwhile, internally, we design a set of callback-centric APIs for managing and optimizing the execution of original and instrumentation codes in different backends. Through these design principles, the Amanda framework can accommodate a broad spectrum of use cases, such as tracing, profiling, pruning, and quantization, across different backends (e.g., TensorFlow/PyTorch) and execution modes (graph/eager mode). Moreover, our efficient execution management ensures that the performance overhead is typically kept within 5%.

## 中文摘要

深度神经网络（DNN）的成功激发了对其进行分析（例如跟踪）与优化（例如剪枝）的工作。这些任务在当前的执行后端（如 TensorFlow/PyTorch）中有着特定需求与临时性实现，迫使开发者管理碎片化的接口并针对不同模型适配其代码。在本研究中，我们提出一个名为 Amanda 的新框架，以简化这些任务的开发。我们将这些任务的实现形式化为神经网络插桩，即在 DNN 的算子级别引入插桩。这使我们能够将 DNN 分析与优化任务抽象为适用于各种 DNN 模型的插桩工具。我们构建的 Amanda 具有两级 API，以实现统一、可扩展且高效的插桩设计。用户级 API 为不同后端提供统一的算子粒度插桩 API。同时，在内部，我们设计了一组以回调为中心的 API，用于在不同后端中管理与优化原始代码与插桩代码的执行。通过这些设计原则，Amanda 框架能够涵盖广泛的使用场景，例如跟踪、性能分析、剪枝与量化，并跨不同的后端（例如 TensorFlow/PyTorch）与执行模式（图模式/即时执行模式）。此外，我们高效的执行管理确保性能开销通常保持在 5% 以内。

## 英文关键词

Deep Neural Network ; Instrumentation

## 中文关键词

深度神经网络；插桩

[返回 Session 3A](index.md) · [ASPLOS 2024 主页](../index.md)