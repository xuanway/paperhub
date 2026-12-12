---
title: "PyTorch 2: Faster Machine Learning Through Dynamic Python Bytecode Transformation and Graph Compilation"
description: "ASPLOS 2024 · Session 6C · PyTorch 2：通过动态 Python 字节码变换与图编译加速机器学习"
tags:
  - "ASPLOS2024"
  - "PyTorch"
  - "TorchDynamo"
  - "TorchInductor"
---

# PyTorch 2: Faster Machine Learning Through Dynamic Python Bytecode Transformation and Graph Compilation

**中文标题：** PyTorch 2：通过动态 Python 字节码变换与图编译加速机器学习

**所属 Session：** [Session 6C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Jason Ansel, Edward Yang, Horace He, Natalia Gimelshein, Animesh Jain, Michael Voznesensky, Bin Bao, David Berard, Geeta Chauhan, Anjali Chourdia, Will Constable, Alban Desmaison, Zachary DeVito, Elias Ellison, Will Feng, Jiong Gong, Michael Gschwind, Brian Hirsh, Sherlock Huang, Laurent Kirsch, Michael Lazos, Yanbo Liang, Jason Liang, Yinghai Lu, CK Luk, Bert Maher, Yunjie Pan, Christian Puhrsch, Matthias Reso, Mark Saroufim, Helen Suk, Michael Suo, Phil Tillet, Eikan Wang, Xiaodong Wang, William Wen, Shunting Zhang, Xu Zhao, Keren Zhou, Richard Zou, Ajit Mathews, Gregory Chanan, Peng Wu, Soumith Chintala

**来源：** ASPLOS 2024 第 2 卷，pp. 930–948；[DOI](https://doi.org/10.1145/3620665.3640366)

## 英文摘要

This paper introduces two extensions to the popular PyTorch machine learning framework, TorchDynamo and TorchInductor, which implement the torch.compile feature released in PyTorch 2. TorchDynamo is a Python-level just-in-time (JIT) compiler that enables graph compilation in PyTorch programs without sacrificing the flexibility of Python. It achieves this by dynamically modifying Python bytecode before execution and extracting sequences of PyTorch operations into an FX graph, which is then JIT compiled using one of many extensible backends. TorchInductor is the default compiler backend for TorchDynamo, which translates PyTorch programs into OpenAI’s Triton for GPUs and C++ for CPUs. Results show that TorchDynamo is able to capture graphs more robustly than prior approaches while adding minimal overhead, and TorchInductor is able to provide a 2.27× inference and 1.41× training geometric mean speedup on an NVIDIA A100 GPU across 180+ real-world models, which outperforms six other compilers. These extensions provide a new way to apply optimizations through compilers in eager mode frameworks like PyTorch.

## 中文摘要

本文介绍对流行的 PyTorch 机器学习框架的两项扩展——TorchDynamo 与 TorchInductor，它们实现了 PyTorch 2 中发布的 torch.compile 特性。TorchDynamo 是一个 Python 层的即时（JIT）编译器，可在不牺牲 Python 灵活性的前提下为 PyTorch 程序实现图编译。它通过在执行前动态修改 Python 字节码，并把 PyTorch 操作序列提取为 FX 图来实现这一点，随后该图由众多可扩展后端之一进行 JIT 编译。TorchInductor 是 TorchDynamo 的默认编译器后端，它将 PyTorch 程序转换为面向 GPU 的 OpenAI Triton 与面向 CPU 的 C++。结果表明，TorchDynamo 能比此前方法更稳健地捕获计算图，且仅增加极小开销；TorchInductor 在 NVIDIA A100 GPU 上跨 180 多个真实模型提供 2.27× 的推理与 1.41× 的训练几何平均加速，优于其他六个编译器。这些扩展为在 PyTorch 等 eager 模式框架中通过编译器施加优化提供了新途径。

## 英文关键词

PyTorch ; TorchDynamo ; TorchInductor ; graph compilation ; bytecode transformation

## 中文关键词

PyTorch；TorchDynamo；TorchInductor；图编译；字节码变换

[返回 Session 6C](index.md) · [ASPLOS 2024 主页](../index.md)