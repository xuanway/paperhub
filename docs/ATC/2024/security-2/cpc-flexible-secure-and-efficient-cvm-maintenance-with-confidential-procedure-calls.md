---
title: "CPC: Flexible, Secure, and Efficient CVM Maintenance with Confidential Procedure Calls"
description: "ATC 2024 · Security 2 · CPC：以机密过程调用实现灵活、安全、高效的 CVM 维护"
tags:
  - "ATC2024"
  - "confidential virtual machine"
  - "CVM maintenance"
  - "live migration"
---

# CPC: Flexible, Secure, and Efficient CVM Maintenance with Confidential Procedure Calls

**中文标题：** CPC：以机密过程调用实现灵活、安全、高效的 CVM 维护

**所属 Session：** [Security 2](index.md) · [ATC 2024](../index.md)

**作者：** Jiahao Chen, Zeyu Mi, Yubin Xia, Haibing Guan, Haibo Chen

**来源：** ATC 2024，pp. 1065–1082；[官方页面](https://www.usenix.org/conference/atc24/presentation/chen-jiahao)

## 英文摘要

Confidential virtual machines (CVMs), while providing strong data privacy for cloud tenants, pose significant challenges to VM maintenance like live migration and snapshotting. Traditional host-based maintenance, while applicable to conventional VMs, is infeasible for CVMs due to the lack of trust in the host and the prevention of mandated intrusive access from the host. State-of-the-art approaches depend on non-trivial modifications to hardware and firmware and thus lead to notable compromises in security and/or performance. Furthermore, such approaches lack flexibility for upgrades and cross-platform compatibility, hindering the popularity of CVMs on the cloud. In this paper, we introduce Confidential Procedure Calls (CPCs), a flexible approach to the efficient and secure execution of CVM maintenance modules from within the guest. We have implemented prototypes on two leading CVM platforms. Our prototype on AMD SEV showcases the high performance of CPCs, with 3× (resource reclamation) or even 138× (live migration) faster than existing approaches. Our prototype on ARM CCA further confirms CPCs' outstanding security and flexibility.

## 中文摘要

机密虚拟机（CVM）在为云租户提供强数据隐私的同时，也给在线迁移和快照等虚拟机维护带来了重大挑战。传统的基于宿主机的维护虽适用于常规虚拟机，但对 CVM 不可行，原因在于无法信任宿主机，且 CVM 阻止了宿主机强制性的侵入式访问。最先进的方法依赖对硬件和固件的非平凡修改，因而在安全性/性能上有明显让步。此外，这类方法缺乏升级的灵活性和跨平台兼容性，阻碍了 CVM 在云上的普及。本文提出机密过程调用（CPC），一种灵活的方法，可在客户机内部高效安全地执行 CVM 维护模块。我们在两个主流 CVM 平台上实现了原型。我们在 AMD SEV 上的原型展示了 CPC 的高性能，比现有方法快 3×（资源回收）乃至 138×（在线迁移）。我们在 ARM CCA 上的原型进一步证实了 CPC 出色的安全性和灵活性。

## 英文关键词

confidential virtual machine ; CVM maintenance ; live migration ; confidential procedure call ; AMD SEV

## 中文关键词

机密虚拟机；CVM 维护；在线迁移；机密过程调用；AMD SEV

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
