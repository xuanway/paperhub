---
title: "SecPaging: Secure Enclave Paging with Hardware-Enforced Protection against Controlled-Channel Attacks"
description: "DAC 2024 · What's Your Best Side? · SecPaging：以硬件强制防护抵御受控信道攻击的安全飞地分页机制"
tags:
  - "DAC2024"
  - "secure enclave paging"
  - "controlled-channel attacks"
  - "page table entries (PTEs)"
---

# SecPaging: Secure Enclave Paging with Hardware-Enforced Protection against Controlled-Channel Attacks

**中文标题：** SecPaging：以硬件强制防护抵御受控信道攻击的安全飞地分页机制

**所属 Session：** [What's Your Best Side?](index.md) · [DAC 2024](../index.md)

**作者：** Yunkai Bai, Peinan Li, Yubiao Huang, Shiwen Wang, Xingbin Wang, Dan Meng, Rui Hou

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a3；[DOI](https://doi.org/10.1145/3649329.3658241)

## 英文摘要

As a prevalent privacy-preserving technology, Trusted Execution Environment has become widely adopted in numerous commercial processors. Nonetheless, they remain susceptible to various controlled-channel attacks. Untrusted operating systems can deduce enclave secrets by manipulating page tables or observing allocation- or swap-based page faults. In this paper, we propose SecPaging, a novel secure enclave paging mechanism based on hardware-enforced and microcode-supported protection to prevent these attacks. First, enclave PTEs are protected through hardware isolation, preventing privileged attackers from malicious tampering or observations. Second, an Eager-Allocation mechanism is employed to prevent allocation-based controlled-channel attacks. Besides, a Record-Reload mechanism is proposed to prevent swapbased controlled-channel attacks. We simulate SecPaging on real SGX. Experiments demonstrate that controlled channel attacks can be defended with minimal performance overhead.

## 中文摘要

作为一种流行的隐私保护技术，可信执行环境已被众多商用处理器广泛采用。然而，它们仍然容易受到各类受控信道攻击（controlled-channel attack）的影响。不可信的操作系统可以通过操纵页表，或观察基于分配与换出的缺页异常，来推断飞地（enclave）中的机密信息。在本文中，我们提出了 SecPaging，一种新颖的安全飞地分页机制，它基于硬件强制与微码支持的保护来抵御这些攻击。首先，飞地的页表项（PTE）通过硬件隔离得到保护，从而防止特权攻击者进行恶意篡改或观察。其次，采用预分配（Eager-Allocation）机制来防御基于分配的受控信道攻击。此外，我们提出了记录-重载（Record-Reload）机制来防御基于换出的受控信道攻击。我们在真实的 SGX 上对 SecPaging 进行了模拟。实验表明，该方案能够以极小的性能开销抵御受控信道攻击。

## 英文关键词

secure enclave paging ; controlled-channel attacks ; page table entries (PTEs) ; Eager-Allocation ; Record-Reload

## 中文关键词

安全飞地分页；受控信道攻击；页表项（PTE）；预分配机制；记录-重载机制

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
