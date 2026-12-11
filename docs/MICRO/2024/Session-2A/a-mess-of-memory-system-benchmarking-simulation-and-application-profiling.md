---
title: "A Mess of Memory System Benchmarking, Simulation and Application Profiling"
description: "MICRO 2024 · Session 2A · Mess：内存系统基准测试、仿真与应用性能剖析的统一框架"
tags:
  - "MICRO2024"
  - "Memory Systems"
  - "Benchmarking"
  - "Simulation"
---

# A Mess of Memory System Benchmarking, Simulation and Application Profiling

**中文标题：** Mess：内存系统基准测试、仿真与应用性能剖析的统一框架

**所属 Session：** [Session 2A](index.md) · [MICRO 2024](../index.md)

**最佳论文相关信息：** Best Paper Runner-up（最佳论文第二名）；官方评语：“Novel methodology for memory system simulation” · [官方日程](https://www.microarch.org/micro57/program/)

**作者：** Pouya Esmaili-Dokht, Francesco Sgherzi, Valéria Soldera Girelli, Isaac Boixaderas, Mariana Carmin, Alireza Monemi, Adrià Armejach, Estanislao Mercadal, Germán Llort, Petar Radojković, Miquel Moreto, Judit Giménez, Xavier Martorell, Eduard Ayguadé, Jesus Labarta, Emanuele Confalonieri, Rishabh Dubey, Jason Adlard

**来源：** MICRO 2024，pp. 136–152；[DOI](https://doi.org/10.1109/MICRO61859.2024.00020)

## 英文摘要

The Memory stress (Mess) framework provides a unified view of the memory system benchmarking, simulation and application profiling. The Mess benchmark provides a holistic and detailed memory system characterization. It is based on hundreds of measurements that are represented as a family of bandwidth–latency curves. The benchmark increases the coverage of all the previous tools and leads to new findings in the behavior of the actual and simulated memory systems. We deploy the Mess benchmark to characterize Intel, AMD, IBM, Fujitsu, Amazon and NVIDIA servers with DDR4, DDR5, HBM2 and HBM2E memory. The Mess memory simulator uses bandwidth–latency concept for the memory performance simulation. We integrate Mess with widely-used CPUs simulators enabling modeling of all high-end memory technologies. The Mess simulator is fast, easy to integrate and it closely matches the actual system performance. By design, it enables a quick adoption of new memory technologies in hardware simulators. Finally, the Mess application profiling positions the application in the bandwidth–latency space of the target memory system. This information can be correlated with other application runtime activities and the source code, leading to a better overall understanding of the application's behavior. The current Mess benchmark release covers all major CPU and GPU ISAs, x86, ARM, Power, RISC-V, and NVIDIA's PTX. We also release as open source the ZSim, gem5 and OpenPiton Metro-MPI integrated with the Mess simulator for DDR4, DDR5, Optane, HBM2, HBM2E and CXL memory expanders. The Mess application profiling is already integrated into a suite of production HPC performance analysis tools.

## 中文摘要

内存压力（Memory stress，Mess）框架为内存系统的基准测试、仿真与应用性能剖析提供了统一视角。Mess 基准测试给出了整体且细致的内存系统刻画，它基于数百次测量，并用一族带宽—延迟曲线加以表达。该基准测试扩大了此前所有工具的覆盖范围，并在真实与仿真内存系统的行为上带来了新发现。我们使用 Mess 基准测试对采用 DDR4、DDR5、HBM2 与 HBM2E 内存的 Intel、AMD、IBM、Fujitsu、Amazon 与 NVIDIA 服务器进行了刻画。Mess 内存模拟器采用带宽—延迟概念进行内存性能仿真；我们将 Mess 集成到广泛使用的 CPU 模拟器中，从而能够对全部高端内存技术建模。Mess 模拟器速度快、易于集成，且与真实系统性能高度吻合；从设计上，它使硬件模拟器能够快速采纳新的内存技术。最后，Mess 应用性能剖析将应用定位在目标内存系统的带宽—延迟空间中，该信息可与应用运行时的其他活动及源代码相关联，从而更全面地理解应用行为。当前 Mess 基准测试版本覆盖所有主要的 CPU 与 GPU 指令集，包括 x86、ARM、Power、RISC-V 以及 NVIDIA 的 PTX。我们还开源发布了集成了 Mess 模拟器的 ZSim、gem5 与 OpenPiton Metro-MPI，支持 DDR4、DDR5、Optane、HBM2、HBM2E 与 CXL 内存扩展器。Mess 应用性能剖析已被集成到一系列生产级 HPC 性能分析工具中。

## 英文关键词

Memory systems; benchmarking; simulation; application profiling; CXL; bandwidth-latency curves

## 中文关键词

内存系统；基准测试；仿真；应用性能剖析；CXL；带宽—延迟曲线

## 代码与研究制品

- Mess 基准测试仓库：[https://github.com/bsc-mem/Mess-benchmark](https://github.com/bsc-mem/Mess-benchmark)
- Mess 模拟器仓库：[https://github.com/bsc-mem/Mess-simulator](https://github.com/bsc-mem/Mess-simulator)
- 研究制品归档：[https://doi.org/10.5281/zenodo.13748673](https://doi.org/10.5281/zenodo.13748673)（亦可以压缩包形式获取：[zenodo.org/records/13748674](https://zenodo.org/records/13748674)）

以上入口来自论文正文或 Artifact 附录。

[返回 Session 2A](index.md) · [MICRO 2024 主页](../index.md)
