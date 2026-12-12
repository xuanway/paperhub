---
title: "A Probabilistic Approach to Selecting Build Configurations in Package Managers"
description: "SC 2024 · Resource Utilization and Package Management · 包管理器中构建配置选择的概率方法"
tags:
  - "SC2024"
  - "Accelerators"
  - "Artificial Intelligence/Machine Learning"
  - "Codesign"
---

# A Probabilistic Approach to Selecting Build Configurations in Package Managers

**中文标题：** 包管理器中构建配置选择的概率方法

**所属 Session：** [Resource Utilization and Package Management](index.md) · [SC 2024](../index.md)

**作者：** Daniel Nichols, Harshitha Menon, Todd Gamblin, Abhinav Bhatele

**来源：** SC 2024，pp. 1337–1349；[DOI](https://doi.org/10.1109/SC41406.2024.00090)

## 英文摘要

Modern scientific software in high performance computing is often complex, and many parallel applications and libraries depend on several other software or libraries. Developers and users of such complex software often use package managers for building them. Package managers depend on humans to codify package constraints (for dependency and version selection), and the dependency graph of a software package can often become large (hundreds of vertices). In addition, package constraints often become outdated and inconsistent over time since they are maintained by different people for different packages, which is a laborious task. This can result in package builds to fail for certain package configurations. In this paper, we propose a methodology that uses historical build results to assist a package manager in selecting the best versions of package dependencies with an aim to improve the likelihood of a successful build. We utilize a machine learning (ML) model to predict the probability of build outcomes of different configurations of packages in the Spack package manager. When evaluated on common scientific software stacks, this ML model-based approach is able to achieve a 13% higher success rate in building packages than the default version selection mechanism in Spack.

## 中文摘要

高性能计算中的现代科学软件通常十分复杂，许多并行应用和库依赖于其他若干软件或库。此类复杂软件的开发者和用户常常使用包管理器来构建它们。包管理器依赖人工来编纂包的约束（用于依赖和版本选择），而一个软件包的依赖图往往变得很大（数百个顶点）。此外，由于不同的包由不同的人维护，包约束往往随时间而过时且不一致，这是一项费力繁重的工作。这可能导致某些包配置的构建失败。本文提出了一种方法，利用历史构建结果来辅助包管理器选择包依赖的最佳版本，目标是提高构建成功的可能性。我们使用机器学习（ML）模型来预测 Spack 包管理器中不同包配置的构建结果概率。在常见科学软件栈上评估时，这种基于 ML 模型的方法相比 Spack 的默认版本选择机制，能将包的构建成功率提高 13%。

## 英文关键词

package managers, build configuration, version selection, machine learning

## 中文关键词

包管理器；构建配置；版本选择；机器学习

[返回 Resource Utilization and Package Management](index.md) · [SC 2024 主页](../index.md)
