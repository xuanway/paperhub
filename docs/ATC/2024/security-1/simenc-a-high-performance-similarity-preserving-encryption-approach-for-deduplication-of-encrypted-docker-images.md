---
title: "SimEnc: A High-Performance Similarity-Preserving Encryption Approach for Deduplication of Encrypted Docker Images"
description: "ATC 2024 · Security 1 · SimEnc：面向加密 Docker 镜像去重的高性能保相似性加密方法"
tags:
  - "ATC2024"
  - "Docker images"
  - "deduplication"
  - "message-locked encryption"
---

# SimEnc: A High-Performance Similarity-Preserving Encryption Approach for Deduplication of Encrypted Docker Images

**中文标题：** SimEnc：面向加密 Docker 镜像去重的高性能保相似性加密方法

**所属 Session：** [Security 1](index.md) · [ATC 2024](../index.md)

**作者：** Tong Sun, Bowen Jiang, Borui Li, Jiamei Lv, Yi Gao, Wei Dong

**来源：** ATC 2024，pp. 615–630；[官方页面](https://www.usenix.org/conference/atc24/presentation/sun)

## 英文摘要

Encrypted Docker images are becoming increasingly popular in Docker registries for privacy. As the Docker registry is tasked with managing an increasing number of images, it becomes essential to implement deduplication to conserve storage space. However, deduplication for encrypted images is difficult because deduplication exploits identical content, while encryption tries to make all contents look random. Existing state-of-the-art works try to decompress images and perform message-locked encryption (MLE) to deduplicate encrypted images. Unfortunately, our measurements uncover two limitations in current works: (i) even minor modifications to the image content can hinder MLE deduplication, (ii) decompressing image layers would increase the size of the storage for duplicate data, and significantly compromise user pull latency and deduplication throughput. In this paper, we propose SimEnc, a high-performance similarity-preserving encryption approach for deduplication of encrypted Docker images. SimEnc is the first work that integrates the semantic hash technique into MLE to extract semantic information among layers for improving the deduplication ratio. SimEnc builds on a fast similarity space selection mechanism for flexibility. Unlike existing works completely decompressing the layer, we explore a new similarity space by Huffman decoding that achieves a better deduplication ratio and performance. Experiments show that SimEnc outperforms both the state-of-the-art encrypted serverless platform and plaintext Docker registry, reducing storage consumption by up to 261.7% and 54.2%, respectively. Meanwhile, SimEnc can surpass them in terms of pull latency.

## 中文摘要

加密 Docker 镜像因隐私考虑在 Docker 仓库中日渐流行。随着 Docker 仓库需要管理的镜像数量不断增加，实施去重以节省存储空间变得至关重要。然而，对加密镜像做去重很困难，因为去重利用的是相同内容，而加密则力图让所有内容看起来随机。现有的最先进工作尝试解压镜像并执行消息锁定加密（MLE）来对加密镜像去重。遗憾的是，我们的测量揭示了当前工作的两个局限：(i) 即使对镜像内容做微小修改也会妨碍 MLE 去重；(ii) 解压镜像层会增加重复数据的存储量，并显著损害用户的拉取延迟与去重吞吐量。本文提出 SimEnc，一种用于加密 Docker 镜像去重的高性能保相似性加密方法。SimEnc 是首个把语义哈希技术集成到 MLE 中以提取层间语义信息从而提升去重率的工作。SimEnc 建立在快速的相似性空间选择机制之上以获得灵活性。与现有完全解压镜像层的工作不同，我们通过 Huffman 解码探索出一个新的相似性空间，从而获得更好的去重率与性能。实验表明 SimEnc 优于最先进的加密无服务器平台和明文 Docker 仓库，分别把存储消耗最多降低 261.7% 与 54.2%。同时，SimEnc 在拉取延迟方面也能超越它们。

## 英文关键词

Docker images ; deduplication ; message-locked encryption ; semantic hash ; similarity-preserving encryption

## 中文关键词

Docker 镜像；去重；消息锁定加密；语义哈希；保相似性加密

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
