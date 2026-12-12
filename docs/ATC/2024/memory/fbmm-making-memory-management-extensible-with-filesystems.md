---
title: "FBMM: Making Memory Management Extensible With Filesystems"
description: "ATC 2024 · Memory · FBMM：用文件系统让内存管理变得可扩展"
tags:
  - "ATC2024"
  - "memory management"
  - "filesystem"
  - "virtual file system"
---

# FBMM: Making Memory Management Extensible With Filesystems

**中文标题：** FBMM：用文件系统让内存管理变得可扩展

**所属 Session：** [Memory](index.md) · [ATC 2024](../index.md)

**作者：** Bijan Tabatabai, James Sorenson, Michael M. Swift

**来源：** ATC 2024，pp. 785–798；[官方页面](https://www.usenix.org/conference/atc24/presentation/tabatabai)

## 英文摘要

New memory technologies like CXL promise diverse memory configurations such as tiered memory, far memory, and processing in memory. Operating systems must be modified to support these new hardware configurations for applications to make use of them. While many parts of operating systems are extensible, memory management remains monolithic in most systems, making it cumbersome to add support for a diverse set of new memory policies and mechanisms. Rather than creating a whole new extensible interface for memory managers, we propose to instead use the memory management callbacks provided by the Linux virtual file system (VFS) to write memory managers, called memory management filesystems (MFSs). Memory is allocated by creating and mapping a file in an MFS's mount directory and freed by deleting the file. Use of an MFS is transparent to applications. We call this system File Based Memory Management (FBMM). Using FBMM, we created a diverse set of standalone memory managers for tiered memory, contiguous allocations, and memory bandwidth allocation, each comprising 500-1500 lines of code. Unlike current approaches that require custom kernels, with FBMM, an MFS can be compiled separately from the kernel and loaded dynamically when needed. We measure the overhead of using filesystems for memory management and found the overhead to be less than 8% when allocating a single page, and less than 0.1% when allocating as little as 128 pages. MFSs perform competitively with kernel implementations, and sometimes better due to simpler implementations.

## 中文摘要

诸如 CXL 之类的新型内存技术有望带来多样化的内存配置，例如分层内存、远端内存和内存内计算。操作系统必须被修改以支持这些新硬件配置，应用才能加以利用。虽然操作系统的许多部分是具备可扩展性的，但在大多数系统中内存管理仍是单体式的，这使得为多样化的新内存策略与机制添加支持十分笨重。与其为内存管理器创建全新的可扩展接口，我们提出改为使用 Linux 虚拟文件系统（VFS）提供的内存管理回调来编写内存管理器，称为内存管理文件系统（MFS）。内存的分配通过在 MFS 挂载目录中创建并映射一个文件来完成，释放则通过删除该文件完成。MFS 的使用对应用是透明的。我们将该系统称为基于文件的内存管理（FBMM）。使用 FBMM，我们为分层内存、连续分配和内存带宽分配创建了一组多样化的独立内存管理器，每个包含 500-1500 行代码。与需要定制内核的现有方法不同，使用 FBMM 时，MFS 可以与内核分开编译并在需要时动态加载。我们测量了使用文件系统进行内存管理的开销，发现分配单个页面时开销低于 8%，而分配少至 128 个页面时开销低于 0.1%。MFS 的性能可与内核实现相竞争，有时由于实现更简单而表现更好。

## 英文关键词

memory management ; filesystem ; virtual file system ; CXL ; tiered memory

## 中文关键词

内存管理；文件系统；虚拟文件系统；CXL；分层内存

[返回 ATC 2024 主页](../index.md) · [官方日程](https://www.usenix.org/conference/atc24/technical-sessions)
