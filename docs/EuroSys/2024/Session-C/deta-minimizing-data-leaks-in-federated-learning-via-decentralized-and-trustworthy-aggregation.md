---
title: "DeTA: Minimizing Data Leaks in Federated Learning via Decentralized and Trustworthy Aggregation"
description: "EuroSys 2024 · Session C · DeTA：通过去中心化可信聚合最小化联邦学习中的数据泄漏"
tags:
  - "EuroSys2024"
  - "Federated Learning"
  - "Trusted Aggregation"
  - "Decentralized Aggregation"
---

# DeTA: Minimizing Data Leaks in Federated Learning via Decentralized and Trustworthy Aggregation

**中文标题：** DeTA：通过去中心化可信聚合最小化联邦学习中的数据泄漏

**所属 Session：** [Session C](index.md) · [EuroSys 2024](../index.md)

**作者：** Pau-Chen Cheng, Kevin Eykholt, Zhongshu Gu, Hani Jamjoom, K. R. Jayaram, Enriquillo Valdez（IBM Research）；Ashish Verma（Amazon Inc）

**来源：** EuroSys 2024，pp. 219–235；[DOI](https://doi.org/10.1145/3627703.3650082)

## 英文摘要

Federated learning (FL) relies on a central authority to oversee and aggregate model updates contributed by multiple participating parties in the training process. This central ization of sensitive model updates naturally raises concerns about the trust worthiness of the central aggregation server, as well as the potential risks associated with server failures or breaches, which could result in loss and leaks of model updates. Moreover, recent attacks have demonstrated that, by obtaining the leaked model updates, malicious actors can even reconstruct substantial amounts of private data belonging to training participants. This underscores the critical necessity to rethink the existing FL system architecture to mitigate emerging attacks in the evolving threat landscape. One straightforward approach is to fortify the central aggregator with confidential computing (CC), which offers hardware-assisted protection for runtime computation and can be remotely verified for execution integrity. However, a growing number of security vulnerabilities have surfaced in tandem with the adoption of CC, indicating that depending solely on this singular defense may not provide the requisite resilience to thwart data leaks. To address the security challenges inherent in the centralized aggregation paradigm and enhance system resilience, we introduce DeTA, an FL system architecture that employs a decentralized and trustworthy aggregation strategy with a defense-in-depth design. In DeTA, FL parties locally divide and shuffle their model updates at the parameter level, creating random partitions designated for multiple aggregators, all of which are shielded within CC execution environments. Moreover, to accommodate the multi-aggregator FL ecosystem, we have implemented a two-phase au then tication protocol that enables new parties to verify all CC-protected aggregators and establish secure channels to upstream their model updates. With DeTA, model aggregation algorithms can function without any alterations. However, each aggregator is now oblivious to model architectures, possessing only a fragmented and shuffled view of each model update. This approach effectively mitigates attacks aimed at tampering with the aggregation process or exploiting leaked model updates, while also preserving training accuracy and minimizing performance overheads.

## 中文摘要

联邦学习（FL）依赖一个中心权威来监管并聚合多个参与方在训练过程中贡献的模型更新。这种对敏感模型更新的中心化处理自然引发对中心聚合服务器可信度的担忧，也带来服务器故障或被入侵导致模型更新丢失与泄漏的风险。此外，近期攻击表明，恶意行为者通过获取泄漏的模型更新，甚至能够重建出训练参与方的大量私有数据。这凸显出重新审视既有联邦学习体系架构、以缓解不断演变威胁下新兴攻击的必要性。一种直观做法是用机密计算（CC）加固中心聚合器，CC 为运行时计算提供硬件辅助保护并可远程验证执行完整性。然而，随着 CC 的采用，越来越多的安全漏洞相继浮现，表明仅依赖这一单一防线可能无法提供抵御数据泄漏所需的韧性。为应对中心化聚合范式固有的安全挑战并增强系统韧性，作者提出 DeTA：一种采用去中心化可信聚合策略与纵深防御设计的联邦学习体系架构。在 DeTA 中，参与方在参数级别本地划分并打乱各自的模型更新，形成随机分片并分配给多个聚合器，而这些聚合器均受 CC 执行环境保护。为适配多聚合器联邦学习生态，作者实现了两阶段认证协议，使新参与方能够验证所有受 CC 保护的聚合器并建立安全通道上传模型更新。借助 DeTA，模型聚合算法无需任何改动即可工作，但每个聚合器都不再知晓模型架构，只掌握每份模型更新的碎片化随机视图。该方法有效缓解了针对聚合过程篡改或利用泄漏模型更新的攻击，同时保持训练精度并将性能开销降至最低。

## 英文关键词

Federated Learning; Trusted Aggregation; Decentralized Aggregation; Parameter Shuffling

## 中文关键词

联邦学习；可信聚合；去中心化聚合；参数打乱

[返回 Session C](index.md) · [EuroSys 2024 主页](../index.md)
