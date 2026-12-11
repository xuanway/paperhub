---
title: "BABOL: A Software-Defined NAND Flash Controller"
description: "MICRO 2024 · Session 10C · BABOL：软件定义的 NAND 闪存控制器"
tags:
  - "MICRO2024"
  - "Storage"
  - "SSD"
  - "Flash Controller"
---

# BABOL: A Software-Defined NAND Flash Controller

**中文标题：** BABOL：软件定义的 NAND 闪存控制器

**所属 Session：** [Session 10C](index.md) · [MICRO 2024](../index.md)

**作者：** Kibin Park, Alberto Lerner, Sangjin Lee, Philippe Bonnet, Yong Ho Song, Philippe Cudré-Mauroux, Jungwook Choi

**来源：** MICRO 2024，pp. 1693–1705；[DOI](https://doi.org/10.1109/MICRO61859.2024.10869629)

## 英文摘要

NAND Flash Storage Controllers are a crucial component of Solid State Drives (SSDs). They provide an abstraction of Flash packages to the SSD firmware by translating high-level operations, such as a Page Program or a Block Erase, into low-level signals. In theory, the Open NAND Flash Interface (ONFI) specification standardizes this interface. In practice, however, every package supports optimized versions of the standard operations as well as non-standard operations. Writing a controller that exploits these optimizations is the only way to obtain competitive performance, but it makes for a highly intricate, error-prone, and non-portable controller development process. Compounding the issue is the fact that new generations of Flash packages are produced yearly, and non-standard optimization techniques are often presented in the literature. Modifying rigid hardware controllers to support these advancements is extremely challenging, making it difficult to rapidly prototype new SSDs and exploit the full potential of Flash memory. To address this, we propose BABOL, a software-defined Flash controller architecture that provides generic hardware building blocks that can be flexibly combined via software to express complex, package-optimized Flash operations. We implemented two flavors of BABOL in an FPGA setting and experimented with several commercial off-the-shelf Flash packages. Our results show that the flexibility that BABOL brings far outweighs the marginal amounts of performance and area it requires. We open source our controller, including its unique software programming environment, which we believe can make SSD controller development more productive for seasoned SSD Architects and make prototyping accessible for newcomers who want to join the field.

## 中文摘要

NAND 闪存存储控制器是固态硬盘（SSD）的关键部件。它通过把页编程（Page Program）、块擦除（Block Erase）等高层操作翻译为底层信号，为 SSD 固件提供对闪存封装的抽象。理论上，开放 NAND 闪存接口（ONFI）规范标准化了这一接口；但在实践中，每个封装都既支持标准操作的优化版本，也支持非标准操作。编写能利用这些优化的控制器，是获得有竞争力性能的唯一途径，但这使控制器开发过程高度繁复、易错且不可移植。更棘手的是，新一代闪存封装每年都在推出，而非标准优化技术也常见于文献。要修改刚性的硬件控制器来支持这些进展极其困难，因而难以快速原型化新的 SSD 并充分挖掘闪存的潜力。为此，我们提出 BABOL——一种软件定义的闪存控制器架构，它提供通用硬件构件，可通过软件灵活组合以表达复杂的、针对封装优化的闪存操作。我们在 FPGA 环境中实现了两种版本的 BABOL，并用多款商用现货闪存封装进行实验。结果表明，BABOL 带来的灵活性远超其所需的少量性能与面积代价。我们开源了该控制器及其独特的软件编程环境，相信这能让资深 SSD 架构师的控制器开发更具生产力，并让希望进入该领域的新手也能开展原型验证。

## 英文关键词

Storage; SSD; Flash Controller

## 中文关键词

存储；固态硬盘；闪存控制器

[返回 Session 10C](index.md) · [MICRO 2024 主页](../index.md)
