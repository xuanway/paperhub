---
title: "Atlas: Hierarchical Partitioning for Quantum Circuit Simulation on GPUs"
description: "SC 2024 · Quantum and Approximate Computing III · Atlas：面向 GPU 上量子电路仿真的层次化划分"
tags:
  - "SC2024"
  - "Post-Moore Computing"
  - "Quantum Computing"
---

# Atlas: Hierarchical Partitioning for Quantum Circuit Simulation on GPUs

**中文标题：** Atlas：面向 GPU 上量子电路仿真的层次化划分

**所属 Session：** [Quantum and Approximate Computing III](index.md) · [SC 2024](../index.md)

**作者：** Mingkuan Xu, Shiyi Cao, Xupeng Miao, Umut A. Acar, Zhihao Jia

**来源：** SC 2024，pp. 1281–1297；[DOI](https://doi.org/10.1109/SC41406.2024.00087)

## 英文摘要

This paper presents techniques for theoretically and practically efficient and scalable Schr¨odinger-style quantum circuit simulation. Our approach partitions a quantum circuit into a hierarchy of subcircuits and simulates the subcircuits on multi-node GPUs, exploiting available data parallelism while minimizing communication costs. To minimize communication costs, we formulate an Integer Linear Program that rewards simulation of “nearby” gates on “nearby” GPUs. To maximize throughput, we use a dynamic programming algorithm to compute the subcircuit simulated by each kernel at a GPU. We realize these techniques in Atlas, a distributed, multi-GPU quantum circuit simulator. Our evaluation on a variety of quantum circuits shows that Atlas outperforms state-of-the-art GPU-based simulators by more than 2× on average and is able to run larger circuits via offloading to DRAM, outperforming other large-circuit simulators by two orders of magnitude.

## 中文摘要

本文提出了在理论上和实践上都高效且可扩展的薛定谔式量子电路仿真的技术。我们的方法将量子电路划分为子电路的层次结构，并在多节点 GPU 上模拟这些子电路，从而利用可用的数据并行性，同时最小化通信开销。为了最小化通信开销，我们构建了一个整数线性规划，奖励在“邻近”的 GPU 上模拟“邻近”的门。为了最大化吞吐量，我们使用动态规划算法来计算每个 GPU 上的内核所模拟的子电路。我们在 Atlas 中实现了这些技术，Atlas 是一个分布式、多 GPU 量子电路模拟器。我们在多种量子电路上的评估表明，Atlas 平均比最先进的基于 GPU 的模拟器快 2× 以上，并且能够通过卸载到 DRAM 来运行更大的电路，比其他大电路模拟器高出两个数量级。

## 英文关键词

Parallel programming, quantum simulation

## 中文关键词

并行编程；量子模拟

[返回 Quantum and Approximate Computing III](index.md) · [SC 2024 主页](../index.md)
