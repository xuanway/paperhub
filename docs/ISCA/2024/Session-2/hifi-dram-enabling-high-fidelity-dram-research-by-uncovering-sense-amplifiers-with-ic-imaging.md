---
title: "HiFi-DRAM: Enabling High-fidelity DRAM Research by Uncovering Sense Amplifiers with IC Imaging"
description: "ISCA 2024 · Session 2 · HiFi-DRAM：借助 IC 成像揭示灵敏放大器，实现高保真的 DRAM 研究"
tags:
  - "ISCA2024"
  - "DRAM"
  - "sense amplifiers"
  - "memory"
---

# HiFi-DRAM: Enabling High-fidelity DRAM Research by Uncovering Sense Amplifiers with IC Imaging

**中文标题：** HiFi-DRAM：借助 IC 成像揭示灵敏放大器，实现高保真的 DRAM 研究

**所属 Session：** [Session 2](index.md) · [ISCA 2024](../index.md)

**作者：** Michele Marazzi, Tristan Sachsenweger, Flavien Solt, Peng Zeng, Kubo Takashi, Maksym Yarema, Kaveh Razavi

**来源：** ISCA 2024，pp. 133–149；[DOI](https://doi.org/10.1109/ISCA59077.2024.00020)

## 英文摘要

DRAM vendors do not disclose the architecture of the sense amplifiers deployed in their chips. Unfortunately, this hinders academic research that focuses on studying or improving DRAM. Without knowing the circuit topology, transistor dimensions, and layout of the sense amplifiers, researchers are forced to rely on best guesses, impairing the fidelity of their studies. We aim to fill this gap between academia and industry for the first time by performing Scanning Electron Microscopy (SEM) with Focused Ion Beam (FIB) on recent commodity DDR4 and DDR5 DRAM chips from the three major vendors. This required us to adequately prepare the samples, identify the sensing area, and align images from the different FIB slices. Using the acquired images, we reverse engineer the circuits, measure transistor dimensions and extract physical layouts of sense amplifiers — all previously unavailable to researchers. Our findings show that the commonly assumed classical sense amplifier topology has been replaced with the more sophisticated offset-cancellation design by two of the three major DRAM vendors. Furthermore, the transistor dimensions of sense amplifiers and their revealed physical layouts are significantly different than what is assumed in existing literature. Given commodity DRAM, our analysis shows that the public DRAM models are up to 9x inaccurate, and existing research has up to 175x error when estimating the impact of the proposed changes. To enable high-fidelity DRAM research in the future, we open source our data, including the reverse engineered circuits and layouts.

## 中文摘要

DRAM 厂商不公开其芯片中所部署的灵敏放大器的架构。遗憾的是，这阻碍了以研究或改进 DRAM 为重点的学术研究。在不知道灵敏放大器的电路拓扑、晶体管尺寸和版图的情况下，研究人员只能依赖最佳猜测，从而损害了其研究的保真度。我们旨在首次填补学术界与工业界之间的这一空白：我们对来自三大厂商的近期商用 DDR4 和 DDR5 DRAM 芯片进行了结合聚焦离子束（FIB）的扫描电子显微镜（SEM）成像。这要求我们妥善制备样品、识别感应区域，并对来自不同 FIB 切片的图像进行对齐。利用所获取的图像，我们对电路进行逆向工程，测量晶体管尺寸并提取灵敏放大器的物理版图——这些信息此前对研究人员都是不可用的。我们的发现表明，三大 DRAM 厂商中有两家已将通常假设的经典灵敏放大器拓扑替换为更复杂的失调消除（offset-cancellation）设计。此外，灵敏放大器的晶体管尺寸及其揭示出的物理版图与现有文献中的假设存在显著差异。针对商用 DRAM，我们的分析表明，公开的 DRAM 模型的偏差最高可达 9 倍，而现有研究在估计所提改动的影响时误差最高可达 175 倍。为支持未来高保真的 DRAM 研究，我们开源了我们的数据，包括逆向工程得到的电路与版图。

## 英文关键词

DRAM; sense amplifiers; memory; circuit; analog; simulation; ltspice; imaging; sem; fib; reverse engineer; overhead; accuracy; DDR4; DDR5; scanning electron microscopy; focused ion beam; HiFi-DRAM; research; errors

## 中文关键词

DRAM；灵敏放大器；存储器；电路；模拟；仿真；LTspice；成像；SEM；FIB；逆向工程；开销；精度；DDR4；DDR5；扫描电子显微镜；聚焦离子束；HiFi-DRAM；研究；误差

[返回 Session 2](index.md) · [ISCA 2024 主页](../index.md)
