---
title: "HAL: Hardware-assisted Load Balancing for Energy-efficient SNIC-Host Cooperative Computing"
description: "ISCA 2024 · Session 6A · HAL：面向高能效 SNIC-主机协同计算的硬件辅助负载均衡"
tags:
  - "ISCA2024"
  - "SmartNIC"
  - "Load Balancing"
  - "Energy Efficiency"
---

# HAL: Hardware-assisted Load Balancing for Energy-efficient SNIC-Host Cooperative Computing

**中文标题：** HAL：面向高能效 SNIC-主机协同计算的硬件辅助负载均衡

**所属 Session：** [Session 6A](index.md) · [ISCA 2024](../index.md)

**作者：** Jinghan Huang, Jiaqi Lou, Srikar Vanavasam, Xinhao Kong, Houxiang Ji, Ipoom Jeong, Danyang Zhuo, Eun Kyung Lee, Nam Sung Kim

**来源：** ISCA 2024，pp. 613–627；[DOI](https://doi.org/10.1109/ISCA59077.2024.00051)

## 英文摘要

A typical SmartNIC (SNIC) integrates a processor comprising Arm CPU and accelerators with a conventional NIC. The processor is designed to energy-efficiently execute network functions frequently used by datacenter applications. With such a processor, the SNIC has promised to notably improve the system-wide energy efficiency of datacenter servers. Nevertheless, the latest trend of integrating accelerators into server CPUs for these functions sparks a question on the SNIC processor's superiority over a host processor (i.e., server CPU with accelerators) in system-wide energy efficiency, especially under given tail latency constraints. Answering this question, we first take an Intel Xeon processor, integrated with various accelerators (e.g., QuickAssist Technology), as a host processor, and then compare it to an NVIDIA BlueField-2 SNIC processor. This uncovers that (1) the host accelerator, coupled with a more powerful memory subsystem, can outperform the SNIC accelerator, and (2) the SNIC processor can improve system-wide energy efficiency only at low packet rates for most functions under tail latency constraints. To provide high system-wide energy efficiency without compromising tail latency at any packet rates, we propose HAL, consisting of a hardware-based load balancer and an intelligent load balancing policy implemented inside the SNIC. When HAL determines that the SNIC processor cannot efficiently process a given function beyond a specific packet rate, it limits the rate of packets to the SNIC processor and lets the host processor handle the excess. We implement a HAL-enabled SNIC with a commodity FPGA and a BlueField-2 SNIC, plug it into a commodity server, and run 10 popular network functions. Our evaluation shows that HAL can improve the system-wide energy efficiency and throughput of the server running these functions by 31% and 10%, respectively, without notably increasing the tail latency.

## 中文摘要

典型的智能网卡（SmartNIC, SNIC）将包含 Arm CPU 与各类加速器的处理器同传统网卡集成在一起。该处理器旨在高能效地执行数据中心应用频繁使用的网络功能（network functions）。借助这样的处理器，SNIC 有望显著提升数据中心服务器的全系统能效（system-wide energy efficiency）。然而，近期将加速器集成到服务器 CPU 中以执行这些功能的趋势，引发了这样一个疑问：在全系统能效方面，SNIC 处理器相对于主机处理器（即带有加速器的服务器 CPU）是否仍具优势，尤其是在给定的尾延迟（tail latency）约束之下。为回答这一问题，我们首先取一颗集成了多种加速器（例如 QuickAssist Technology）的 Intel Xeon 处理器作为主机处理器，然后将其与 NVIDIA BlueField-2 SNIC 处理器进行比较。这一比较揭示出：（1）主机侧的加速器配合更强大的存储子系统（memory subsystem），可以超越 SNIC 加速器；（2）在尾延迟约束下，对于大多数功能而言，SNIC 处理器只能在低数据包速率（packet rate）下提升全系统能效。为了在任意数据包速率下都能在不损害尾延迟的前提下提供较高的全系统能效，我们提出 HAL，它由基于硬件的负载均衡器（load balancer）以及在 SNIC 内部实现的智能负载均衡策略两部分构成。当 HAL 判定 SNIC 处理器在超过某一特定数据包速率后无法高效处理某个给定功能时，它会限制发往 SNIC 处理器的数据包速率，并将超出的部分交由主机处理器处理。我们使用一块商用 FPGA 与一块 BlueField-2 SNIC 实现了支持 HAL 的 SNIC，将其插入一台商用服务器，并运行了 10 个常用的网络功能。我们的评估表明，对于运行这些功能的服务器，HAL 可以分别将全系统能效与吞吐量提升 31% 和 10%，且不会显著增加尾延迟。

## 英文关键词

（原文未给出关键词）

## 中文关键词

智能网卡；网络功能加速；负载均衡；尾延迟；系统级能效

[返回 Session 6A](index.md) · [ISCA 2024 主页](../index.md)
