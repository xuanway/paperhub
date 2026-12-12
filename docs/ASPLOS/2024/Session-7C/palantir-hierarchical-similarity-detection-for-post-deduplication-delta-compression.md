---
title: "Palantir: Hierarchical Similarity Detection for Post-Deduplication Delta Compression"
description: "ASPLOS 2024 · Session 7C · Palantir：面向重删后 Delta 压缩的层次化相似性检测"
tags:
  - "ASPLOS2024"
  - "deduplication"
  - "delta compression"
  - "similarity detection"
---

# Palantir: Hierarchical Similarity Detection for Post-Deduplication Delta Compression

**中文标题：** Palantir：面向重删后 Delta 压缩的层次化相似性检测

**所属 Session：** [Session 7C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Hongming Huang, Peng Wang, Qiang Su, Hong Xu, Chun Jason Xue, André Brinkmann

**来源：** ASPLOS 2024 第 2 卷，pp. 830–845；[DOI](https://doi.org/10.1145/3620665.3640353)

## 英文摘要

Deduplication compresses backup data by identifying and removing duplicate blocks. However, deduplication cannot detect when two blocks are very similar, which opens up opportunities for further data reduction using delta compression. Most existing works find similar blocks by characterizing each block by a set of features and matching similar blocks using coarse-grained super-features. If two blocks share a super-feature, delta compression only needs to store their delta for the new block. Existing delta compression techniques constrain their super-features to find only matching blocks that are likely to be very similar. Palantir introduces hierarchical super-features with different sensitivities to block similarities to find more candidates of similar blocks and increase overall backup compression including deduplication by 7.3% over N-Transform and Odess and 26.5% over Finesse. The overhead of Palantir for storing additional super-features is overcome by exploiting temporal localities of backup streams, and the throughput penalty is within 7.7%. Palantir also introduces a false positive filter to discard matching blocks that are counterproductive for the overall data reduction.

## 中文摘要

重删（Deduplication）通过识别并消除重复块来压缩备份数据。然而，重删无法检测两个块非常相似的情况，这为使用 Delta 压缩进一步减少数据提供了机会。多数现有工作通过用一组特征刻画每个块，并使用粗粒度超特征（super-features）匹配相似块来寻找相似块。如果两个块共享一个超特征，Delta 压缩只需为新块存储其 delta。现有 Delta 压缩技术约束其超特征，以仅找出很可能非常相似的匹配块。Palantir 引入具有不同块相似性敏感度的层次化超特征，以找到更多相似块候选，并将包含重删在内的整体备份压缩率相比 N-Transform 和 Odess 提高 7.3%，相比 Finesse 提高 26.5%。Palantir 存储额外超特征的开销通过利用备份流的时间局部性来抵消，吞吐量损失在 7.7% 以内。Palantir 还引入了一个假阳性过滤器，用于丢弃对整体数据缩减起反作用的匹配块。

## 英文关键词

deduplication ; delta compression ; similarity detection ; super-features ; backup storage

## 中文关键词

重删；Delta 压缩；相似性检测；超特征；备份存储

[返回 Session 7C](index.md) · [ASPLOS 2024 主页](../index.md)