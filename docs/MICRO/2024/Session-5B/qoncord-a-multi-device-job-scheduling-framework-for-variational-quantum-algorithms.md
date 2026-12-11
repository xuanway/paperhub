---
title: "Qoncord: A Multi-Device Job Scheduling Framework for Variational Quantum Algorithms"
description: "MICRO 2024 · Session 5B · Qoncord：面向变分量子算法的多设备作业调度框架"
tags:
  - "MICRO2024"
  - "Quantum Computing"
  - "Cloud Environment"
  - "Variational Quantum Algorithm"
---

# Qoncord: A Multi-Device Job Scheduling Framework for Variational Quantum Algorithms

**中文标题：** Qoncord：面向变分量子算法的多设备作业调度框架

**所属 Session：** [Session 5B](index.md) · [MICRO 2024](../index.md)

**作者：** Meng Wang, Poulami Das, Prashant J. Nair

**来源：** MICRO 2024，pp. 735–749；[DOI](https://doi.org/10.1109/MICRO61859.2024.00060)

## 英文摘要

Quantum computers face challenges due to limited resources, particularly in cloud environments. Despite these obstacles, Variational Quantum Algorithms (VQAs) are considered promising applications for present-day Noisy Intermediate-Scale Quantum (NISQ) systems. VQAs require multiple optimization iterations to converge on a globally optimal solution. Moreover, these optimizations, known as restarts, need to be repeated from different points to mitigate the impact of noise. Unfortunately, the job scheduling policies for each VQA task in the cloud are heavily unoptimized. Notably, each VQA execution instance is typically scheduled on a single NISQ device. Given the variety of devices in the cloud, users often prefer higher-fidelity devices to ensure higher-quality solutions. However, this preference leads to increased queuing delays and unbalanced resource utilization. We propose Qoncord, an automated job scheduling framework to address these cloud-centric challenges for VQAs. Qoncord leverages the insight that not all training iterations and restarts are equal, Qoncord strategically divides the training process into exploratory and fine-tuning phases. Early exploratory iterations, more resilient to noise, are executed on less busy machines, while fine-tuning occurs on high-fidelity machines. This adaptive approach mitigates the impact of noise, optimizes resource usage, and reduces queuing delays in cloud environments. Qoncord also significantly reduces execution time and minimizes restart overheads by eliminating low-performance iterations. Thus, Qoncord offers similar solutions 17.4× faster. It also provides 13.3% better solutions for the same time budget as the baseline.

## 中文摘要

量子计算因资源有限而面临挑战，在云环境中尤为如此。尽管存在这些障碍，变分量子算法（VQA）仍被视为当今含噪中等规模量子（NISQ）系统上有前景的应用。VQA 需要多次优化迭代才能收敛到全局最优解；此外，这些优化（称为重启，restart）需从不同起点重复执行，以缓解噪声影响。遗憾的是，云中每个 VQA 任务的作业调度策略远远未获优化——典型情况下，每个 VQA 执行实例被调度到单一 NISQ 设备上。鉴于云中设备种类繁多，用户往往偏好高保真度设备以获得更高质量的解，但这种偏好导致排队延迟增加与资源利用不均衡。我们提出 Qoncord——一个自动化作业调度框架，以应对 VQA 面临的这些云环境挑战。Qoncord 基于这样一个洞见：并非所有训练迭代与重启同等重要，因而它将训练过程策略性地划分为探索阶段与微调阶段。对噪声更具韧性的早期探索迭代放在负载较轻的机器上执行，而微调则在高保真度机器上进行。这种自适应方法缓解了噪声影响、优化了资源使用，并减少了云环境中的排队延迟。Qoncord 还通过消除低性能迭代显著缩短执行时间并最小化重启开销。因此，Qoncord 能以快 17.4× 的速度给出相当的解；在与基线相同的时间预算下，其解的质量还高出 13.3%。

## 英文关键词

Quantum Computing; Cloud Environment; Variational Quantum Algorithm

## 中文关键词

量子计算；云环境；变分量子算法

## 代码与研究制品

- 代码仓库：[https://github.com/meng-ubc/Qoncord](https://github.com/meng-ubc/Qoncord)

以上入口来自论文正文或 Artifact 附录。

[返回 Session 5B](index.md) · [MICRO 2024 主页](../index.md)
