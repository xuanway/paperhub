---
title: "PREFETCHX: Cross-Core Cache-Agnostic Prefetcher-based Side-Channel Attacks"
description: "HPCA 2024 · Side-Channel & Microarchitecture"
tags:
  - "HPCA2024"
  - "Side-Channel & Microarchitecture"
---

# PREFETCHX: Cross-Core Cache-Agnostic Prefetcher-based Side-Channel Attacks

**作者：** Yun Chen, Ali Hajiabadi, Lingfeng Pei, Trevor E. Carlson（School of Computing, National University of Singapore）

**会议：** HPCA 2024，pp. 395–408；[DOI](https://doi.org/10.1109/HPCA57654.2024.00037)

---

## 中文标题

PREFETCHX：跨核且与缓存无关的基于预取器的侧信道攻击

## 英文摘要

In this paper, we reveal the existence of a new class of prefetcher, the XPT prefetcher, in modern Intel processors which has never been officially detailed. It speculatively issues a load, bypassing last-level cache (LLC) lookups, when it predicts that a load request will result in an LLC miss. We demonstrate that XPT prefetcher is shared among different cores, which enables an attacker to build cross-core side-channel and covert-channel attacks. We propose PREFETCHX, a cross-core attack mechanism, to leak users' sensitive data and activities.

We empirically demonstrate that PREFETCHX can be used to extract private keys of real-world RSA applications. Furthermore, we show that PREFETCHX can enable side-channel attacks that can monitor keystrokes and network traffic patterns of users. Our two cross-core covert-channel attacks also see a low error rate and a 122 KiB/s maximum channel capacity. Due to the cache-independent feature of PREFETCHX, current cache-based mitigations are not effective against our attacks. Overall, our work uncovers a significant vulnerability in the XPT prefetcher, which can be exploited to compromise the confidentiality of sensitive information in both cryptography and non-cryptography-related applications among processor cores.

## 中文摘要

本文揭示了现代 Intel 处理器中存在一类此前从未被官方公开详述的新型预取器——XPT 预取器。当它预测某次加载请求将导致末级缓存（LLC）缺失时，会推测性地发起加载并绕过 LLC 查找。我们证明 XPT 预取器在不同核心之间共享，这使攻击者能够构造跨核侧信道与隐蔽信道攻击。我们提出 PREFETCHX——一种跨核攻击机制，用于泄漏用户的敏感数据与活动。

我们经实验证明，PREFETCHX 可用于提取真实 RSA 应用的私钥。此外，我们表明 PREFETCHX 能够实现监测用户击键与网络流量模式的侧信道攻击。我们的两种跨核隐蔽信道攻击也具有低错误率，最高信道容量达 122 KiB/s。由于 PREFETCHX 与缓存无关的特性，现有的基于缓存的缓解措施对我们所提攻击无效。总体而言，本工作揭示了 XPT 预取器中的一处重大脆弱性，一旦被利用，即可危害处理器核心之间密码学与非密码学应用中敏感信息的机密性。

## 英文关键词

side-channel attack; covert channel; prefetcher; cross-core attack; Intel processors

## 中文关键词

侧信道攻击；隐蔽信道；预取器；跨核攻击；Intel 处理器

[返回 Session 3B](index.md) · [HPCA 2024 主页](../index.md)
