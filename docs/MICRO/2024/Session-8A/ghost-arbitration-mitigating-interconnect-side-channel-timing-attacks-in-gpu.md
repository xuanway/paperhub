---
title: "Ghost Arbitration: Mitigating Interconnect Side-Channel Timing Attacks in GPU"
description: "MICRO 2024 · Session 8A · Ghost Arbitration：缓解 GPU 互连侧信道时序攻击"
tags:
  - "MICRO2024"
  - "GPU"
  - "Side-Channel Attack"
  - "Network-on-Chip"
---

# Ghost Arbitration: Mitigating Interconnect Side-Channel Timing Attacks in GPU

**中文标题：** Ghost Arbitration：缓解 GPU 互连侧信道时序攻击

**所属 Session：** [Session 8A](index.md) · [MICRO 2024](../index.md)

**作者：** Zhixian Jin, Jaeguk Ahn, Jiho Kim, Hans Kasan, Jina Song, Wonjun Song, John Kim

**来源：** MICRO 2024，pp. 1138–1152；[DOI](https://doi.org/10.1109/MICRO61859.2024.00086)

## 英文摘要

Network-on-chip (NoC) is a critical shared resource in scalable multicore processors; however, it is well-known that shared resources can lead to side-channel attacks. In this work, we demonstrate how contention for on-chip bandwidth in GPUs can lead to fine-grain information leakage and enable side-channel attacks. As a case study, we demonstrate how RSA key bit information can be leaked on a real GPU. We also describe how interconnect characteristics from the side-channel or an interconnect-gram can be used to fingerprint kernels executing on the GPU. To defend against such fine-grain side-channel attack, we propose secure arbitration that prevents information leakage while minimizing performance impact during normal execution. In particular, we present a novel ghost arbitration that prevents interconnect contention from being leveraged to leak information by keeping track of "ghost" requests or requests when other nodes receive free arbitration to enable least-recently-used priority. However, if the attacker reverse engineers the arbitration, a naive implementation of ghost arbitration can still lead to information leakage. Thus, we propose a weighted ghost arbitration that exploits "malicious" communication patterns to prevent information leakage with minimal loss in performance. Compared to previously proposed arbitration that is secure (e.g., strict time-division multiplexing), ghost arbitration is able to improve performance by up to 4×.

## 中文摘要

片上网络（NoC）是可扩展多核处理器中的关键共享资源；然而众所周知，共享资源可能导致侧信道攻击。本工作展示了 GPU 中对片上带宽的争用如何导致细粒度信息泄漏并促成侧信道攻击。作为案例研究，我们在真实 GPU 上展示了 RSA 密钥比特信息如何被泄漏。我们还描述了如何利用来自侧信道的互连特征或“互连图”（interconnect-gram）来对 GPU 上执行的核函数进行指纹识别。为防御此类细粒度侧信道攻击，我们提出安全仲裁机制：它既能阻止信息泄漏，又能在正常运行期间将性能影响降至最低。特别地，我们提出一种新颖的 ghost 仲裁，通过跟踪“ghost”请求（即其他节点获得空闲仲裁时的请求）来实现最近最少使用（LRU）优先级，从而防止互连争用被用于泄漏信息。然而，若攻击者对仲裁机制进行逆向工程，ghost 仲裁的朴素实现仍可能导致信息泄漏。因此，我们提出加权 ghost 仲裁，利用“恶意”通信模式来阻止信息泄漏，同时仅带来极小的性能损失。相比此前提出的安全仲裁方案（例如严格的时分复用），ghost 仲裁最高可将性能提升 4×。

## 英文关键词

GPU; side-channel attack; network-on-chip

## 中文关键词

GPU；侧信道攻击；片上网络

[返回 Session 8A](index.md) · [MICRO 2024 主页](../index.md)
