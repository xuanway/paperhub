---
title: "Lotus: learning-based online thermal and latency variation management for two-stage detectors on edge devices"
description: "DAC 2024 · From Conception to Deployment, a Journey in CPS and IoT Design · Lotus：面向边缘设备两阶段检测器的基于学习的在线温度与延迟波动管理"
tags:
  - "DAC2024"
  - "Two-stage object detectors"
  - "Thermal management"
  - "Latency variation"
---

# Lotus: learning-based online thermal and latency variation management for two-stage detectors on edge devices

**中文标题：** Lotus：面向边缘设备两阶段检测器的基于学习的在线温度与延迟波动管理

**所属 Session：** [From Conception to Deployment, a Journey in CPS and IoT Design](index.md) · [DAC 2024](../index.md)

**作者：** Yifan Gong, Yushu Wu, Pu Zhao, Zheng Zhan, Liangkai Liu, Chao Wu, Xulong Tang, Yanzhi Wang

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a199；[DOI](https://doi.org/10.1145/3649329.3657310)

## 英文摘要

Two-stage object detectors exhibit high accuracy and precise localization, especially for identifying small objects that are favorable for various edge applications. However, the high computation costs associated with two-stage detection methods cause more severe thermal issues on edge devices, incurring dynamic runtime frequency change and thus large inference latency variations. Furthermore, the dynamic number of proposals in different frames leads to various computations over time, resulting in further latency variations. The significant latency variations of detectors on edge devices can harm user experience and waste hardware resources. To avoid thermal throttling and provide stable inference speed, we propose Lotus, a novel framework that is tailored for two-stage detectors to dynamically scale CPU and GPU frequencies jointly in an online manner based on deep reinforcement learning (DRL). To demonstrate the effectiveness of Lotus, we implement it on NVIDIA Jetson Orin Nano and Mi 11 Lite mobile platforms. The results indicate that Lotus can consistently and significantly reduce latency variation, achieve faster inference, and maintain lower CPU and GPU temperatures under various settings. Our code is available at [link].

## 中文摘要

两阶段目标检测器具有高精度与精确定位能力，尤其适合识别各类边缘应用所青睐的小目标。然而，两阶段检测方法所带来的高计算开销会在边缘设备上引发更严重的散热问题，导致运行频率动态变化，从而产生较大的推理延迟波动。此外，不同帧中候选框（proposal）数量的动态变化导致计算量随时间变化，进一步加剧了延迟波动。检测器在边缘设备上的显著延迟波动会损害用户体验并浪费硬件资源。为避免热降频并提供稳定的推理速度，我们提出 Lotus，一个专为两阶段检测器设计的新框架，基于深度强化学习（DRL）以在线方式动态联合调节 CPU 与 GPU 频率。为验证 Lotus 的有效性，我们在 NVIDIA Jetson Orin Nano 和 Mi 11 Lite 移动平台上进行了实现。结果表明，Lotus 能够在各种设置下持续且显著地降低延迟波动、实现更快的推理，并保持更低的 CPU 与 GPU 温度。我们的代码见 [link]。

## 英文关键词

Two-stage object detectors ; Thermal management ; Latency variation ; Deep reinforcement learning ; Edge devices

## 中文关键词

两阶段目标检测器；温度管理；延迟波动；深度强化学习；边缘设备

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
