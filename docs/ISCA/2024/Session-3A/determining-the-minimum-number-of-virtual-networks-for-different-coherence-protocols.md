---
title: "Determining the Minimum Number of Virtual Networks for Different Coherence Protocols"
description: "ISCA 2024 · Session 3A · 确定不同一致性协议所需的最少虚拟网络数量"
tags:
  - "ISCA2024"
  - "Cache Coherence"
  - "Virtual Networks"
  - "Deadlock"
---

# Determining the Minimum Number of Virtual Networks for Different Coherence Protocols

**中文标题：** 确定不同一致性协议所需的最少虚拟网络数量

**所属 Session：** [Session 3A](index.md) · [ISCA 2024](../index.md)

**作者：** Weihang Li, Andres Goens, Nicolai Oswald, Vijay Nagarajan, Daniel J. Sorin

**来源：** ISCA 2024，pp. 182–197；[DOI](https://doi.org/10.1109/ISCA59077.2024.00023)

## 英文摘要

We revisit the question of how many virtual networks (VNs) are required to provably avoid deadlock in a cache coherence protocol. The textbook way of reasoning about VNs says that the number of VNs depends on the longest chain of message dependencies in the protocol. We show that this conventional wisdom is incorrect and results in a number of virtual networks that is neither necessary nor sufficient for the general system model of an arbitrary interconnection network (ICN) topology and multiple directories. We have created a formalism for modeling coherence protocols and their interactions with ICN queueing. Using that formalism, we have developed an algorithm that (a) determines the minimum number of virtual networks required to avoid deadlock and (b) generates the mappings from message types to virtual networks.

## 中文摘要

我们重新审视这样一个问题：在缓存一致性协议中，究竟需要多少个虚拟网络（virtual network, VN）才能可证明地避免死锁。教科书中关于虚拟网络的推理方式认为，虚拟网络的数量取决于协议中最长的消息依赖链。我们表明，这一传统观念并不正确：对于由任意互连网络（interconnection network, ICN）拓扑与多目录（multiple directories）构成的一般系统模型而言，它所得出的虚拟网络数量既不必要，也不充分。我们建立了一种形式化方法（formalism），用于对一致性协议及其与 ICN 排队（queueing）之间的交互进行建模。借助该形式化方法，我们开发出一种算法，它（a）确定避免死锁所需的最少虚拟网络数量，（b）生成从消息类型到虚拟网络的映射。

## 英文关键词

（原文未给出关键词）

## 中文关键词

缓存一致性协议；虚拟网络；死锁；互连网络；消息依赖

[返回 Session 3A](index.md) · [ISCA 2024 主页](../index.md)
