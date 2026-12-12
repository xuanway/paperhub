---
title: "Finding Correctness Bugs in eBPF Verifier with Structured and Sanitized Program"
description: "EuroSys 2024 · Session H · 利用结构化且净化后的程序发现 eBPF 验证器中的正确性缺陷"
tags:
  - "EuroSys2024"
  - "Testing"
  - "OS Kernel"
  - "eBPF Verifier"
---

# Finding Correctness Bugs in eBPF Verifier with Structured and Sanitized Program

**中文标题：** 利用结构化且净化后的程序发现 eBPF 验证器中的正确性缺陷

**所属 Session：** [Session H](index.md) · [EuroSys 2024](../index.md)

**作者：** Hao Sun, Yiru Xu, Jianzhong Liu, Yuheng Shen（Tsinghua University）；Nan Guan（City University of Hong Kong）；Yu Jiang（Tsinghua University）

**来源：** EuroSys 2024，pp. 689–703；[DOI](https://doi.org/10.1145/3627703.3629562)

## 英文摘要

eBPF is an inspiring technique in Linux that allows user space processes to extend the kernel by dynamically injecting programs. However, it poses security issues, since the untrusted user code is now executed in the kernel space. eBPF utilizes a verifier to validate the safety of the provided programs, thus its correctness is of paramount importance as attackers may exploit vulnerabilities within it to inject malicious programs. Bug-finding tools like kernel fuzzers currently can detect memory bugs in eBPF system calls, but they experience difficulties in finding correctness bugs in the verifier, e.g., incorrect validations that allow the loading of unsafe programs. Because, unlike detecting memory bugs, where sanitizers can capture such errors once observed, automatically uncovering correctness bugs is very difficult, without an effective test oracle that determines if the verifier behaves correctly for given programs. In this paper, we propose an effective approach to automatically detect the verifier's correctness bugs. Our core observation is that since the verifier aims to ensure that eBPF programs donot affect the security of the kernel, any illegal behaviors in verified programs are indicators of correctness bugs in the verifier. Indeed, we can convert the detection of logical errors in the verifier to traditional bug finding in eBPF programs. Based on such insight, we devise two indicators for correctness bugs and propose corresponding sanitation mechanisms to capture them, both of which naturally form an effective test oracle. We implemented our idea in a tool, namely BVF, which generates structured eBPF programs to pass the verifier, and subsequently, it finds correctness bugs by detecting runtime errors in verified programs with the indicators. Experiments show that although the verifier has received extensive scrutiny and has been intensively tested by tools like Syzkaller and Buzzer, BVF still found 11 previously unknown vulnerabilities in eBPF, of which six are correctness bugs of critical severity in the verifier.

## 中文摘要

eBPF 是 Linux 中一项富有启发性的技术，它允许用户空间进程通过动态注入程序来扩展内核。然而这也带来了安全问题，因为不受信任的用户代码如今会在内核空间中执行。eBPF 利用验证器（verifier）来校验所提交程序的安全性，因此验证器的正确性至关重要，攻击者可能会利用其中的漏洞注入恶意程序。内核模糊测试器等缺陷发现工具目前能够检测 eBPF 系统调用中的内存缺陷，但在发现验证器中的正确性缺陷方面遇到了困难，例如错误的校验判定导致不安全的程序被允许加载。这是因为，与检测内存缺陷不同——后者一旦发生，sanitizer 便能捕获这类错误——在缺少一个能够判定验证器针对给定程序是否行为正确的有效测试预言（test oracle）的情况下，自动揭示正确性缺陷是非常困难的。本文提出一种自动检测验证器正确性缺陷的有效方法。我们的核心观察是：既然验证器的目标是确保 eBPF 程序不影响内核的安全，那么任何通过验证的程序中出现的非法行为都是验证器存在正确性缺陷的标志。事实上，我们可以把对验证器中逻辑错误的检测转化为对 eBPF 程序进行传统的缺陷发现。基于这一洞察，我们设计了两种正确性缺陷的指标，并提出相应的净化机制来捕获它们，二者自然构成了一个有效的测试预言。我们将这一想法实现为一个工具 BVF：它生成结构化的 eBPF 程序以通过验证器，随后借助上述指标检测已通过验证的程序中的运行时错误，从而发现正确性缺陷。实验表明，尽管验证器已经受到广泛审查，并被 Syzkaller 和 Buzzer 等工具密集测试，BVF 仍然在 eBPF 中发现了 11 个此前未知的漏洞，其中六个是验证器里严重等级为关键（critical）的正确性缺陷。

## 英文关键词

Testing; OS Kernel; eBPF Verifier

## 中文关键词

测试；操作系统内核；eBPF 验证器

[返回 Session H](index.md) · [EuroSys 2024 主页](../index.md)
