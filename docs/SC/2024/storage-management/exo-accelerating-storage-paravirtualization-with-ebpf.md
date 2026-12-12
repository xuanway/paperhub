---
title: "EXO: Accelerating Storage Paravirtualization with eBPF"
description: "SC 2024 · Storage Management · EXO：使用 eBPF 加速存储半虚拟化"
tags:
  - "SC2024"
  - "I/O, Storage, Archive"
---

# EXO: Accelerating Storage Paravirtualization with eBPF

**中文标题：** EXO：使用 eBPF 加速存储半虚拟化

**所属 Session：** [Storage Management](index.md) · [SC 2024](../index.md)

**作者：** Shi Qiu, Li Wang, Yiming Zhang

**来源：** SC 2024，pp. 1696–1710；[DOI](https://doi.org/10.1109/SC41406.2024.00112)

## 英文摘要

KVM is the dominant VM hypervisor on Linux, and relies on QEMU to realize the backends of the virtio family of devices such as virtio-blk. However, KVM/QEMU-based paravirtualization prolongs the guest I/O path with multiple context switches. As fast NVMe storage devices have been widely used, the software overhead is becomes non-negligible. This paper presents EXO, an extension of virtio-blk for efficient KVM/QEMU-based storage paravirtualization. The insight is that no matter how complex the QEMU backend’ processing is, to handle a guest I/O request, the host storage stack only needs to know the request’s guest-to-host address mapping. Therefore, we preserve the original slow I/O path of virtio-blk as a fallback, and leverage eBPF to introduce an in-kernel fast path that directly queries the address mapping without switching to the user-space backend processing. Extensive evaluation shows that compared to existing storage paravirtualization solutions, EXO achieves similar or even higher performance.

## 中文摘要

KVM 是 Linux 上主流的虚拟机管理程序，并依赖 QEMU 实现 virtio-blk 等 virtio 系列设备的后端。然而，基于 KVM/QEMU 的半虚拟化会因多次上下文切换而延长客户机 I/O 路径。随着高速 NVMe 存储设备被广泛使用，软件开销变得不可忽视。本文提出 EXO，这是 virtio-blk 的扩展，用于实现高效的基于 KVM/QEMU 的存储半虚拟化。其洞见在于：无论 QEMU 后端的处理多么复杂，为处理客户机 I/O 请求，主机存储栈只需知道该请求的客户机到主机地址映射。因此，我们保留 virtio-blk 原有的慢速 I/O 路径作为回退，并利用 eBPF 引入内核态快速路径，直接查询地址映射而无需切换到用户态后端处理。大量评测表明，与现有存储半虚拟化方案相比，EXO 实现了相当甚至更高的性能。

## 英文关键词

eBPF, Storage Virtualization, Linux Kernel

## 中文关键词

eBPF；存储虚拟化；Linux 内核

[返回 Storage Management](index.md) · [SC 2024 主页](../index.md)
