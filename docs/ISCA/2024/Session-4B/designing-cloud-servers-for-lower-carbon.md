---
title: "Designing Cloud Servers for Lower Carbon"
description: "ISCA 2024 · Session 4B · 面向更低碳排放的云服务器设计"
tags:
  - "ISCA2024"
  - "Sustainability"
  - "Carbon"
  - "Server Design"
---

# Designing Cloud Servers for Lower Carbon

**中文标题：** 面向更低碳排放的云服务器设计

**所属 Session：** [Session 4B](index.md) · [ISCA 2024](../index.md)

**作者：** Jaylen Wang, Daniel S. Berger, Fiodar Kazhamiaka, Celine Irvene, Chaojie Zhang, Esha Choukse, Kali Frost, Rodrigo Fonseca, Brijesh Warrier, Chetan Bansal, Jonathan Stern, Ricardo Bianchini, Akshitha Sriraman

**来源：** ISCA 2024，pp. 452–470；[DOI](https://doi.org/10.1109/ISCA59077.2024.00041)

## 英文摘要

To mitigate climate change, we must reduce carbon emissions from hyperscale cloud computing. We find that cloud compute servers cause the majority of emissions in a general-purpose cloud. Thus, we motivate designing carbon-efficient compute server SKUs, or GreenSKUs, using recently-available low-carbon server components. To this end, we design and build three GreenSKUs using low-carbon components, such as energy-efficient CPUs, reused old DRAM via CXL, and reused old SSDs. We detail several challenges that limit GreenSKUs' carbon savings at scale and may prevent their adoption by cloud providers. To address these challenges, we develop a novel methodology and associated framework, GSF (GreenSKU Framework), that enables a cloud provider to systematically evaluate a GreenSKU's carbon savings at scale. We implement GSF within Microsoft Azure's production constraints to evaluate our three GreenSKUs' carbon savings. Using GSF, we show that our most carbon-efficient GreenSKU reduces emissions per core by 28% compared to currently-deployed cloud servers. When designing GreenSKUs to meet applications' performance requirements, we reduce emissions by 15%. When incorporating overall data center overheads, our GreenSKU reduces Azure's net cloud emissions by 8%.

## 中文摘要

为缓解气候变化，我们必须减少超大规模云计算产生的碳排放。我们发现，在通用目的云中，云计算服务器造成了大部分排放。因此，我们倡导利用近期可获得的低碳服务器组件来设计碳排放高效的计算服务器 SKU，即 GreenSKU。为此，我们使用低碳组件设计并构建了三种 GreenSKU，包括高能效 CPU、通过 CXL 复用的旧 DRAM，以及复用的旧 SSD。我们详细阐述了若干在大规模场景下限制 GreenSKU 碳减排效果、并可能阻碍云服务商采纳它们的挑战。为应对这些挑战，我们提出一种新颖的方法论及其配套框架 GSF（GreenSKU Framework），使云服务商能够系统性地评估 GreenSKU 在大规模下的碳减排效果。我们在 Microsoft Azure 的生产约束下实现 GSF，以评估三种 GreenSKU 的碳减排效果。借助 GSF，我们表明碳效率最高的 GreenSKU 相比当前部署的云服务器将每核排放降低 28%。当为满足应用的性能需求而设计 GreenSKU 时，我们将排放降低 15%。在计入数据中心整体开销后，我们的 GreenSKU 使 Azure 的云净排放降低 8%。

## 英文关键词

Sustainability; Carbon; Server Design; Cloud Computing; Data Center

## 中文关键词

可持续性；碳排放；服务器设计；云计算；数据中心

[返回 Session 4B](index.md) · [ISCA 2024 主页](../index.md)
