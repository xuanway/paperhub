---
title: "Are Superpages Super-fast? Distilling Flash Blocks to Unify Flash Pages of a Superpage in an SSD"
description: "HPCA 2024 · SSD"
tags:
  - "HPCA2024"
  - "SSD"
---

# Are Superpages Super-fast? Distilling Flash Blocks to Unify Flash Pages of a Superpage in an SSD

**作者：** Shih-Hung Tseng（National Central University）；Tseng-Yi Chen（National Central University）；Ming-Chang Yang（The Chinese University of Hong Kong）

**会议：** HPCA 2024，pp. 630–642；[DOI](https://doi.org/10.1109/HPCA57654.2024.00055)

---

## 中文标题

超级页真的超级快吗？蒸馏闪存块以统一 SSD 中超级页的闪存页

## 英文摘要

This work discovers a flash memory performance issue resulting from flash superpages organization. Because of process variation, each flash page has its own read/write performance. If a slow page is grouped with a fast page in a superpage unit, computer systems with solid-state drives (SSD) receive a poor performance result. In this work, we prove the existence of this issue by conducting a series of experiments on a real SSD platform. To resolve this issue, we characterize flash memory chips to find hints to organize super-fast superpages in SSDs. By the tips, this work develops a process-variation check scheme (PV Check) that can group a superpage with an optimized performance at runtime with low overheads. According to our experiments, the PV Check scheme has encouraged results in performance improvement. Compared with a traditional method, our work can decrease the extra program and erase latency by 16.61% and 34.55%, respectively.

## 中文摘要

本工作发现了一个由闪存超级页（superpage）组织方式引发的闪存性能问题。由于工艺偏差（process variation），每个闪存页都有各自的读/写性能。若把一个慢页与一个快页编入同一个超级页单元，配备固态硬盘（SSD）的计算机系统就会得到较差的性能结果。本工作通过在真实 SSD 平台上开展的一系列实验，证明了该问题的存在。为解决该问题，我们对闪存芯片进行刻画，以寻找在 SSD 中组织超快超级页的线索。依据这些线索，本工作开发了一种工艺偏差检查方案（PV Check），可在运行时以低开销把超级页组合为性能优化的形式。根据我们的实验，PV Check 方案在性能提升方面取得了令人鼓舞的结果。与传统方法相比，我们的工作可将额外编程（program）与擦除（erase）时延分别降低 16.61% 与 34.55%。

## 英文关键词

super page; flash memory; solid-state drive; process variation

## 中文关键词

超级页；闪存；固态硬盘；工艺偏差

[返回 Session 6A](index.md) · [HPCA 2024 主页](../index.md)
