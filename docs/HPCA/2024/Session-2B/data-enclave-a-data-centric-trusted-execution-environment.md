---
title: "Data Enclave: A Data-Centric Trusted Execution Environment"
description: "HPCA 2024 · Security"
tags:
  - "HPCA2024"
  - "Security"
---

# Data Enclave: A Data-Centric Trusted Execution Environment

**作者：** Yuanchao Xu（University of California, Santa Cruz）；James Pangia, Xipeng Shen（North Carolina State University）；Chencheng Ye（Huazhong University of Science and Technology）；Yan Solihin（University of Central Florida）

**会议：** HPCA 2024，pp. 218–232；[DOI](https://doi.org/10.1109/HPCA57654.2024.00026)

---

## 中文标题

Data Enclave：以数据为中心的机密执行环境

## 英文摘要

Trusted Execution Environments (TEEs) protect sensitive applications in the cloud with the minimal trust in the cloud provider. Existing TEEs with integrity protection however lack support for data management primitives, causing data sharing between enclaves either insecure or cumbersome. This paper proposes a new data abstraction for TEEs, data enclave. As a data-centric abstraction, data enclave is decoupled from an enclave's existence, is equipped with flexible secure permission controls, and cryptographically isolated. It eliminates the hurdles for enclaves to cooperate efficiently, and at the same time, enables dynamic shrinking of the height of integrity tree for performance. This paper presents this new abstraction, its properties, and the architecture support. Experiments on synthetic benchmarks and three real-world applications all show that data enclave can help improve the efficiency of enclaves and inter-enclave cooperations significantly while enhancing the security protection.

## 中文摘要

机密执行环境（Trusted Execution Environments，TEE）以对云服务商的最小信任来保护云中的敏感应用。然而，现有带完整性保护的 TEE 缺乏对数据管理原语的支持，使得飞地（enclave）之间的数据共享要么不安全，要么繁琐。本文为 TEE 提出一种新的数据抽象——数据飞地（data enclave）。作为一种以数据为中心的抽象，data enclave 与飞地的存在解耦，具备灵活的安全权限控制，并在密码学上相互隔离。它消除了飞地之间高效协作的障碍，同时能够动态缩短完整性树的高度以提升性能。本文介绍了这一新抽象、其性质以及架构支持。在合成基准与三个真实应用上的实验均表明，data enclave 能够显著提升飞地以及飞地间协作的效率，同时增强安全防护。

## 英文关键词

Memory Security; Memory Architecture; Trusted Execution Environments

## 中文关键词

内存安全；内存架构；机密执行环境

[返回 Session 2B](index.md) · [HPCA 2024 主页](../index.md)
