---
title: "DockerSSD: Containerized In-Storage Processing and Hardware Acceleration for Computational SSDs"
description: "HPCA 2024 · Computational SSD"
tags:
  - "HPCA2024"
  - "Computational SSD"
---

# DockerSSD: Containerized In-Storage Processing and Hardware Acceleration for Computational SSDs

**作者：** Donghyun Gouk, Miryeong Kwon, Hanyeoreum Bae, Myoungsoo Jung（KAIST / Panmnesia）

**会议：** HPCA 2024，pp. 379–394；[DOI](https://doi.org/10.1109/HPCA57654.2024.00036)

---

## 中文标题

DockerSSD：面向计算型 SSD 的容器化存储内处理与硬件加速

## 英文摘要

Processing data in storage is an energy-efficient solution to examine massive datasets. However, a general incarnation of such well-known task-offloading model in a real system is unfortunately unsuccessful due to not only poor performance but also many practical challenges, such as limited processing capabilities and high vulnerabilities at the storage-level. We propose DockerSSD, a fully flexible in-storage processing (ISP) model that can run a variety of applications near flash without their source-level modification. Specifically, it enables lightweight OS-level virtualization in modern SSDs, which allows the storage intelligence to be well harmonized with existing computing environment and makes ISP even faster. Instead of developing a vendor-specific ISP to offload, DockerSSD can reuse existing Docker images, create containers as a self-governing execution object in storage, and process data directly where they are in real-time. To this end, we design a new communication method and virtual firmware that operate together to download Docker images and manage their container execution without a change of the existing storage interface and runtime. We further accelerate ISP and reduce the execution latency by automating container-related network and I/O handling data paths over hardware. Our evaluation shows that DockerSSD is 2.0× faster than state-of-the-art ISP models for workloads with a high volume of system calls or file accesses. Moreover, it demonstrates a reduction in power and energy consumption by 1.6× and 2.3× respectively.

## 中文摘要

在存储中处理数据是考察海量数据集的一种高能效方案。然而，这种著名的任务卸载模型在真实系统中的一般化实现却难言成功：不仅性能不佳，还面临诸多实际挑战，例如处理能力受限以及存储层面的高脆弱性。我们提出 DockerSSD——一种完全灵活的存储内处理（ISP）模型，可在不做源码级修改的前提下于闪存附近运行多种应用。具体而言，它在现代 SSD 中实现了轻量级操作系统级虚拟化，使存储智能与现有计算环境良好协调，并让 ISP 更为快速。DockerSSD 无需为卸载开发厂商专用的 ISP，而是可复用既有 Docker 镜像、在存储中把容器创建为自治的执行对象，并实时在原地直接处理数据。为此，我们设计了一种新的通信方法与虚拟固件，二者协同工作，在不改动既有存储接口与运行时的前提下下载 Docker 镜像并管理其容器执行。我们进一步通过硬件自动化容器相关的网络与 I/O 处理数据通路，加速 ISP 并降低执行时延。评估表明，对于系统调用或文件访问量大的工作负载，DockerSSD 比最先进的 ISP 模型快 2.0×；此外，其功耗与能耗分别降低 1.6× 与 2.3×。

## 英文关键词

OS virtualization; storage system; container; in-storage processing; processing-in-memory; near-data processing

## 中文关键词

操作系统虚拟化；存储系统；容器；存储内处理；存内处理；近数据处理

[返回 Session 3A](index.md) · [HPCA 2024 主页](../index.md)
