---
title: "GADGETSPINNER: A New Transient Execution Primitive Using the Loop Stream Detector"
description: "HPCA 2024 · Security: Side-Channel"
tags:
  - "HPCA2024"
  - "Security: Side-Channel"
---

# GADGETSPINNER: A New Transient Execution Primitive Using the Loop Stream Detector

**作者：** Yun Chen, Ali Hajiabadi, Trevor E. Carlson（School of Computing, National University of Singapore）

**会议：** HPCA 2024，pp. 15–30；[DOI](https://doi.org/10.1109/HPCA57654.2024.00013)

---

## 中文标题

GadgetSpinner：一种利用循环流检测器的新型瞬时执行原语

## 英文摘要

Transient execution attacks constitute a major class of attacks affecting all modern out-of-order CPUs. These attacks exploit transient execution windows (i.e., the instructions that execute but never commit) to leak confidential information from victims. Existing attacks either rely on branch mispredictions, incorrect memory speculation, or deferred exception handling to create transient windows. In this work, we introduce a new transient execution primitive, called GadgetSpinner. We exploit the Loop Stream Detector (LSD) in Intel processors to perform out-of-loop-bounds execution and perform illegal operations.

Our key observation is that the LSD holds on to an old copy of branch predictions from the first iteration of the loop and keeps using this copy until a branch misprediction occurs, i.e., advances beyond the loop bound. We exploit the delay between the speculative iteration of the loop and when the branch misprediction is resolved. In this paper, we analyze the transient execution of the LSD and perform end-to-end attacks to (1) perform illegal reads from protected memory regions, (2) bypass Intel SGX and extract the weights of a trained CNN model in DNNL library, (3) break Kernel ASLR (KASLR), and finally (4) perform cross-core/cross-process attacks. We also show that many defenses for prior transient execution attacks, like secure Branch Prediction Unit (BPU) designs, fail to protect against GadgetSpinner.

## 中文摘要

瞬时执行攻击是影响所有现代乱序 CPU 的一类主要攻击。此类攻击利用瞬时执行窗口（即执行但永不提交的指令）泄漏受害者的机密信息。现有攻击或依赖分支误预测，或依赖错误的内存推测，或依赖延迟的异常处理来制造瞬时窗口。本文提出一种新的瞬时执行原语 GadgetSpinner，利用 Intel 处理器中的循环流检测器（Loop Stream Detector，LSD）实现越界的循环外执行并完成非法操作。

我们的关键观察是：LSD 会保留循环第一次迭代时的旧分支预测副本，并持续使用该副本，直到发生分支误预测为止（即执行越过循环边界）。我们利用"循环的推测迭代"与"分支误预测被解析"之间的这段延迟。本文分析了 LSD 的瞬时执行，并实现端到端攻击：（1）从受保护的内存区域执行非法读取；（2）绕过 Intel SGX，提取 DNNL 库中已训练 CNN 模型的权重；（3）破坏内核地址空间布局随机化（KASLR）；（4）实施跨核/跨进程攻击。我们还表明，针对既有瞬时执行攻击的诸多防御（例如安全分支预测单元 BPU 设计）无法防御 GadgetSpinner。

## 英文关键词

Side-Channel Attacks; Loop Stream Detector; Intel CPUs; Transient Attacks

## 中文关键词

侧信道攻击；循环流检测器；Intel CPU；瞬时执行攻击

[返回 Session 1A](index.md) · [HPCA 2024 主页](../index.md)
