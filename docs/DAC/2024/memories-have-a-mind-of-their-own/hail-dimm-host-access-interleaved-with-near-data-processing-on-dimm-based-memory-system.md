---
title: "HAIL-DIMM: Host Access Interleaved with Near-Data Processing on DIMM-based Memory System"
description: "DAC 2024 · Memories Have a Mind of Their Own · HAIL-DIMM：基于 DIMM 的内存系统上主机访问与近数据处理交织"
tags:
  - "DAC2024"
  - "Near-Data Processing"
  - "DIMM-Based Memory System"
  - "Host Access Interleaving"
---

# HAIL-DIMM: Host Access Interleaved with Near-Data Processing on DIMM-based Memory System

**中文标题：** HAIL-DIMM：基于 DIMM 的内存系统上主机访问与近数据处理交织

**所属 Session：** [Memories Have a Mind of Their Own](index.md) · [DAC 2024](../index.md)

**作者：** Minkyu Lee, Sang-Seol Lee, Kyungho Kim, Eunchong Lee, Sung-Joon Jang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a164；[DOI](https://doi.org/10.1145/3649329.3655933)

## 英文摘要

Near-data processing (NDP), a solution to reduce data movement overhead between host and memory, should not interfere with host access to ensure system fairness. We propose a cost-effective and energy-efficient LRDIMM-based NDP architecture (HAIL-DIMM) that can seamlessly interleave NDP and host access and is a drop-in replacement for existing main memory mo dules. The proposed NDP exploits the interleaving capability of the memory controller to interleave NDP and host access naturally. To take advantage of bank interleaving, an atomic operation of the proposed NDP, which consists of data movement and computation, is recognized by the memory controller as a DDR READ/WRITE but by the HAIL-DIMM as NDP based on the request's address. We implement a prototype of the proposed NDP architecture on an FPGA platform as proof of concept. The evaluation results show that the NDP system achieves up to 2.19x speedup in latency and up to 45.4% energy saving for data movement over the baseline system for memory-bound workloads.

## 中文摘要

近数据处理（NDP）是降低主机与内存之间数据搬运开销的一种方案，但它不应干扰主机访问，以确保系统公平性。我们提出一种经济且高能效的基于 LRDIMM 的 NDP 架构（HAIL-DIMM），它能够无缝交织 NDP 与主机访问，并可作为现有主存模块的直接替换品。所提出的 NDP 利用内存控制器的交织能力，自然地交织 NDP 与主机访问。为利用 bank 交织，所提出 NDP 的一个原子操作（由数据搬运与计算组成）被内存控制器识别为 DDR READ/WRITE，而 HAIL-DIMM 则依据请求地址将其识别为 NDP。我们在 FPGA 平台上实现了所提出 NDP 架构的原型，作为概念验证。评估结果表明，对于访存密集型工作负载，该 NDP 系统相较基线系统在延迟上取得高达 2.19x 的加速，并在数据搬运上取得高达 45.4% 的能耗节省。

## 英文关键词

Near-Data Processing ; DIMM-Based Memory System ; Host Access Interleaving ; Bank Interleaving ; FPGA Prototype

## 中文关键词

近数据处理；基于 DIMM 的内存系统；主机访问交织；Bank 交织；FPGA 原型

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
