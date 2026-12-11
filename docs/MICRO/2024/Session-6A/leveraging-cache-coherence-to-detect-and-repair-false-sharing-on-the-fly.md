---
title: "Leveraging Cache Coherence to Detect and Repair False Sharing On-the-fly"
description: "MICRO 2024 · Session 6A · 利用缓存一致性在线检测与修复伪共享"
tags:
  - "MICRO2024"
  - "Coherence Protocol"
  - "False Sharing"
  - "Shared Memory"
---

# Leveraging Cache Coherence to Detect and Repair False Sharing On-the-fly

**中文标题：** 利用缓存一致性在线检测与修复伪共享

**所属 Session：** [Session 6A](index.md) · [MICRO 2024](../index.md)

**作者：** Vipin Patel, Swarnendu Biswas, Mainak Chaudhuri

**来源：** MICRO 2024，pp. 823–839；[DOI](https://doi.org/10.1109/MICRO61859.2024.00066)

## 英文摘要

Performance bugs due to false sharing do not manifest as observable correctness errors, and hence are challenging to detect and repair. Prior approaches aim to both detect and repair false sharing instances automatically but most of them suffer from one or more of the following drawbacks: (i) high performance overhead due to expensive tracking of shadow memory, (ii) reliance on imprecise hardware events, and (iii) limited applicability and portability. We present extensions to the MESI cache coherence protocol for efficiently identifying and mitigating false sharing instances. The FSDetect protocol tracks the frequency of coherence misses per cache block to identify harmful instances of falsely shared lines while incurring negligible performance overhead. The FSLite protocol extends FSDetect to transparently privatize the falsely shared lines on accesses after detection, thereby eliminating the performance problem arising from false sharing. FSLite maintains coherence by performing precise byte-level updates of privatized blocks at the LLC on termination of privatization. Our simulation results on a variety of multithreaded workloads show that FSDetect can precisely identify all known harmful instances of false sharing. FSLite, on average, improves the performance of applications suffering from false sharing by 1.39X over the unmodified baseline, at the cost of a minimal increase in the chip area. Furthermore, applications running with FSLite stress the network less and show improved energy behavior.

## 中文摘要

由伪共享（false sharing）引起的性能缺陷不会表现为可观测的正确性错误，因此难以检测与修复。此前方法力图自动检测并修复伪共享实例，但大多存在以下一项或多项不足：（i）因昂贵的影子内存跟踪而带来高性能开销；（ii）依赖不精确的硬件事件；（iii）适用性与可移植性有限。我们提出对 MESI 缓存一致性协议的扩展，以高效识别并缓解伪共享实例。FSDetect 协议按缓存块跟踪一致性缺失的频率，从而识别有害的伪共享行实例，同时带来可忽略的性能开销。FSLite 协议在 FSDetect 基础上扩展，在检测后于访问时透明地将伪共享行私有化，从而消除伪共享带来的性能问题。FSLite 通过在私有化终止时于末级缓存（LLC）对私有化块执行精确的字节级更新来维持一致性。我们在多种多线程工作负载上的仿真结果表明，FSDetect 能精确识别所有已知的有害伪共享实例。FSLite 平均将受伪共享之害的应用性能较未修改的基线提升 1.39×，代价仅为芯片面积的极小增加。此外，运行 FSLite 的应用对网络的压力更小，并表现出更好的能耗行为。

## 英文关键词

coherence protocol; false sharing; shared memory; performance bugs

## 中文关键词

一致性协议；伪共享；共享内存；性能缺陷

## 代码与研究制品

- 研究制品归档：[https://doi.org/10.5281/zenodo.13293424](https://doi.org/10.5281/zenodo.13293424)
- 代码仓库：[https://github.com/prospar/false-sharing-micro24](https://github.com/prospar/false-sharing-micro24)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 6A](index.md) · [MICRO 2024 主页](../index.md)
