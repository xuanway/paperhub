---
title: "Towards Exascale Simulations of Nanoelectronic Devices in the GW Approximation"
description: "SC 2024 · HPC for Physics and Material Science · 面向 GW 近似下纳米电子器件的百亿亿次级模拟"
tags:
  - "SC2024"
  - "Accelerators"
  - "Applications and Application Frameworks"
  - "Modeling and Simulation"
---

# Towards Exascale Simulations of Nanoelectronic Devices in the GW Approximation

**中文标题：** 面向 GW 近似下纳米电子器件的百亿亿次级模拟

**所属 Session：** [HPC for Physics and Material Science](index.md) · [SC 2024](../index.md)

**作者：** Leonard Deuschle, Alexander Maeder, Vincent Maillou, Nicolas Vetsch, Anders Winka, Jiang Cao, Alexandros N. Ziogas, Mathieu Luisier

**来源：** SC 2024，pp. 988–1003；[DOI](https://doi.org/10.1109/SC41406.2024.00069)

## 英文摘要

Experimental development of gate-all-around silicon nanowire field-effect transistors (NWFETs), a viable replacement for FinFETs, can be complemented by technology computer-aided design. This requires the availability of advanced device simulators relying on a quantum transport (QT) approach without any empirical parameters as inputs. Concretely, all material properties should be described from first-principles, and the whole physics at play should be accurately modeled, particularly the strong electron-electron interactions occurring in highly confined structures such as NWFETs. To shed light on these many-body effects, we implement them within the self-consistent GW approximation into an ab initio QT solver called QuaTrEx, based on density functional theory and the Non-equilibrium Green’s Function formalism. We then simulate transistors made of up to 10,560 atoms on the LUMI supercomputer’s GPU partition, reaching a parallel efficiency of 74% (60%) in weak (strong) scaling and an overall computational performance of 69.3 Pflop/s in double precision on 1,800 nodes.

## 中文摘要

全环绕栅极硅纳米线场效应晶体管（NWFET）是 FinFET 的可行替代方案，其实验开发可通过技术计算机辅助设计来补充。这要求具备先进的器件模拟器，其依赖于量子输运（QT）方法且无需任何经验参数作为输入。具体而言，所有材料性质都应从第一性原理描述，并且所涉及的全部物理过程都应被精确建模，特别是 NWFET 这类高度受限结构中发生的强电子-电子相互作用。为揭示这些多体效应，我们将其以自洽 GW 近似的形式实现到名为 QuaTrEx 的从头算 QT 求解器中，该求解器基于密度泛函理论和非平衡格林函数形式。随后我们在 LUMI 超级计算机的 GPU 分区上模拟了多达 10,560 个原子的晶体管，在弱（强）扩展下分别达到 74%（60%）的并行效率，并在 1,800 个节点上以双精度达到 69.3 Pflop/s 的整体计算性能。

## 英文关键词

Quantum transport, device simulation, silicon nanowire, GW approximation, exascale computing

## 中文关键词

量子输运；器件模拟；硅纳米线；GW 近似；百亿亿次计算

[返回 HPC for Physics and Material Science](index.md) · [SC 2024 主页](../index.md)
