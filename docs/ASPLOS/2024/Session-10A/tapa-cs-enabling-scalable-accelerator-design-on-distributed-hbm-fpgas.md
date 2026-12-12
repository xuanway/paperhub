---
title: "TAPA-CS: Enabling Scalable Accelerator Design on Distributed HBM-FPGAs"
description: "ASPLOS 2024 · Session 10A · TAPA-CS：在分布式 HBM-FPGA 上实现可扩展的加速器设计"
tags:
  - "ASPLOS2024"
  - "multi-FPGA systems"
  - "task-parallel dataflow"
  - "accelerator design"
---

# TAPA-CS: Enabling Scalable Accelerator Design on Distributed HBM-FPGAs

**中文标题：** TAPA-CS：在分布式 HBM-FPGA 上实现可扩展的加速器设计

**所属 Session：** [Session 10A](index.md) · [ASPLOS 2024](../index.md)

**作者：** Neha Prakriya, Yuze Chi, Suhail Basalama, Linghao Song, Jason Cong

**来源：** ASPLOS 2024 第 3 卷，pp. 966–980；[DOI](https://doi.org/10.1145/3620666.3651347)

## 英文摘要

Despite the increasing adoption of FPGAs in compute clouds, there remains a significant gap in programming tools and abstractions which can leverage network-connected, cloud-scale, multi-die FPGAs to generate accelerators with high frequency and throughput. We propose TAPA-CS, a task-parallel dataflow programming framework which automatically partitions and compiles a large design across a cluster of FPGAs while achieving high frequency and throughput. TAPA-CS has three main contributions. First, it is an open-source framework which allows users to leverage virtually “unlimited” accelerator fabric, high-bandwidth memory (HBM), and on-chip memory. Second, given as input a large design, TAPA-CS automatically partitions the design to map to multiple FPGAs, while ensuring congestion control, resource balancing, and overlapping of communication and computation. Third, TAPA-CS couples coarse-grained floor-planning with interconnect pipelining at the inter- and intra-FPGA levels to ensure high frequency. FPGAs in our multi-FPGA testbed communicate through a high-speed 100Gbps Ethernet infrastructure. We have evaluated the performance of TAPA-CS on designs, including systolic-array based CNNs, graph processing workloads such as page rank, stencil applications, and KNN. On average, the 2-, 3-, and 4-FPGA designs are 2.1×, 3.2×, and 4.4× faster than the single FPGA baselines generated through Vitis HLS. TAPA-CS also achieves a frequency improvement between 11%-116% compared with Vitis HLS.

## 中文摘要

尽管 FPGA 在计算云中的采用日益增加，但在编程工具与抽象方面仍存在显著差距，难以利用网络连接的、云规模的多 die FPGA 来生成高频率、高吞吐的加速器。我们提出 TAPA-CS，一个任务并行的数据流编程框架，它可自动把一个大型设计划分并编译到一组 FPGA 集群上，同时实现高频率与高吞吐。TAPA-CS 有三项主要贡献。第一，它是一个开源框架，让用户可以利用几乎“无限”的加速器 fabric、高带宽内存（HBM）以及片上内存。第二，给定一个大型设计作为输入，TAPA-CS 能自动划分该设计以映射到多个 FPGA，同时确保拥塞控制、资源均衡以及通信与计算的重叠。第三，TAPA-CS 将粗粒度布局规划与 FPGA 之间及 FPGA 内部的互连流水化结合起来，以确保高频率。我们多 FPGA 测试床中的 FPGA 通过高速 100Gbps 以太网基础设施通信。我们在包括基于脉动阵列的 CNN、PageRank 等图处理工作负载、stencil 应用以及 KNN 等设计上评估了 TAPA-CS 的性能。平均而言，使用 2、3、4 个 FPGA 的设计分别比通过 Vitis HLS 生成的单 FPGA 基线快 2.1×、3.2× 和 4.4×。与 Vitis HLS 相比，TAPA-CS 还实现了 11%–116% 的频率提升。

## 英文关键词

multi-FPGA systems ; task-parallel dataflow ; accelerator design ; high-level synthesis ; floorplanning

## 中文关键词

多 FPGA 系统；任务并行数据流；加速器设计；高层次综合；布局规划

[返回 Session 10A](index.md) · [ASPLOS 2024 主页](../index.md)