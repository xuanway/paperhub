---
title: "Concurrency-Aware Register Stacks for Efficient GPU Function Calls"
description: "MICRO 2024 · Session 5A · 并发感知寄存器栈：提升 GPU 函数调用效率"
tags:
  - "MICRO2024"
  - "GPU"
  - "Programmability"
  - "Register File"
---

# Concurrency-Aware Register Stacks for Efficient GPU Function Calls

**中文标题：** 并发感知寄存器栈：提升 GPU 函数调用效率

**所属 Session：** [Session 5A](index.md) · [MICRO 2024](../index.md)

**作者：** Ni Kang, Ahmad Alawneh, Mengchi Zhang, Timothy G. Rogers

**来源：** MICRO 2024，pp. 686–699；[DOI](https://doi.org/10.1109/MICRO61859.2024.00057)

## 英文摘要

Since the early days of computers, dividing a program into functions or subroutines has been a common way to manage complexity. Functions make programs easier to read, facilitate code reuse, and provide clean interfaces for separate compilation. However, function calls incur runtime overhead. We quantify the impact of this runtime overhead on GPUs and demonstrate that the register spills/fills required to maintain the function call application binary interface place significant bandwidth and capacity pressure on shared resources. To alleviate this overhead, we introduce Concurrency-Aware Register Stacks (CARS), a hardware mechanism that re-purposes segments of the GPU register file as a software-controlled hardware stack. CARS exploits the regularity in function prologue/epilogues to rename registers pushed to the stack with linear base + offset addressing, similar to the baseline GPU. Informed by lightweight call graph analysis and dynamic function behavior, CARS balances the space devoted to register stacks with the concurrency required to hide latency in GPUs. Without harming function-free programs, CARS improves the performance and energy efficiency of 22 function-calling applications by 26% and 28%, respectively, outperforming idealized GPUs with impractical resources.

## 中文摘要

自计算机诞生之初，将程序划分为函数或子程序就是一种管理复杂性的常见方式。函数使程序更易读、便于代码复用，并为分离编译提供清晰的接口。然而，函数调用会带来运行时开销。我们量化了这一运行时开销对 GPU 的影响，并证明：为维护函数调用应用二进制接口所需的寄存器溢出/填充（spill/fill），会给共享资源带来显著的带宽与容量压力。为缓解这一开销，我们提出并发感知寄存器栈（Concurrency-Aware Register Stacks，CARS）——一种将 GPU 寄存器文件的部分区段改造为软件可控硬件栈的机制。CARS 利用函数序言/尾声的规律性，以线性“基址+偏移”寻址对压入栈的寄存器进行重命名，与基线 GPU 类似。在轻量级调用图分析与动态函数行为的指导下，CARS 在分配给寄存器栈的空间与隐藏 GPU 时延所需的并发度之间取得平衡。在不损害无函数调用的程序的前提下，CARS 将 22 个含函数调用的应用的性能与能效分别提升 26% 与 28%，甚至优于具备不切实际资源的理想化 GPU。

## 英文关键词

GPU; Programmability; Register File

## 中文关键词

GPU；可编程性；寄存器文件

[返回 Session 5A](index.md) · [MICRO 2024 主页](../index.md)
