---
title: "FlipBit: Approximate Flash Memory for IoT Devices"
description: "HPCA 2024 · IoT/Edge"
tags:
  - "HPCA2024"
  - "IoT/Edge"
---

# FlipBit: Approximate Flash Memory for IoT Devices

**作者：** Alexander Buck, Karthik Ganesan, Natalie Enright Jerger（University of Toronto）

**会议：** HPCA 2024，pp. 876–890；[DOI](https://doi.org/10.1109/HPCA57654.2024.00072)

---

## 中文标题

FlipBit：面向物联网设备的近似闪存

## 英文摘要

IoT devices commonly use flash memory for both data and code storage. Flash memory consumes a significant portion of the overall energy of such devices. This is problematic because IoT devices are energy constrained due to their reliance on batteries or energy harvesting. To save energy, we leverage a unique property of flash memory; write operations take unequal amounts of energy depending on if we are flipping a 1 → 0 versus a 0 → 1. We exploit this asymmetry to reduce energy consumption with FlipBit, a hardware-software approximation approach that limits costly 0 → 1 transitions in flash. Instead of performing an exact write, we write an approximated value that avoids any costly 0 → 1 bit flips. Using FlipBit, we reduce the mean energy used by flash by 68% on video streaming applications while maintaining 42 dB PSNR. On machine learning models, we reduce energy by an average of 39% and up to 71% with only a 1% accuracy loss. Additionally, by reducing the number of program-erase cycles, we increase the flash lifetime by 68%.

## 中文摘要

物联网设备通常使用闪存来存储数据与代码。闪存在这类设备的总能耗中占相当大的比例。这尤为棘手，因为物联网设备依赖电池或能量收集，处于能量受限状态。为节省能量，我们利用闪存的一个独特性质：写操作的能耗并不相等，取决于我们是在做 1 → 0 还是 0 → 1 的翻转。我们利用这一非对称性，以 FlipBit 降低能耗——这是一种软硬件近似方法，限制闪存中代价高昂的 0 → 1 翻转。我们不做精确写入，而是写入一个避免任何昂贵 0 → 1 位翻转的近似值。使用 FlipBit，我们在视频流应用中把闪存的平均能耗降低 68%，同时保持 42 dB 的 PSNR。在机器学习模型上，我们在仅损失 1% 精度的前提下，平均降低 39%、最高降低 71% 的能耗。此外，通过减少编程—擦除循环次数，我们将闪存寿命延长 68%。

## 英文关键词

Approximate Computing; Non-volatile memory; Internet-of-Things

## 中文关键词

近似计算；非易失性存储器；物联网

[返回 Session 7B](index.md) · [HPCA 2024 主页](../index.md)
