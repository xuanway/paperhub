---
title: "Expanding Datacenter Capacity with DVFS Boosting: A safe and scalable deployment experience"
description: "ASPLOS 2024 · Session 1C · 通过 DVFS 提升扩展数据中心容量：一次安全且可扩展的部署实践"
tags:
  - "ASPLOS2024"
  - "DVFS boosting"
  - "datacenter capacity"
  - "power capping"
---

# Expanding Datacenter Capacity with DVFS Boosting: A safe and scalable deployment experience

**中文标题：** 通过 DVFS 提升扩展数据中心容量：一次安全且可扩展的部署实践

**所属 Session：** [Session 1C](index.md) · [ASPLOS 2024](../index.md)

**作者：** Leonardo Piga, Iyswarya Narayanan, Aditya Sundarrajan, Matt Skach, Qingyuan Deng, Biswadip Maity, Manoj Chakkaravarthy, Alison Huang, Abhishek Dhanotia, Parth Malani

**来源：** ASPLOS 2024 第 1 卷，pp. 150–165；[DOI](https://doi.org/10.1145/3617232.3624853)

## 英文摘要

COVID-19 pandemic created unexpected demand for our physical infrastructure. We increased our computing supply by growing our infrastructure footprint as well as expanded existing capacity by using various techniques among those DVFS boosting. This paper describes our experience in deploying DVFS boosting to expand capacity. There are several challenges in deploying DVFS boosting at scale. First, frequency scaling incurs additional power demand, which can exacerbate power over-subscription and incur unexpected capacity loss for the services due to power capping. Second, heterogeneity is commonplace in any large scale infrastructure. We need to deal with the service and hardware heterogeneity to determine the optimal setting for each service and hardware type. Third, there exists a long tail of services with scarce resources and support for performance evaluation. Finally and most importantly, we need to ensure that large scale changes to CPU frequency do not risk the reliability of the services and the infrastructure. We present our solution that has overcome the above challenges and has been running in production for over 3 years. It created 12 MW of supply which is equivalent to building and populating half a datacenter in our fleet. In addition to the real world performance of our solution, we also share our key takeaways to improve fleetwide efficiency via DVFS boosting in a safe manner.

## 中文摘要

COVID-19 疫情对我们的物理基础设施造成了意料之外的需求。我们通过扩大基础设施规模来增加计算供给，同时利用多种技术（其中包括 DVFS 提升）扩展既有容量。本文描述了我们将 DVFS 提升用于扩展容量的经验。大规模部署 DVFS 提升存在若干挑战。首先，频率调节会带来额外的功耗需求，这可能加剧功耗超额订阅，并因功耗封顶而使服务遭受意外的容量损失。其次，异构性在任何大规模基础设施中都很常见。我们需要处理服务与硬件的异构性，为每种服务和硬件类型确定最优设置。第三，存在服务长尾，其资源稀缺且缺乏性能评估支持。最后也是最重要的一点，我们必须确保对 CPU 频率的大规模改动不会危及服务和基础设施的可靠性。我们介绍了我们的解决方案，它克服了上述挑战，并已在生产环境中运行超过 3 年。它创造了 12 MW 的供给，相当于在我们机队中建造并填充半个数据中心。除了我们解决方案的真实世界性能之外，我们还分享了通过以安全方式利用 DVFS 提升来提高全机队效率的关键要点。

## 英文关键词

DVFS boosting ; datacenter capacity ; power capping ; frequency scaling ; fleetwide efficiency

## 中文关键词

DVFS 提升；数据中心容量；功耗封顶；频率调节；全机队效率

[返回 Session 1C](index.md) · [ASPLOS 2024 主页](../index.md)