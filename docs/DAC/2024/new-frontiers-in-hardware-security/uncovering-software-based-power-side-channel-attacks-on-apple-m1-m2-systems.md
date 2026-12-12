---
title: "Uncovering Software-Based Power Side-Channel Attacks on Apple M1/M2 Systems"
description: "DAC 2024 · New Frontiers in Hardware Security · 揭示针对 Apple M1/M2 系统的基于软件的功耗侧信道攻击"
tags:
  - "DAC2024"
  - "software-based power side channel"
  - "Apple M1/M2 silicon"
  - "System Management Controller"
---

# Uncovering Software-Based Power Side-Channel Attacks on Apple M1/M2 Systems

**中文标题：** 揭示针对 Apple M1/M2 系统的基于软件的功耗侧信道攻击

**所属 Session：** [New Frontiers in Hardware Security](index.md) · [DAC 2024](../index.md)

**作者：** Nikhil Chawla, Chen Liu, Abhishek Chakraborty, Igor Chervatyuk, Thais Moreira Hamasaki, Ke Sun, Henrique Kawakami

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a305；[DOI](https://doi.org/10.1145/3649329.3656531)

## 英文摘要

Traditionally, power side-channel analysis requires physical access to the target device, as well as specialized devices to measure the power consumption with enough precision. Recently research has shown that on x86 platforms, on-chip power meter capabilities exposed to a software interface might be used for power side-channel attacks without physical access. In this paper, we show that such software-based power side-channel attack is also applicable on Apple silicon (e.g., M1/M2 platforms), exploiting the System Management Controller (SMC) and its power-related keys, which provides access to the on-chip power meters through a software interface to user space software. We observed data-dependent power consumption reporting from such SMC keys and analyzed the correlations between the power consumption and the processed data. Our work also demonstrated how an unprivileged user mode application successfully recovers bytes from an AES encryption key from a cryptographic service supported by a kernel mode driver in MacOS. We have also studied the feasibility of performing frequency throttling side-channel attack on Apple silicon. Furthermore, we discuss the impact of software-based power side-channels in the industry, possible countermeasures, and the overall implications of software interfaces for modern on-chip power management systems.

## 中文摘要

传统上，功耗侧信道分析需要对目标设备的物理访问，以及使用专用设备以足够精度测量功耗。近期研究表明，在 x86 平台上，暴露给软件接口的片上功耗计能力可被用于在无物理访问的情况下实施功耗侧信道攻击。本文表明，此类基于软件的功耗侧信道攻击同样适用于 Apple 芯片（例如 M1/M2 平台），它们利用系统管理控制器（SMC）及其与功耗相关的键，这些键通过软件接口为用户空间软件提供了对片上功耗计的访问。我们观察到来自此类 SMC 键的数据相关功耗报告，并分析了功耗与所处理数据之间的相关性。我们的工作还演示了一个非特权用户模式应用如何成功从 MacOS 中由内核模式驱动支持的密码服务所使用的一个 AES 加密密钥中恢复字节。我们还研究了在 Apple 芯片上执行频率降频侧信道攻击的可行性。此外，我们讨论了基于软件的功耗侧信道在业界的影响、可能的对策，以及软件接口对现代片上电源管理系统的整体意义。

## 英文关键词

software-based power side channel ; Apple M1/M2 silicon ; System Management Controller ; on-chip power meter ; frequency throttling attack

## 中文关键词

基于软件的功耗侧信道；Apple M1/M2 芯片；系统管理控制器；片上功耗计；频率降频攻击

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
