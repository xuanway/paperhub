---
title: "GIANTSAN: Efficient Memory Sanitization with Segment Folding"
description: "ASPLOS 2024 · Session 3B · GIANTSAN：基于段折叠的高效内存净化"
tags:
  - "ASPLOS2024"
  - "memory safety sanitizer"
  - "shadow memory"
  - "segment folding"
---

# GIANTSAN: Efficient Memory Sanitization with Segment Folding

**中文标题：** GIANTSAN：基于段折叠的高效内存净化

**所属 Session：** [Session 3B](index.md) · [ASPLOS 2024](../index.md)

**作者：** Hao Ling, Heqing Huang, Chengpeng Wang, Yuandao Cai, Charles Zhang

**来源：** ASPLOS 2024 第 2 卷，pp. 433–449；[DOI](https://doi.org/10.1145/3620665.3640391)

## 英文摘要

Memory safety sanitizers, the sharp weapon for detecting invalid memory operations during execution, employ runtime metadata to model the memory and help find memory errors hidden in the programs. However, location-based methods, the most widely deployed memory sanitization methods thanks to their high compatibility, face the low protection density issue: the number of bytes safeguarded by one metadata is limited. As a result, numerous memory accesses require loading excessive metadata, leading to a high runtime overhead. To address this issue, we propose a new shadow encoding with segment folding to increase the protection density. Specifically, we characterize neighboring bytes with identical metadata by building novel summaries, called folded segments, on those bytes to reduce unnecessary metadata loadings. The new encoding uses less metadata to safeguard large memory regions, speeding up memory sanitization. We implement our designed technique as GiantSan. Our evaluation using the SPEC CPU 2017 benchmark shows that GiantSan outperforms the state-of-the-art methods with 59.10% and 38.52% less runtime overhead than ASan and ASan–, respectively. Moreover, under the same redzone setting, GiantSan detects 463 fewer false negative cases than ASan and ASan– in testing the real-world project PHP.

## 中文摘要

内存安全净化器是检测执行过程中非法内存操作的利器，它使用运行时元数据对内存建模，帮助发现隐藏在程序中的内存错误。然而，基于位置的方法——由于其高兼容性而部署最广的内存净化方法——面临保护密度低的问题：一份元数据所能守护的字节数有限。结果，大量内存访问需要加载过多的元数据，导致很高的运行时开销。为解决该问题，我们提出一种采用段折叠的新影子编码，以提高保护密度。具体而言，我们通过在这些字节上构建称为折叠段的新颖摘要，来刻画元数据相同的相邻字节，从而减少不必要的元数据加载。新的编码使用更少的元数据守护大片内存区域，加速了内存净化。我们将所设计的技术实现为 GiantSan。使用 SPEC CPU 2017 基准的评估表明，GiantSan 的运行时开销分别比 ASan 与 ASan– 低 59.10% 与 38.52%。此外，在相同的 redzone 设置下，在测试真实世界项目 PHP 时，GiantSan 比 ASan 与 ASan– 少出现 463 个漏报案例。

## 英文关键词

memory safety sanitizer ; shadow memory ; segment folding ; runtime overhead ; address sanitizer

## 中文关键词

内存安全净化器；影子内存；段折叠；运行时开销；地址净化器

[返回 Session 3B](index.md) · [ASPLOS 2024 主页](../index.md)