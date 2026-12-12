---
title: "On the Limitations of Carbon-Aware Temporal and Spatial Workload Shifting in the Cloud"
description: "EuroSys 2024 · Session J · 论云中碳感知的时间与空间工作负载迁移的局限性"
tags:
  - "EuroSys2024"
  - "Sustainable computing"
  - "carbon-aware workload"
  - "optimizations"
---

# On the Limitations of Carbon-Aware Temporal and Spatial Workload Shifting in the Cloud

**中文标题：** 论云中碳感知的时间与空间工作负载迁移的局限性

**所属 Session：** [Session J](index.md) · [EuroSys 2024](../index.md)

**作者：** Thanathorn Sukprasert, Abel Souza（University of Massachusetts Amherst）；Noman Bashir（Massachusetts Institute of Technology）；David Irwin（University of Massachusetts, Amherst）；Prashant Shenoy（University of Massachusetts Amherst）

**来源：** EuroSys 2024，pp. 924–941；[DOI](https://doi.org/10.1145/3627703.3650079)

## 英文摘要

Cloud platforms have been focusing on reducing their carbon emissions by shifting workloads across time and locations to when and where low-carbon energy is available. Despite the prominence of this idea, prior work has only quantified the potential of spa tiotemporal workload shifting in narrow settings, i.e., for specific workloads in select regions. In particular, there has been limited work on quantifying an upper bound on the ideal and practical benefits of carbon-aware spa tiotemporal workload shifting for a wide range of cloud workloads. To address the problem, we conduct a detailed data-driven analysis to understand the benefits and limitations of carbon-aware spa tiotemporal scheduling for cloud workloads. We utilize carbon intensity data from 123 regions, encompassing most major cloud sites, to analyze two broad classes of workloads--batch and interactive--and their various characteristics, e.g., job duration, deadlines, and SLOs. Our findings show that while spa tiotemporal workload shifting can reduce workloads' carbon emissions, the practical upper bounds of these carbon reductions are currently limited and far from ideal. We also show that simple scheduling policies often yield most of these reductions, with more sophisticated techniques yielding little additional benefit. Notably, we also find that the benefit of carbon-aware workload scheduling relative to carbon-agnostic scheduling will decrease as the energy supply becomes "greener."

## 中文摘要

云平台一直致力于通过将工作负载在时间和地点上迁移到低碳能源可用之时与之地，来减少其碳排放。尽管这一想法十分突出，但此前的工作仅在狭窄的设置中量化了时空工作负载迁移的潜力，即针对特定区域中的特定工作负载。特别是，针对广泛的云工作负载，量化碳感知时空工作负载迁移的理想收益与实际收益的上界的工作仍然有限。为解决这一问题，我们开展了一项详细的数据驱动分析，以理解云工作负载的碳感知时空调度的收益与局限。我们利用来自 123 个区域（涵盖大多数主要云站点）的碳强度数据，分析了两大类工作负载——批处理和交互式——及其各种特征，例如作业时长、截止时间和 SLO。我们的发现表明，虽然时空工作负载迁移可以降低工作负载的碳排放，但这些碳减排的实际上界目前是有限的，并且远未达到理想水平。我们还表明，简单的调度策略往往就能获得这些减排的大部分，而更复杂的技术所带来的额外收益很小。值得注意的是，我们还发现，随着能源供应变得「更绿色」，碳感知工作负载调度相对于碳无关调度所带来的收益将会下降。

## 英文关键词

Sustainable computing; carbon-aware workload; optimizations; carbon footprint; cloud computing

## 中文关键词

可持续计算；碳感知工作负载；优化；碳足迹；云计算

[返回 Session J](index.md) · [EuroSys 2024 主页](../index.md)
