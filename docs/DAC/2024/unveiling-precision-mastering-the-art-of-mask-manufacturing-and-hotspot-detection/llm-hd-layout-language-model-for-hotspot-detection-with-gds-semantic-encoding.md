---
title: "LLM-HD: Layout Language Model for Hotspot Detection with GDS Semantic Encodingwith Info Loss"
description: "DAC 2024 · Unveiling Precision: Mastering the Art of Mask Manufacturing and Hotspot Detection · LLM-HD：面向带信息损失的 GDS 语义编码的热点检测版图语言模型"
tags:
  - "DAC2024"
  - "layout hotspot detection"
  - "GDS semantic encoding"
  - "natural language processing model"
---

# LLM-HD: Layout Language Model for Hotspot Detection with GDS Semantic Encodingwith Info Loss

**中文标题：** LLM-HD：面向带信息损失的 GDS 语义编码的热点检测版图语言模型

**所属 Session：** [Unveiling Precision: Mastering the Art of Mask Manufacturing and Hotspot Detection](index.md) · [DAC 2024](../index.md)

**作者：** Yuyang Chen, Yiwen Wu, Jingya Wang, Tao Wu, Xuming He, Jingyi Yu, Hao Geng

**来源：** DAC 2024（61st ACM/IEEE Design Automation Conference），Article a121；[DOI](https://doi.org/10.1145/3649329.3658479)

## 英文摘要

Layout hotspot detection approaches are challenged by the timeto-market constraint and complex designs under rapid downscaling of technology nodes. Pattern matching and learning-based detectors are proposed as quick detection methods. These layout image-based detectors use images transformed from binary database files of layout like GDSII as their inputs. Italy leads to foreground information (e.g., metal polygons) loss and even distortion when shrinking the image size to fit the approach input. Moreover, plenty of irrelevant background information such as non-polygon pixels is also fed into the model, which hinders the fitting of the model and results in a waste of computational resources. In this work, for the first time, we propose a new layout hotspot detection paradigm, where hotspots are directly detected on binary database files by exploiting a hierarchical GDS semantic representation scheme and a well-designed pre-trained natural language processing (NLP) model. Compared with state-ofthe-art (SOTA) works, the proposed detector achieves better results on both the ICCAD2012 metal layer benchmark and the more challenging ICCAD2020 via layer benchmark, which demonstrates the effectiveness and efficiency.

## 中文摘要

随着技术节点的快速缩小，版图热点检测方法受到上市时间约束和复杂设计的挑战。模式匹配与基于学习的检测器被提出作为快速检测方法。这些基于版图图像的检测器使用由版图二进制数据库文件（如 GDSII）转换而来的图像作为输入。当为适配方法输入而缩小图像尺寸时，这会导致前景信息（例如金属多边形）丢失甚至失真。此外，大量无关的背景信息（如非多边形像素）也被送入模型，这阻碍了模型的拟合并造成计算资源的浪费。在本工作中，我们首次提出一种新的版图热点检测范式，其中通过利用分层的 GDS 语义表示方案和精心设计的预训练自然语言处理（NLP）模型，直接在二进制数据库文件上检测热点。与最先进（SOTA）的工作相比，所提出的检测器在 ICCAD2012 金属层基准和更具挑战性的 ICCAD2020 via 层基准上均取得更好的结果，证明了其有效性与高效性。

## 英文关键词

layout hotspot detection ; GDS semantic encoding ; natural language processing model ; binary database files ; hierarchical representation

## 中文关键词

版图热点检测；GDS 语义编码；自然语言处理模型；二进制数据库文件；分层表示

[返回 DAC 2024 主页](../index.md) · [官方日程](https://61dac.conference-program.com/)
