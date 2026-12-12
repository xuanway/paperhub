---
title: "AERO: Adaptive Erase Operation for Improving Lifetime and Performance of Modern NAND Flash-Based SSDs"
description: "ASPLOS 2024 · Session 9B · AERO：提升现代 NAND 闪存 SSD 寿命与性能的自适应擦除操作"
tags:
  - "ASPLOS2024"
  - "solid state drives (SSDs)"
  - "NAND flash memory"
  - "erase operation"
---

# AERO: Adaptive Erase Operation for Improving Lifetime and Performance of Modern NAND Flash-Based SSDs

**中文标题：** AERO：提升现代 NAND 闪存 SSD 寿命与性能的自适应擦除操作

**所属 Session：** [Session 9B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Sungjun Cho, Beomjun Kim, Hyunuk Cho, Gyeongseob Seo, Onur Mutlu, Myungsuk Kim, Jisung Park

**来源：** ASPLOS 2024 第 3 卷，pp. 101–118；[DOI](https://doi.org/10.1145/3620666.3651341)

## 英文摘要

This work investigates a new erase scheme in NAND flash memory to improve the lifetime and performance of modern solid-state drives (SSDs). In NAND flash memory, an erase operation applies a high voltage (e.g., > 20 V) to flash cells for a long time (e.g., > 3.5 ms), which degrades cell endurance and potentially delays user I/O requests. While a large body of prior work has proposed various techniques to mitigate the negative impact of erase operations, no work has yet investigated how erase latency should be set to fully exploit the potential of NAND flash memory; most existing techniques use a fixed latency for every erase operation which is set to cover the worst-case operating conditions. To address this, we propose AERO (Adaptive ERase Operation), a new erase scheme that dynamically adjusts erase latency to be just long enough for reliably erasing target cells, depending on the cells’ current erase characteristics. AERO accurately predicts such near-optimal erase latency based on the number of fail bits during an erase operation. To maximize its benefits, we further optimize AERO in two aspects. First, at the beginning of an erase operation, AERO attempts to erase the cells for a short time (e.g., 1 ms), which enables AERO to always obtain the number of fail bits necessary to accurately predict the near-optimal erase latency. Second, AERO aggressively yet safely reduces erase latency by leveraging a large reliability margin present in modern SSDs. We demonstrate the feasibility and reliability of AERO using 160 real 3D NAND flash chips, showing that it enhances SSD lifetime over the conventional erase scheme by 43% without change to existing NAND flash chips. Our system-level evaluation using eleven real-world workloads shows that an AERO-enabled SSD reduces read tail latency by 34% on average over a state-of-the-art technique.

## 中文摘要

本工作研究 NAND 闪存中的一种新擦除方案，以提升现代固态盘（SSD）的寿命和性能。在 NAND 闪存中，擦除操作会对闪存单元施加高电压（例如 > 20 V）并持续很长时间（例如 > 3.5 ms），这会降低单元耐久度并可能延迟用户 I/O 请求。尽管大量先前工作已提出各种技术来减轻擦除操作的负面影响，但尚无工作研究应如何设置擦除延迟以充分挖掘 NAND 闪存的潜力；大多数现有技术对每次擦除操作使用固定延迟，该延迟被设置为覆盖最坏工作条件。为解决这一问题，我们提出 AERO（自适应擦除操作），一种新的擦除方案，它根据单元当前的擦除特性动态调整擦除延迟，使之恰好足够可靠地擦除目标单元。AERO 依据擦除操作期间的失效位数准确预测这种近最优擦除延迟。为最大化其收益，我们从两方面进一步优化 AERO。第一，在擦除操作开始时，AERO 尝试对单元进行短时间擦除（例如 1 ms），这使 AERO 总能获得准确预测近最优擦除延迟所需的失效位数。第二，AERO 利用现代 SSD 中存在的大可靠性裕量，积极而安全地降低擦除延迟。我们使用 160 个真实的 3D NAND 闪存芯片证明了 AERO 的可行性与可靠性，表明它能在不改变现有 NAND 闪存芯片的情况下将 SSD 寿命相对于传统擦除方案提升 43%。我们使用十一个真实工作负载的系统级评估表明，启用 AERO 的 SSD 相对于最先进技术平均将读尾延迟降低 34%。

## 英文关键词

solid state drives (SSDs) ; NAND flash memory ; erase operation ; SSD lifetime ; I/O performance

## 中文关键词

固态盘（SSD）；NAND 闪存；擦除操作；SSD 寿命；I/O 性能

[返回 Session 9B](index.md) · [ASPLOS 2024 主页](../index.md)