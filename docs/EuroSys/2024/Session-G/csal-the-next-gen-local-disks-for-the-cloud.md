---
title: "CSAL: the Next-Gen Local Disks for the Cloud"
description: "EuroSys 2024 · Session G · CSAL：面向云的下一代本地盘"
tags:
  - "EuroSys2024"
  - "NAND Flash"
  - "Caching"
  - "Cloud Storage"
---

# CSAL: the Next-Gen Local Disks for the Cloud

**中文标题：** CSAL：面向云的下一代本地盘

**所属 Session：** [Session G](index.md) · [EuroSys 2024](../index.md)

**作者：** Yanbo Zhou, Erci Xu, Li Zhang（Alibaba Group）；Kapil Karkra, Mariusz Barczak, Wayne Gao, Wojciech Malikowski, Mateusz Kozlowski, Łukasz Łasek（Solidigm）；Ruiming Lu, Feng Yang, Lilong Huang, Xiaolu Zhang, Keqiang Niu, Jiaji Zhu, Jiesheng Wu（Alibaba Group）

**来源：** EuroSys 2024，pp. 608–623；[DOI](https://doi.org/10.1145/3627703.3629566)

## 英文摘要

Cloud local disks are attractive for their affordable price and high performance. The recent advancement in CPUs motivates cloud vendors to further multiplex the computing resources to serve more users. Unfortunately, such proposals are constrained by the limited offerings of cloud local disks per server as the underlying storage devices are either large but slow (e.g., HDDs) or fast yet small (e.g., NVMe SSDs). In this paper, we explore the possibility of leveraging high-capacity QLC-based SSDs for cloud local disks. However, the three preliminary unsuccessful attempts indicate that QLC SSDs cannot simply work as drop-in replacement. The root cause is the two levels of write amplification caused by device-level address mapping with Indirection Unit and NAND-level garbage collection. With these lessons learned, we propose CSAL, the next-gen local disks in Alibaba Cloud. CSAL includes a high-performance SSD as write buffers and a large-capacity QLC SSD for persistence. With a two-level Logical to Physical (L2P) address mapping table, CSAL achieves fine-grained (4KB) data accessing and significantly alleviates the two levels ofwrite amplification. Results show that CSAL always prevails with superior performance and can achieve up to 2.22×, 1.82×, and 2.03× speedups against the second-best peers in micro, application, and deployment benchmarking, respectively. As of now, we have deployed CSAL on thousands of servers and made CSAL open-source to the public.

## 中文摘要

云本地盘因其价格低廉且性能出色而颇具吸引力。近期 CPU 的进步促使云厂商进一步复用计算资源，以服务更多用户。然而，此类方案受限于每台服务器所能提供的云本地盘规格，因为底层存储设备要么容量大但速度慢（例如 HDD），要么速度快但容量小（例如 NVMe SSD）。在本文中，我们探索利用基于 QLC 的大容量 SSD 作为云本地盘的可能性。然而，三次初步的不成功尝试表明，QLC SSD 无法简单地作为直接替代品使用。根本原因在于由基于 Indirection Unit 的设备级地址映射和 NAND 级垃圾回收所导致的两级写放大。在吸取这些教训之后，我们提出 CSAL，即阿里云中的下一代本地盘。CSAL 包含一块作为写缓冲的高性能 SSD 以及一块用于持久化的大容量 QLC SSD。借助两级逻辑到物理（L2P）地址映射表，CSAL 实现了细粒度（4KB）的数据访问，并显著缓解了两级写放大。结果表明，CSAL 始终占据优势并具有更优性能，在微基准、应用和部署测试中相对于次优方案分别取得最高 2.22×、1.82× 和 2.03× 的加速。截至目前，我们已在数千台服务器上部署 CSAL，并将 CSAL 开源。

## 英文关键词

NAND Flash; Caching; Cloud Storage

## 中文关键词

NAND 闪存；缓存；云存储

## 代码与研究制品

- 代码仓库：[https://github.com/spdk/spdk](https://github.com/spdk/spdk)

以上入口来自论文正文或 Artifact 附录。

[返回 Session G](index.md) · [EuroSys 2024 主页](../index.md)
