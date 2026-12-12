---
title: "Efficient Tensor Offloading for Large Deep-Learning Model Training based on Compute Express Link"
description: "SC 2024 · Scale–Up Interconnects · 基于 Compute Express Link 的大规模深度学习模型训练高效张量卸载"
tags:
  - "SC2024"
  - "Accelerators"
  - "Data Movement and Memory"
  - "Emerging Technologies"
---

# Efficient Tensor Offloading for Large Deep-Learning Model Training based on Compute Express Link

**中文标题：** 基于 Compute Express Link 的大规模深度学习模型训练高效张量卸载

**所属 Session：** [Scale–Up Interconnects](index.md) · [SC 2024](../index.md)

**作者：** Dong Xu, Yuan Feng, Kwangsik Shin, Daewoo Kim, Hyeran Jeon, Dong Li

**来源：** SC 2024，pp. 1503–1520；[DOI](https://doi.org/10.1109/SC41406.2024.00100)

## 英文摘要

The deep learning models (DL) are becoming bigger, easily beyond the memory capacity of a single accelerator. The recent progress in large DL training utilizes CPU memory as an extension of accelerator memory and offloads tensors to CPU memory to save accelerator memory. This solution transfers tensors between the two memories, creating a major performance bottleneck. We identify two problems during tensor transfers: (1) the coarse-grained tensor transfer creating difficulty in hiding transfer overhead, and (2) the redundant transfer that unnecessarily migrates value-unchanged bytes from CPU to accelerator. We introduce a cache coherence interconnect based on Compute Express Link (CXL) to build a cache coherence domain between CPU memory and accelerator memory. By slightly extending CXL to support an update cache-coherence protocol and avoiding unnecessary data transfers, we reduce training time by 33.7% (up to 55.4%) without changing model convergence and accuracy, compared with the state-of-the-art work in DeepSpeed [62].

## 中文摘要

深度学习（DL）模型的规模越来越大，很容易超出单个加速器的内存容量。近期大规模 DL 训练的进展利用 CPU 内存作为加速器内存的扩展，并将张量卸载到 CPU 内存以节省加速器内存。该方案需要在两种内存之间传输张量，从而造成主要的性能瓶颈。我们发现了张量传输过程中的两个问题：（1）粗粒度的张量传输使得隐藏传输开销变得困难；（2）冗余传输，即把值未发生变化的字节从 CPU 不必要地迁移到加速器。我们引入基于 Compute Express Link（CXL）的缓存一致性互连，在 CPU 内存与加速器内存之间建立缓存一致性域。通过对 CXL 稍作扩展以支持一种更新型缓存一致性协议，并避免不必要的数据传输，与 DeepSpeed [62] 中最先进的工作相比，我们在不改变模型收敛性和准确率的情况下将训练时间缩短了 33.7%（最高 55.4%）。

## 中文关键词

张量卸载；缓存一致性；CXL；加速器内存扩展；深度学习训练

[返回 Scale–Up Interconnects](index.md) · [SC 2024 主页](../index.md)
