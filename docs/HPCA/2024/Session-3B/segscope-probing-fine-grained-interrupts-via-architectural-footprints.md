---
title: "SegScope: Probing Fine-grained Interrupts via Architectural Footprints"
description: "HPCA 2024 · Side-Channel & Microarchitecture"
tags:
  - "HPCA2024"
  - "Side-Channel & Microarchitecture"
---

# SegScope: Probing Fine-grained Interrupts via Architectural Footprints

**作者：** Xin Zhang, Zhi Zhang, Qingni Shen, Wenhao Wang（Peking University）；Yansong Gao（University of Western Australia）；Zhuoxi Yang（Information Engineering University / Peking University）；Jiliang Zhang（Hunan University）

**会议：** HPCA 2024，pp. 424–438；[DOI](https://doi.org/10.1109/HPCA57654.2024.00039)

---

## 中文标题

SegScope：借架构足迹探测细粒度中断

## 英文摘要

Interrupts are critical hardware resources for OS kernels to schedule processes. As they are related to system activities, interrupts can be used to mount various side-channel attacks (i.e., monitoring keystrokes, inferring website visits, detecting GPU activities, and fingerprinting processes). Given that all these attacks rely on system file interfaces or architectural timers to probe interrupts, various countermeasures have been proposed to either remove the unprivileged access to the file interfaces or detect/cripple architectural timers.

In this work, we propose SegScope, a new technique that abuses segment protection to provision fine-grained interrupt observations without any timer. As segment protection is widely used on x86, SegScope works across a wide range of Intel- and AMD-based CPUs. Particularly, we observe that while segment protection preserves the confidentiality of high privileged domain, it leaves a footprint via the data segment registers values when an interrupt occurs. With this key observation, SegScope is crafted by capturing the footprints. To show its security implications, we evaluate it in four case studies. First, SegScope has inferred website visits with a respective success rate of 92.4% on Chrome and 87.4% on Tor Browser in default system settings. Second, SegScope successfully extracts the keys from Cloudflare's Interoperable Reusable Cryptographic Library (CIRCL) v1.1. Third, SegScope steals DNN model architectures with an accuracy of over 80%. Last, SegScope effectively reduces the noise of interrupts to improve the performance of other side channels. As an example, SegScope reduces the error rate of Spectral side channel by 56×. Compared with existing timer-based interrupt-probing techniques, SegScope is fine-grained without introducing false-positives. Further, we leverage SegScope to craft a fine-grained timer, as regular timer interrupts as clock edges contain timestamps. Our evaluation shows that it achieves the same level of timing granularity as the high-resolution timer, i.e., rdtsc and rdtscp. We then leverage the timer to break KASLR in about 10 seconds and mount a Flush+Reload based Spectre attack.

## 中文摘要

中断是操作系统内核调度进程的关键硬件资源。由于中断与系统活动相关，可被用于发动多种侧信道攻击（例如监测击键、推断网站访问、探测 GPU 活动以及为进程做指纹识别）。鉴于上述攻击均依赖系统文件接口或架构定时器来探测中断，已有多种对策被提出：要么移除对文件接口的非特权访问，要么检测/削弱架构定时器。

本工作提出 SegScope——一种滥用段保护机制、在不依赖任何定时器的前提下提供细粒度中断观测的新技术。由于段保护在 x86 上被广泛使用，SegScope 适用于广泛的 Intel 与 AMD CPU。特别地，我们观察到：段保护虽维护了高特权域的机密性，但当中断发生时，它会通过数据段寄存器的取值留下足迹。基于这一关键观察，SegScope 通过捕获该足迹实现。为展示其安全影响，我们在四个案例中进行了评估。第一，SegScope 在默认系统设置下推断网站访问，在 Chrome 上成功率达 92.4%，在 Tor Browser 上为 87.4%。第二，SegScope 成功从 Cloudflare 的可互操作可复用密码学库（CIRCL）v1.1 中提取密钥。第三，SegScope 以超过 80% 的准确率窃取 DNN 模型架构。最后，SegScope 有效降低中断噪声，从而提升其他侧信道的性能——例如将 Spectral 侧信道的错误率降低 56×。与现有基于定时器的中断探测技术相比，SegScope 具备细粒度特性且不引入误报。进一步，我们利用 SegScope 构造细粒度定时器，因为作为时钟边沿的常规定时器中断携带时间戳。评估表明它达到与高分辨率定时器（即 rdtsc 与 rdtscp）同等的计时粒度。随后我们利用该定时器在约 10 秒内攻破 KASLR，并发起基于 Flush+Reload 的 Spectre 攻击。

## 英文关键词

side-channel attack; interrupt probing; segment protection; KASLR; Spectre

## 中文关键词

侧信道攻击；中断探测；段保护；KASLR；Spectre

[返回 Session 3B](index.md) · [HPCA 2024 主页](../index.md)
