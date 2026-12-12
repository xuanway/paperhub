---
title: "HydraRPC: RPC in the CXL Era"
description: "ATC 2024 · Operating Systems 1 · HydraRPC：CXL 时代的 RPC"
tags:
  - "ATC2024"
  - "CXL"
  - "remote procedure call (RPC)"
  - "memory sharing"
---

# HydraRPC: RPC in the CXL Era

**中文标题：** HydraRPC：CXL 时代的 RPC

**所属 Session：** [Operating Systems 1](index.md) · [ATC 2024](../index.md)

**作者：** Teng Ma, Zheng Liu, Chengkun Wei, Jialiang Huang, Youwei Zhuo, Haoyu Li, Ning Zhang, Yijin Guan, Dimin Niu, Mingxing Zhang, Tao Ma

**来源：** ATC 2024，pp. 387–396；[官方页面](https://www.usenix.org/conference/atc24/presentation/ma)

## 英文摘要

In this paper, we present HydraRPC, which utilizes CXL HDM for data transmission. By leveraging CXL, HydraRPC can benefit from memory sharing, memory semantics, and high scalability. As a result, expensive network rounds, memory copying, and serialization/deserialization are eliminated. Since CXL.cache protocols are not fully supported, we employ non-cachable sharing to bypass the CPU cache and design a busy-polling free notification mechanism. This ensures efficient data transmission without the need for constant polling. We conducted evaluations of HydraRPC on real CXL hardware, which showcased the potential efficiency of utilizing CXL HDM to build RPC systems.

## 中文摘要

本文提出 HydraRPC，利用 CXL HDM 进行数据传输。借助 CXL，HydraRPC 可受益于内存共享、内存语义与高可扩展性。因此，昂贵的网络往返、内存拷贝以及序列化/反序列化都被消除。由于 CXL.cache 协议尚未被完全支持，我们采用不可缓存的共享方式以绕过 CPU 缓存，并设计了一种免忙轮询（busy-polling free）的通知机制。这确保了高效的数据传输而无需持续轮询。我们在真实的 CXL 硬件上对 HydraRPC 进行了评估，展示了利用 CXL HDM 构建 RPC 系统的潜在效率。

## 英文关键词

CXL ; remote procedure call (RPC) ; memory sharing ; busy-polling free notification ; memory semantics

## 中文关键词

CXL；远程过程调用（RPC）；内存共享；免忙轮询通知；内存语义

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
