// 自动生成 by build_questions.py，请勿手改；改题请改 .md 后重跑
window.CHOICE = [
 {
  "id": "4/23-9",
  "board": "板块一　大模型 / LLM",
  "sub": "注意力机制与变体",
  "type": "single",
  "stem": "关于 MHA 与分组查询注意力（GQA）的区别，下列正确的是？",
  "options": [
   [
    "A",
    "GQA 只能用于解码器"
   ],
   [
    "B",
    "MHA 比 GQA 参数量更少"
   ],
   [
    "C",
    "GQA 中每个头有自己的 K/V，MHA 共享"
   ],
   [
    "D",
    "GQA 中多个查询头共享一组 K 和 V"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "GQA 让多个 Q 头共享一组 KV，减小 KV Cache。"
 },
 {
  "id": "4/23-10",
  "board": "板块一　大模型 / LLM",
  "sub": "注意力机制与变体",
  "type": "single",
  "stem": "关于旋转位置编码（RoPE）的表述，正确的是？",
  "options": [
   [
    "A",
    "仅适用于编码器"
   ],
   [
    "B",
    "无法处理超出预训练长度的序列"
   ],
   [
    "C",
    "通过旋转矩阵对 Q、K 变换，使内积蕴含相对位置信息"
   ],
   [
    "D",
    "把绝对位置直接加到词嵌入"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "RoPE 用旋转使 q·k 自然携带相对位置。"
 },
 {
  "id": "4/08-10",
  "board": "板块一　大模型 / LLM",
  "sub": "注意力机制与变体",
  "type": "single",
  "stem": "关于 Transformer 注意力优化方案，正确的是？",
  "options": [
   [
    "A",
    "SWA 限制窗口，因此无法捕获任何超窗依赖"
   ],
   [
    "B",
    "DeepSeek-V3 中 SWA 与全注意力交替，总显存与纯全注意力相同"
   ],
   [
    "C",
    "FlashAttention 通过低秩近似把复杂度降到 O(n)"
   ],
   [
    "D",
    "线性注意力推理时可转为 RNN 递推，生成每个新 token 的计算量与上下文长度无关"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "A 错（可经多层间接传递）、B 错（SWA 省显存）、C 错（FlashAttention 是 IO 优化非低秩）。"
 },
 {
  "id": "3/14-16",
  "board": "板块一　大模型 / LLM",
  "sub": "注意力机制与变体",
  "type": "multi",
  "stem": "**[3/14-16]** 关于注意力的表述，正确的是？",
  "options": [
   [
    "A",
    "并非所有注意力变体都需计算 QKᵀ"
   ],
   [
    "B",
    "MHA 的参数量可能不随头数线性增长"
   ],
   [
    "C",
    "MLA 的训练速度通常快于 MHA"
   ],
   [
    "D",
    "GQA 在推理时可减少 K/V 缓存的内存占用"
   ]
  ],
  "correct": [
   "A",
   "B",
   "D"
  ],
  "answer": "ABD",
  "explain": "总维度固定时 MHA 参数与头数无关；线性注意力不显式算 QKᵀ；MLA 主打省 KV 非提速。"
 },
 {
  "id": "2/04-19",
  "board": "板块一　大模型 / LLM",
  "sub": "注意力机制与变体",
  "type": "multi",
  "stem": "**[2/04-19]** 关于注意力的表述，正确的是？",
  "options": [
   [
    "A",
    "并非所有注意力变体都需计算 QKᵀ"
   ],
   [
    "B",
    "GQA 在推理时可减少 K/V 缓存"
   ],
   [
    "C",
    "MLA 的训练速度通常快于 MHA"
   ],
   [
    "D",
    "MHA 的参数量可能不随头数线性增长"
   ]
  ],
  "correct": [
   "A",
   "B",
   "D"
  ],
  "answer": "ABD",
  "explain": "同上（与 3/14-16 同源换序）。"
 },
 {
  "id": "2/04-8",
  "board": "板块一　大模型 / LLM",
  "sub": "注意力机制与变体",
  "type": "single",
  "stem": "在 Flash-Attention v2 中，将序列并行度从 1 提升到 4，理论上**总**显存占用？",
  "options": [
   [
    "A",
    "降至 1/2"
   ],
   [
    "B",
    "降至 1/4"
   ],
   [
    "C",
    "几乎不变"
   ],
   [
    "D",
    "增加 4 倍"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "序列并行只是把同样的显存摊到 4 卡，单卡降但总量不变。"
 },
 {
  "id": "4/22-4",
  "board": "板块一　大模型 / LLM",
  "sub": "推理优化（KV Cache / 量化 / 并行 / 服务）",
  "type": "single",
  "stem": "张量并行（TP）用于解决单卡放不下单层权重，其切分逻辑是？",
  "options": [
   [
    "A",
    "按优化器状态切分"
   ],
   [
    "B",
    "按网络层深度切分"
   ],
   [
    "C",
    "按批次大小切分"
   ],
   [
    "D",
    "按矩阵运算维度切分，同一层内权重拆到不同 GPU"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "TP 在层内沿矩阵维度切（PP 才按层切）。"
 },
 {
  "id": "4/22-6",
  "board": "板块一　大模型 / LLM",
  "sub": "推理优化（KV Cache / 量化 / 并行 / 服务）",
  "type": "single",
  "stem": "多轮对话推理中，显存已满但仍需生成新 token，通常采用什么策略？",
  "options": [
   [
    "A",
    "将部分 KV Cache swap 到 CPU 或重计算"
   ],
   [
    "B",
    "自动降低模型精度"
   ],
   [
    "C",
    "重启服务器"
   ],
   [
    "D",
    "直接杀进程"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "KV Cache offload / recomputation 是标准做法。"
 },
 {
  "id": "4/22-8",
  "board": "板块一　大模型 / LLM",
  "sub": "推理优化（KV Cache / 量化 / 并行 / 服务）",
  "type": "single",
  "stem": "流水线并行中某些 GPU 等待上游 Stage 而空闲，这种现象称为？",
  "options": [
   [
    "A",
    "Pipeline Bubble"
   ],
   [
    "B",
    "显存碎片"
   ],
   [
    "C",
    "GPU Context Switch"
   ],
   [
    "D",
    "网络拥塞"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "流水线气泡，靠 micro-batch 缓解。"
 },
 {
  "id": "4/22-20",
  "board": "板块一　大模型 / LLM",
  "sub": "推理优化（KV Cache / 量化 / 并行 / 服务）",
  "type": "multi",
  "stem": "**[4/22-20]** vLLM 晚高峰：TTFT 0.9s→2.4s、decode tok/s 不变、平均输入 700→2200、GPU 近满载。本班次可立即执行？",
  "options": [
   [
    "A",
    "对超长输入先走“摘要压缩链路”再送主模型"
   ],
   [
    "B",
    "增大 temperature 到 1.2"
   ],
   [
    "C",
    "把 max_new_tokens 512→1024"
   ],
   [
    "D",
    "开启/优化 prefix cache（固定 system prompt）"
   ]
  ],
  "correct": [
   "A",
   "D"
  ],
  "answer": "AD",
  "explain": "瓶颈在 prefill（输入变长），压缩输入 + prefix cache 直击 TTFT；B/C 与延迟无关甚至更糟。"
 },
 {
  "id": "4/15-1",
  "board": "板块一　大模型 / LLM",
  "sub": "推理优化（KV Cache / 量化 / 并行 / 服务）",
  "type": "single",
  "stem": "标准数据并行（DDP）中，每个 GPU 算完梯度后为保持权重一致，每次迭代结束需执行什么通信？",
  "options": [
   [
    "A",
    "Broadcast"
   ],
   [
    "B",
    "All-Gather"
   ],
   [
    "C",
    "Send/Recv"
   ],
   [
    "D",
    "All-Reduce"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "梯度 All-Reduce 求平均。"
 },
 {
  "id": "4/15-13",
  "board": "板块一　大模型 / LLM",
  "sub": "推理优化（KV Cache / 量化 / 并行 / 服务）",
  "type": "single",
  "stem": "SmoothQuant 大模型量化的核心思想是？",
  "options": [
   [
    "A",
    "将权重 scale 转移到 activation"
   ],
   [
    "B",
    "将 activation scale 转移到权重"
   ],
   [
    "C",
    "减少层数"
   ],
   [
    "D",
    "减少 batch"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "把激活的离群难度迁移到权重，便于 INT8。"
 },
 {
  "id": "4/23-1",
  "board": "板块一　大模型 / LLM",
  "sub": "推理优化（KV Cache / 量化 / 并行 / 服务）",
  "type": "single",
  "stem": "量化中将 FP16 转为 INT8 主要压缩了？",
  "options": [
   [
    "A",
    "注意力头数"
   ],
   [
    "B",
    "模型层数"
   ],
   [
    "C",
    "权重的存储位宽"
   ],
   [
    "D",
    "词表长度"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "量化压的是数值位宽（16→8 bit）。"
 },
 {
  "id": "4/23-8",
  "board": "板块一　大模型 / LLM",
  "sub": "推理优化（KV Cache / 量化 / 并行 / 服务）",
  "type": "single",
  "stem": "以下推理代码较慢的原因/优化？",
  "options": [
   [
    "A",
    "每步重新 tokenize"
   ],
   [
    "B",
    "增大 max_new_tokens"
   ],
   [
    "C",
    "把 argmax 改 topk"
   ],
   [
    "D",
    "使用 past_key_values（KV Cache）避免重复计算历史上下文"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "KV Cache 是自回归推理的关键加速。"
 },
 {
  "id": "4/23-12",
  "board": "板块一　大模型 / LLM",
  "sub": "推理优化（KV Cache / 量化 / 并行 / 服务）",
  "type": "single",
  "stem": "关于推理前向与训练前向的区别，下列**错误**的是？",
  "options": [
   [
    "A",
    "推理仅需输出，训练需保留中间特征反传"
   ],
   [
    "B",
    "推理可复用 KV Cache，训练无需缓存 K/V"
   ],
   [
    "C",
    "推理与训练计算逻辑完全一致，仅输入不同"
   ],
   [
    "D",
    "推理 batch 通常小于训练"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "二者逻辑不同（梯度/激活保存/KV Cache 均有别）。"
 },
 {
  "id": "4/23-16",
  "board": "板块一　大模型 / LLM",
  "sub": "推理优化（KV Cache / 量化 / 并行 / 服务）",
  "type": "multi",
  "stem": "**[4/23-16]** 影响 GPU 内核占用率（occupancy）的因素？",
  "options": [
   [
    "A",
    "线程块共享内存大小"
   ],
   [
    "B",
    "线程块维度"
   ],
   [
    "C",
    "每线程寄存器数量"
   ],
   [
    "D",
    "GPU 核心时钟频率"
   ]
  ],
  "correct": [
   "A",
   "B",
   "C"
  ],
  "answer": "ABC",
  "explain": "occupancy 取决于资源（shared mem/寄存器/block 配置），与时钟频率无关。"
 },
 {
  "id": "4/23-18",
  "board": "板块一　大模型 / LLM",
  "sub": "推理优化（KV Cache / 量化 / 并行 / 服务）",
  "type": "multi",
  "stem": "**[4/23-18]** 配置正确时可实际降低**单 token** 生成延迟的技术？",
  "options": [
   [
    "A",
    "INT8 权重量化 + GPU Tensor Core"
   ],
   [
    "B",
    "KV Cache 避免重复算历史 Attention"
   ],
   [
    "C",
    "增大 Batch + 连续批处理"
   ],
   [
    "D",
    "FlashAttention / FA-2"
   ]
  ],
  "correct": [
   "A",
   "B",
   "D"
  ],
  "answer": "ABD",
  "explain": "C（continuous batching）主要提升吞吐，对单 token 延迟无益甚至略增。⚠️存疑（部分资料把 C 也算入）。"
 },
 {
  "id": "4/08-8",
  "board": "板块一　大模型 / LLM",
  "sub": "推理优化（KV Cache / 量化 / 并行 / 服务）",
  "type": "single",
  "stem": "关于 KV Cache 的量化压缩，下列**错误/有明显缺陷**的是？",
  "options": [
   [
    "A",
    "在线量化，每次访问都重新计算量化参数"
   ],
   [
    "B",
    "INT8/INT4 存储 + 反量化到 FP16 计算"
   ],
   [
    "C",
    "分组量化（per-channel/per-head）平衡精度效率"
   ],
   [
    "D",
    "对 K、V 分别按 token 计算缩放因子动态量化"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "每次重算量化参数开销巨大，得不偿失。"
 },
 {
  "id": "4/08-20",
  "board": "板块一　大模型 / LLM",
  "sub": "推理优化（KV Cache / 量化 / 并行 / 服务）",
  "type": "multi",
  "stem": "**[4/08-20]** 实时生成（≤300ms）、BLEU-4≥0.6、内存≤8GB，FP32 权重 16GB，输入 20 token 生成 60 token，可行动作？",
  "options": [
   [
    "A",
    "关闭 Prefill 仅保留 Decode"
   ],
   [
    "B",
    "启用 KV Cache 滑动窗口控内存"
   ],
   [
    "C",
    "INT8 量化把权重压到 4GB"
   ],
   [
    "D",
    "束搜索 K=3 + Top-P=0.8"
   ]
  ],
  "correct": [
   "B",
   "C"
  ],
  "answer": "BC",
  "explain": "A 错（Prefill 不可省）；D 束搜索增算力、拖慢延迟，与 ≤300ms 冲突。"
 },
 {
  "id": "4/08-16",
  "board": "板块一　大模型 / LLM",
  "sub": "训练范式（RLHF / LoRA / SFT / 预训练）",
  "type": "multi",
  "stem": "**[4/08-16]** 关于训练范式的选择，下列更合理的是？",
  "options": [
   [
    "A",
    "只要做了强化学习就不再需要 SFT"
   ],
   [
    "B",
    "奖励设计不合理可能导致策略偏移或奖励黑客"
   ],
   [
    "C",
    "领域知识不足时可继续预训练/领域预训练"
   ],
   [
    "D",
    "仅靠 SFT 往往难以完全替代基于环境反馈的策略优化"
   ]
  ],
  "correct": [
   "B",
   "C",
   "D"
  ],
  "answer": "BCD",
  "explain": "A 错，SFT 通常是 RLHF 的前置冷启动。"
 },
 {
  "id": "3/14-3",
  "board": "板块一　大模型 / LLM",
  "sub": "训练范式（RLHF / LoRA / SFT / 预训练）",
  "type": "single",
  "stem": "RLHF 中奖励模型的作用，最准确的是？",
  "options": [
   [
    "A",
    "可微分的人类偏好代理，把主观判断转化为可导奖励信号"
   ],
   [
    "B",
    "奖励模型本身是 RL 智能体"
   ],
   [
    "C",
    "学习模仿人类写作风格"
   ],
   [
    "D",
    "直接修改基座权重"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "RM 把人类偏好变成可优化的标量奖励。"
 },
 {
  "id": "3/14-14",
  "board": "板块一　大模型 / LLM",
  "sub": "训练范式（RLHF / LoRA / SFT / 预训练）",
  "type": "single",
  "stem": "RLHF 中 reward model 的训练依赖于？",
  "options": [
   [
    "A",
    "监督数据"
   ],
   [
    "B",
    "蒙特卡洛采样"
   ],
   [
    "C",
    "随机初始化"
   ],
   [
    "D",
    "人类偏好排序"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "用成对/排序偏好数据训练 RM。"
 },
 {
  "id": "3/04-15",
  "board": "板块一　大模型 / LLM",
  "sub": "训练范式（RLHF / LoRA / SFT / 预训练）",
  "type": "single",
  "stem": "RLHF 阶段使用的典型算法是？",
  "options": [
   [
    "A",
    "SFT"
   ],
   [
    "B",
    "最大化人类偏好得分"
   ],
   [
    "C",
    "DQN"
   ],
   [
    "D",
    "PPO"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "RLHF 经典用 PPO（近端策略优化）。"
 },
 {
  "id": "3/04-9",
  "board": "板块一　大模型 / LLM",
  "sub": "训练范式（RLHF / LoRA / SFT / 预训练）",
  "type": "single",
  "stem": "关于预训练的目标，**错误**的是？",
  "options": [
   [
    "A",
    "必须依赖标注数据"
   ],
   [
    "B",
    "主要使用交叉熵损失"
   ],
   [
    "C",
    "通过无监督学习捕捉语言统计规律"
   ],
   [
    "D",
    "需学习上下文表示能力"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "预训练是自监督，不依赖人工标注。"
 },
 {
  "id": "3/04-14",
  "board": "板块一　大模型 / LLM",
  "sub": "训练范式（RLHF / LoRA / SFT / 预训练）",
  "type": "single",
  "stem": "大模型“涌现能力”是指？",
  "options": [
   [
    "A",
    "参数减少后出现的新能力"
   ],
   [
    "B",
    "当模型规模达到某阈值时突然展现的小模型不具备/表现不佳的能力"
   ],
   [
    "C",
    "人工手动添加的功能"
   ],
   [
    "D",
    "特定硬件才能实现的加速"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "规模跨阈值后的能力突现。"
 },
 {
  "id": "3/04-16",
  "board": "板块一　大模型 / LLM",
  "sub": "训练范式（RLHF / LoRA / SFT / 预训练）",
  "type": "multi",
  "stem": "**[3/04-16]** 扩散模型推理中用于一步/少步生成的技术？",
  "options": [
   [
    "A",
    "DDIM inversion"
   ],
   [
    "B",
    "Progressive Distillation"
   ],
   [
    "C",
    "classifier-free guidance"
   ],
   [
    "D",
    "Consistency Models"
   ]
  ],
  "correct": [
   "B",
   "D"
  ],
  "answer": "BD",
  "explain": "蒸馏与一致性模型实现少步；CFG 是引导非加速，DDIM 逆过程用于编辑/重建。⚠️存疑（A/C 视题意）。"
 },
 {
  "id": "1/07-5",
  "board": "板块一　大模型 / LLM",
  "sub": "训练范式（RLHF / LoRA / SFT / 预训练）",
  "type": "single",
  "stem": "大模型训练中 LoRA 的主要作用是？",
  "options": [
   [
    "A",
    "解决推理幻觉"
   ],
   [
    "B",
    "在微调阶段通过低秩矩阵减少要更新的参数量"
   ],
   [
    "C",
    "提升上下文窗口"
   ],
   [
    "D",
    "降低预训练计算成本"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "LoRA 冻结主干、只训低秩增量 ΔW=BA。"
 },
 {
  "id": "1/07-10",
  "board": "板块一　大模型 / LLM",
  "sub": "训练范式（RLHF / LoRA / SFT / 预训练）",
  "type": "single",
  "stem": "LoRA 推理时延几乎不受影响的原因是？",
  "options": [
   [
    "A",
    "权重量化为 INT4"
   ],
   [
    "B",
    "低秩更新 r 很小且与原乘法并行融合"
   ],
   [
    "C",
    "仅训练期生效，推理期丢弃"
   ],
   [
    "D",
    "低秩矩阵可离线编译（合并）入权重"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "推理前可把 BA 合并进 W（W'=W+BA），零额外开销。⚠️（B 亦常被接受）"
 },
 {
  "id": "3/14-1",
  "board": "板块一　大模型 / LLM",
  "sub": "Transformer 架构 / 参数量 / 基础",
  "type": "single",
  "stem": "下列哪个**不是** LLM 的典型特点？",
  "options": [
   [
    "A",
    "主要基于 Transformer 架构"
   ],
   [
    "B",
    "海量数据训练获得通用能力"
   ],
   [
    "C",
    "保证事实的绝对准确性"
   ],
   [
    "D",
    "参数规模数十亿至万亿"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "LLM 会产生幻觉，不保证事实准确。"
 },
 {
  "id": "2/04-11",
  "board": "板块一　大模型 / LLM",
  "sub": "Transformer 架构 / 参数量 / 基础",
  "type": "single",
  "stem": "在 GPT-NeoX、Llama 等用 RMSNorm 取代 LayerNorm 的直接收益主要是？",
  "options": [
   [
    "A",
    "训练中减少一次矩阵乘法"
   ],
   [
    "B",
    "减少参数总量约 10%"
   ],
   [
    "C",
    "去掉均值计算，推理与训练均省一次减法"
   ],
   [
    "D",
    "可用更高学习率"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "RMSNorm 省去减均值/中心化步骤。"
 },
 {
  "id": "2/04-14",
  "board": "板块一　大模型 / LLM",
  "sub": "Transformer 架构 / 参数量 / 基础",
  "type": "single",
  "stem": "关于 GPT、BERT、T5 三者架构，正确的是？",
  "options": [
   [
    "A",
    "GPT enc-only，BERT dec-only，T5 enc-dec"
   ],
   [
    "B",
    "GPT enc-dec，BERT dec-only，T5 enc-only"
   ],
   [
    "C",
    "GPT enc-dec，BERT enc-dec，T5 dec-only"
   ],
   [
    "D",
    "GPT decoder-only，BERT encoder-only，T5 encoder-decoder"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "经典三分：GPT 解码器、BERT 编码器、T5 编解码。"
 },
 {
  "id": "1/07-11",
  "board": "板块一　大模型 / LLM",
  "sub": "Transformer 架构 / 参数量 / 基础",
  "type": "single",
  "stem": "某 12 层 Transformer，hidden=768，MLP 扩展比=4，则每层 MLP 参数量约为？",
  "options": [
   [
    "A",
    "18.88M"
   ],
   [
    "B",
    "9.44M"
   ],
   [
    "C",
    "4.72M"
   ],
   [
    "D",
    "2.36M"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "两个矩阵 768×3072 + 3072×768 = 2×768×3072 ≈ 4.72M。"
 },
 {
  "id": "3/14-19",
  "board": "板块一　大模型 / LLM",
  "sub": "Transformer 架构 / 参数量 / 基础",
  "type": "multi",
  "stem": "**[3/14-19]** 关于 BPE 与 WordPiece 两种子词分词算法，正确的是？",
  "options": [
   [
    "A",
    "BPE 每轮迭代总是合并出现频次最高的符号对"
   ],
   [
    "B",
    "WordPiece 每次合并基于语言模型最大化似然而非简单频次"
   ],
   [
    "C",
    "两者都会把罕见词切分为更频繁的子词单元"
   ],
   [
    "D",
    "相同语料训练，BPE 与 WordPiece 词表一定完全相同"
   ]
  ],
  "correct": [
   "A",
   "B",
   "C"
  ],
  "answer": "ABC",
  "explain": "D 错，两者合并准则不同，词表不会完全一致。"
 },
 {
  "id": "4/22-1",
  "board": "板块一　大模型 / LLM",
  "sub": "RAG / Agent / 多模态 / 评测",
  "type": "single",
  "stem": "运营商把命令行(display interface)、MAC/IP、端口、VLAN、OID 等结构化文本建检索系统，分词/嵌入最优做法？",
  "options": [
   [
    "A",
    "对命令行/IP/MAC/端口加专用词表，按命令块/日志条目切分，用通信领域微调 Embedding"
   ],
   [
    "B",
    "全文小写去符号"
   ],
   [
    "C",
    "固定长度切分 + 通用分词通用 Embedding"
   ],
   [
    "D",
    "只用 BM25 不用 Embedding"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "结构化日志需领域词表 + 语义切分 + 领域 Embedding。"
 },
 {
  "id": "4/22-16",
  "board": "板块一　大模型 / LLM",
  "sub": "RAG / Agent / 多模态 / 评测",
  "type": "multi",
  "stem": "**[4/22-16]** 多模态大模型常见的视觉-语言连接器（Connector）包括？",
  "options": [
   [
    "A",
    "MLP"
   ],
   [
    "B",
    "线性投影"
   ],
   [
    "C",
    "卷积池化层"
   ],
   [
    "D",
    "Q-Former"
   ]
  ],
  "correct": [
   "A",
   "B",
   "D"
  ],
  "answer": "ABD",
  "explain": "LLaVA 用 MLP/线性投影，BLIP-2 用 Q-Former；卷积池化不是连接器范式。"
 },
 {
  "id": "4/15-7",
  "board": "板块一　大模型 / LLM",
  "sub": "RAG / Agent / 多模态 / 评测",
  "type": "single",
  "stem": "RAG 中 query 嵌入 q=[1,2]ᵀ，库中 d₁=[2,1]ᵀ、d₂=[…]（点积召回）。",
  "options": [
   [
    "A",
    "召回 d₁ 得 4"
   ],
   [
    "B",
    "召回 d₂ 得 4"
   ],
   [
    "C",
    "召回 d₂ 得 3"
   ],
   [
    "D",
    "召回 d₁ 得 5"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A（按点积 q·d₁=1×2+2×1=4）",
  "explain": "⚠️存疑：d₂ 坐标被页面截断，按“点积最大者召回”的思路作答，应核对原卷 d₂ 数值。"
 },
 {
  "id": "4/15-10",
  "board": "板块一　大模型 / LLM",
  "sub": "RAG / Agent / 多模态 / 评测",
  "type": "single",
  "stem": "评测长上下文能力、避免模型“猜测/泛化”蒙对，高质量题型设计是？",
  "options": [
   [
    "A",
    "在长文埋入多个相似实体/数值，要求定位并跨段整合（needle / multi-hop）"
   ],
   [
    "B",
    "问“这段大意是什么”"
   ],
   [
    "C",
    "把短文重复 10 遍凑长"
   ],
   [
    "D",
    "测能输出多少 token"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "大海捞针 + 多跳整合才能真正考查长上下文。"
 },
 {
  "id": "4/23-7",
  "board": "板块一　大模型 / LLM",
  "sub": "RAG / Agent / 多模态 / 评测",
  "type": "single",
  "stem": "关于 Pass@k（代码生成）中 “k” 的含义，正确的是？",
  "options": [
   [
    "A",
    "k 道题平均正确率"
   ],
   [
    "B",
    "从 k 个模型选最强"
   ],
   [
    "C",
    "生成时把 top_k 设为 k"
   ],
   [
    "D",
    "对同一题生成 n 个候选（n≥k），随机抽 k 个，至少一个通过即成功"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "Pass@k 衡量“抽 k 个里至少一个对”的概率。"
 },
 {
  "id": "4/23-17",
  "board": "板块一　大模型 / LLM",
  "sub": "RAG / Agent / 多模态 / 评测",
  "type": "multi",
  "stem": "**[4/23-17]** 多 Agent 协作（主 Agent 分解分发子任务），设计/优化中正确的是？",
  "options": [
   [
    "A",
    "子任务独立可并行时吞吐≈n 倍，有依赖链则受关键路径串行限制"
   ],
   [
    "B",
    "分解时应考虑子任务间数据依赖"
   ],
   [
    "C",
    "某子任务失败时可按重要性决定重试或终止"
   ],
   [
    "D",
    "为减通信，即使有依赖也尽量全并行"
   ]
  ],
  "correct": [
   "A",
   "B",
   "C"
  ],
  "answer": "ABC",
  "explain": "D 错，破坏依赖会得错误结果。"
 },
 {
  "id": "4/08-13",
  "board": "板块一　大模型 / LLM",
  "sub": "RAG / Agent / 多模态 / 评测",
  "type": "single",
  "stem": "生成式解码中温度参数（Temperature）对 logits 缩放，正确的是？",
  "options": [
   [
    "A",
    "温度=1 时 softmax 输出随机"
   ],
   [
    "B",
    "温度调节 logits 缩放，影响概率分布"
   ],
   [
    "C",
    "温度越低越随机"
   ],
   [
    "D",
    "温度越高越确定"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "温度低→更确定（尖锐），温度高→更随机（平滑）。"
 },
 {
  "id": "4/08-14",
  "board": "板块一　大模型 / LLM",
  "sub": "RAG / Agent / 多模态 / 评测",
  "type": "single",
  "stem": "设计端侧后台 AI 任务调度，需综合考虑的约束（最具端侧特性）是？",
  "options": [
   [
    "A",
    "用户地理位置"
   ],
   [
    "B",
    "设备网络连接状态"
   ],
   [
    "C",
    "系统存储空间"
   ],
   [
    "D",
    "设备温度 / 热预算"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "端侧调度的特有强约束是功耗与热预算。⚠️（题问“综合考虑”，实际多项相关，热预算最具代表性）"
 },
 {
  "id": "2/04-5",
  "board": "板块一　大模型 / LLM",
  "sub": "RAG / Agent / 多模态 / 评测",
  "type": "single",
  "stem": "Agent 通过调用 API 完成任务并采用 ReAct 框架，其核心机制是？",
  "options": [
   [
    "A",
    "依赖外部反馈调整行为"
   ],
   [
    "B",
    "先思考可能结果再决定行动"
   ],
   [
    "C",
    "先执行动作再思考后果"
   ],
   [
    "D",
    "同时（交替）思考与行动，以达最佳效果"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "ReAct = Reasoning + Acting 交替进行。"
 },
 {
  "id": "1/07-14",
  "board": "板块一　大模型 / LLM",
  "sub": "RAG / Agent / 多模态 / 评测",
  "type": "single",
  "stem": "多模态对齐采用对比学习时，损失可选？",
  "options": [
   [
    "A",
    "log( exp(sim(Vᵢ,Tᵢ)) / Σⱼ exp(sim(Vᵢ,Tⱼ)) )"
   ],
   [
    "B",
    "CrossEntropy(Vᵢ,Tⱼ)"
   ],
   [
    "C",
    "KL(Vᵢ‖Tⱼ)"
   ],
   [
    "D",
    "MSE(Vᵢ,Tⱼ)"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "即 InfoNCE/对比损失（CLIP 同款）。"
 },
 {
  "id": "3/04-1",
  "board": "板块二　深度学习基础",
  "sub": "Transformer 与注意力基础",
  "type": "single",
  "stem": "Transformer 模型的核心机制是？",
  "options": [
   [
    "A",
    "线性回归"
   ],
   [
    "B",
    "卷积神经网络"
   ],
   [
    "C",
    "循环神经网络"
   ],
   [
    "D",
    "自注意力机制"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "Self-Attention 是 Transformer 的基石。"
 },
 {
  "id": "4/23-3",
  "board": "板块二　深度学习基础",
  "sub": "Transformer 与注意力基础",
  "type": "single",
  "stem": "在原始 Transformer 的多头注意力中，多个头间的输出如何结合？",
  "options": [
   [
    "A",
    "取最大值"
   ],
   [
    "B",
    "拼接后经过线性变换"
   ],
   [
    "C",
    "逐元素相加"
   ],
   [
    "D",
    "取平均"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "各头输出 concat 后乘输出投影 W_O。"
 },
 {
  "id": "4/23-4",
  "board": "板块二　深度学习基础",
  "sub": "Transformer 与注意力基础",
  "type": "single",
  "stem": "关于多头注意力（MHA）的表述，哪一项正确？",
  "options": [
   [
    "A",
    "多头共享相同 Q/K/V 权重"
   ],
   [
    "B",
    "每个头独立学习不同线性投影，最后拼接"
   ],
   [
    "C",
    "头数越多推理一定越快"
   ],
   [
    "D",
    "每个头关注同一局部特征"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "多头 = 不同子空间独立投影 + 拼接。"
 },
 {
  "id": "4/22-14",
  "board": "板块二　深度学习基础",
  "sub": "Transformer 与注意力基础",
  "type": "single",
  "stem": "Transformer 的编码器-解码器（交叉）注意力中，Query 来自哪里？",
  "options": [
   [
    "A",
    "输入序列"
   ],
   [
    "B",
    "解码器的上一层输出"
   ],
   [
    "C",
    "位置编码"
   ],
   [
    "D",
    "编码器的输出"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "交叉注意力 Q 来自解码器，K/V 来自编码器输出。"
 },
 {
  "id": "2/04-2",
  "board": "板块二　深度学习基础",
  "sub": "Transformer 与注意力基础",
  "type": "single",
  "stem": "标准 Transformer Block 中 MHA 与 FFN 处理信息方式，最准确的是？",
  "options": [
   [
    "A",
    "两者都独立处理每个位置，不做位置间交换"
   ],
   [
    "B",
    "FFN 在不同位置间混合信息，MHA 对每个位置独立变换"
   ],
   [
    "C",
    "MHA 在不同位置间混合信息，FFN 对每个位置独立非线性变换"
   ],
   [
    "D",
    "两者都在位置间交换信息"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "Attention 跨位置混合，FFN 逐位置（point-wise）变换。"
 },
 {
  "id": "2/04-3",
  "board": "板块二　深度学习基础",
  "sub": "Transformer 与注意力基础",
  "type": "single",
  "stem": "Transformer Encoder 中显式注入序列位置信息的模块是？",
  "options": [
   [
    "A",
    "Feed-Forward Network"
   ],
   [
    "B",
    "Positional Embedding"
   ],
   [
    "C",
    "Self-Attention"
   ],
   [
    "D",
    "Layer Normalization"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "自注意力本身无序，需位置编码。"
 },
 {
  "id": "2/04-9",
  "board": "板块二　深度学习基础",
  "sub": "Transformer 与注意力基础",
  "type": "single",
  "stem": "下面关于 Transformer 结构描述**不正确**的是？",
  "options": [
   [
    "A",
    "编码器和解码器都由多层自注意力 + 前馈层组成"
   ],
   [
    "B",
    "编码器把源句编码为向量序列"
   ],
   [
    "C",
    "位置编码的主要作用是解决 RNN 的梯度消失问题"
   ],
   [
    "D",
    "解码器将向量翻译生成目标语言"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "Transformer 无 RNN，位置编码用于注入位置信息。"
 },
 {
  "id": "3/14-20",
  "board": "板块二　深度学习基础",
  "sub": "Transformer 与注意力基础",
  "type": "single",
  "stem": "关于 Causal Mask 的作用，正确的是？",
  "options": [
   [
    "A",
    "防止解码器在训练时看到未来信息"
   ],
   [
    "B",
    "是一个上三角为负无穷的矩阵"
   ],
   [
    "C",
    "用于编码器自注意力以增强局部性"
   ],
   [
    "D",
    "仅适用于文本生成任务"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "因果掩码保证自回归“只看过去”。"
 },
 {
  "id": "3/04-17",
  "board": "板块二　深度学习基础",
  "sub": "Transformer 与注意力基础",
  "type": "multi",
  "stem": "**[3/04-17]** 关于标准 Transformer 基础运算的结论，正确的是？",
  "options": [
   [
    "A",
    "softmax 先减最大值再算 exp，数学上等价且防溢出"
   ],
   [
    "B",
    "LayerNorm 的 γ、β 主要作用是严格维持归一化后为标准正态分布"
   ],
   [
    "C",
    "子词词表大小 V 直接决定嵌入层参数量（64000×512）"
   ],
   [
    "D",
    "N≫d_model 时 N² 注意力成主瓶颈；N 较小时 FFN 计算量占主导"
   ]
  ],
  "correct": [
   "A",
   "C",
   "D"
  ],
  "answer": "ACD",
  "explain": "B 错，γ/β 是仿射变换、允许偏离标准正态。"
 },
 {
  "id": "1/07-8",
  "board": "板块二　深度学习基础",
  "sub": "Transformer 与注意力基础",
  "type": "single",
  "stem": "Transformer 位置编码的主要作用？",
  "options": [
   [
    "A",
    "增强非线性"
   ],
   [
    "B",
    "提供序列位置信息"
   ],
   [
    "C",
    "提升并行带宽"
   ],
   [
    "D",
    "降低计算量"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "同 2/04-3。"
 },
 {
  "id": "4/15-4",
  "board": "板块二　深度学习基础",
  "sub": "激活函数与归一化",
  "type": "single",
  "stem": "输入向量 [4,4,4] 经标准 Softmax 处理后输出是？",
  "options": [
   [
    "A",
    "[1,1,1]"
   ],
   [
    "B",
    "[0.5,0.5,0.5]"
   ],
   [
    "C",
    "[0,0,1]"
   ],
   [
    "D",
    "[1/3,1/3,1/3]"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "相等 logits → 均匀分布。"
 },
 {
  "id": "2/04-6",
  "board": "板块二　深度学习基础",
  "sub": "激活函数与归一化",
  "type": "single",
  "stem": "分类任务中 Softmax 函数的作用是？",
  "options": [
   [
    "A",
    "映射到 [-1,1] 激活"
   ],
   [
    "B",
    "转换为对数概率用于交叉熵"
   ],
   [
    "C",
    "限制输出防梯度爆炸"
   ],
   [
    "D",
    "将输入映射到 [0,1] 表示概率分布"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "Softmax 输出归一化概率分布。"
 },
 {
  "id": "4/23-11",
  "board": "板块二　深度学习基础",
  "sub": "激活函数与归一化",
  "type": "single",
  "stem": "图像分类 CNN，隐藏层兼顾效率与缓解梯度消失、输出层多分类，激活搭配最合理？",
  "options": [
   [
    "A",
    "隐藏层 ReLU，输出层 Softmax"
   ],
   [
    "B",
    "隐藏 Sigmoid，输出 ReLU"
   ],
   [
    "C",
    "隐藏 Tanh，输出 Sigmoid"
   ],
   [
    "D",
    "隐藏 Softmax，输出 Tanh"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "ReLU 缓解梯度消失，Softmax 做多分类输出。"
 },
 {
  "id": "3/04-13",
  "board": "板块二　深度学习基础",
  "sub": "激活函数与归一化",
  "type": "single",
  "stem": "输入 a=[0,1,2,3] 经 ReLU 后输出？",
  "options": [
   [
    "A",
    "[0,1,2,3]"
   ],
   [
    "B",
    "…"
   ],
   [
    "C",
    "…"
   ],
   [
    "D",
    "[0,-1,2,0]"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "ReLU(x)=max(0,x)，非负不变。"
 },
 {
  "id": "4/08-6",
  "board": "板块二　深度学习基础",
  "sub": "激活函数与归一化",
  "type": "single",
  "stem": "以下关于 Layer Normalization（LN）**错误**的是？",
  "options": [
   [
    "A",
    "按位置不同可分 Pre-LN 与 Post-LN"
   ],
   [
    "B",
    "与 RMSNorm 相比，LN 的主要区别在于去掉了减均值的部分"
   ],
   [
    "C",
    "LN 先算每样本均值方差再归一化，最后缩放加偏置"
   ],
   [
    "D",
    "LN 可在一定程度上缓解梯度消失/爆炸"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "说反了：是 RMSNorm 去掉了减均值，LN 保留中心化。"
 },
 {
  "id": "4/08-7",
  "board": "板块二　深度学习基础",
  "sub": "优化器与训练技巧",
  "type": "single",
  "stem": "损失曲面呈狭长山谷（一方向曲率大、另一方向小），SGD 容易出现？",
  "options": [
   [
    "A",
    "梯度爆炸"
   ],
   [
    "B",
    "快速收敛"
   ],
   [
    "C",
    "梯度消失"
   ],
   [
    "D",
    "震荡，收敛缓慢"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "病态条件数下 SGD 来回震荡，需动量/自适应。"
 },
 {
  "id": "4/15-17",
  "board": "板块二　深度学习基础",
  "sub": "优化器与训练技巧",
  "type": "multi",
  "stem": "**[4/15-17]** 属于“自适应学习率（按参数/维度自适应缩放）”的优化器？",
  "options": [
   [
    "A",
    "SGD"
   ],
   [
    "B",
    "Adam"
   ],
   [
    "C",
    "AdamW"
   ],
   [
    "D",
    "RMSprop"
   ]
  ],
  "correct": [
   "B",
   "C",
   "D"
  ],
  "answer": "BCD",
  "explain": "SGD 全局同一学习率，非自适应。"
 },
 {
  "id": "4/08-18",
  "board": "板块二　深度学习基础",
  "sub": "优化器与训练技巧",
  "type": "multi",
  "stem": "**[4/08-18]** Transformer 训练中用于稳定训练或加速收敛的技术？",
  "options": [
   [
    "A",
    "学习率预热"
   ],
   [
    "B",
    "梯度裁剪"
   ],
   [
    "C",
    "残差连接"
   ],
   [
    "D",
    "层归一化"
   ]
  ],
  "correct": [
   "A",
   "B",
   "C",
   "D"
  ],
  "answer": "ABCD",
  "explain": "四者皆是 Transformer 稳定训练标配。"
 },
 {
  "id": "1/07-18",
  "board": "板块二　深度学习基础",
  "sub": "优化器与训练技巧",
  "type": "multi",
  "stem": "**[1/07-18]** 关于 LLM 优化器，成立/广泛认可的是？",
  "options": [
   [
    "A",
    "Adam 的偏差校正有助于早期收敛"
   ],
   [
    "B",
    "峡谷地形中 Adam/RMSprop 自适应学习率抑制振荡"
   ],
   [
    "C",
    "梯度长期稀疏时 Adam/RMSprop 有效学习率更稳健"
   ],
   [
    "D",
    "自适应优化器维护二阶动量，显著增加状态内存"
   ]
  ],
  "correct": [
   "A",
   "B",
   "C",
   "D"
  ],
  "answer": "ABCD",
  "explain": "均为公认结论。"
 },
 {
  "id": "1/07-20",
  "board": "板块二　深度学习基础",
  "sub": "优化器与训练技巧",
  "type": "multi",
  "stem": "**[1/07-20]** 关于优化算法的阶数，说法正确的是？",
  "options": [
   [
    "A",
    "L-BFGS 是二阶方法"
   ],
   [
    "B",
    "Momentum 是二阶方法"
   ],
   [
    "C",
    "Adam 是一阶方法"
   ],
   [
    "D",
    "AdaGrad 是一阶方法"
   ],
   [
    "E",
    "AdamW 是一阶方法"
   ]
  ],
  "correct": [
   "A",
   "C",
   "D",
   "E"
  ],
  "answer": "ACDE",
  "explain": "Momentum 仍是一阶（仅累积一阶梯度）。"
 },
 {
  "id": "4/22-7",
  "board": "板块二　深度学习基础",
  "sub": "CNN",
  "type": "single",
  "stem": "部署阶段把 Conv 与 BN 融合（Folding），下列正确的是？",
  "options": [
   [
    "A",
    "为让 BN 梯度更快反传到 Conv，加速推理"
   ],
   [
    "B",
    "纯代数等价变换，编译期把 BN 的缩放/偏移吸收进 Conv 权重与偏置，运行时无 BN 开销"
   ],
   [
    "C",
    "运行时把 BN 均值方差传入 Conv 算子并行计算"
   ],
   [
    "D",
    "会轻微改变输出精度且无法用 Tensor Core"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "Conv-BN 折叠是离线等价合并，零运行时开销。"
 },
 {
  "id": "4/23-2",
  "board": "板块二　深度学习基础",
  "sub": "CNN",
  "type": "single",
  "stem": "输入 224×224×3，卷积核 96 个 11×11，步长 4，padding=0，输出特征图大小与深度？",
  "options": [
   [
    "A",
    "55×55×96"
   ],
   [
    "B",
    "57×57×96"
   ],
   [
    "C",
    "56×56×96"
   ],
   [
    "D",
    "54×54×96"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "⌊(224−11)/4⌋+1 = 54，深度=核数 96。"
 },
 {
  "id": "4/08-19",
  "board": "板块二　深度学习基础",
  "sub": "CNN",
  "type": "multi",
  "stem": "**[4/08-19]** CNN 卷积操作的特性包括？",
  "options": [
   [
    "A",
    "核大小与通道固定时，参数量随输入空间尺寸线性增长"
   ],
   [
    "B",
    "通过局部感受野连接，显著减少参数"
   ],
   [
    "C",
    "卷积本身保证对任意平移严格不变，无需池化或增强"
   ],
   [
    "D",
    "同一核在不同位置复用，反传时梯度需累加"
   ]
  ],
  "correct": [
   "B",
   "D"
  ],
  "answer": "BD",
  "explain": "A 错（卷积参数与空间尺寸无关）；C 错（是平移等变，非严格不变）。"
 },
 {
  "id": "2/04-15",
  "board": "板块二　深度学习基础",
  "sub": "CNN",
  "type": "single",
  "stem": "10 层 CNN，16GB GPU 半小时训完，单数据推理时延 3s。在第 5、6 层增加 Dropout 后，测试时单数据推理时延？",
  "options": [
   [
    "A",
    "时间随机无法估计"
   ],
   [
    "B",
    "小于 3s"
   ],
   [
    "C",
    "大于 3s"
   ],
   [
    "D",
    "仍是 3s"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "Dropout 推理时关闭（等价恒等），不增加时延。"
 },
 {
  "id": "4/22-11",
  "board": "板块二　深度学习基础",
  "sub": "反向传播 / 混合精度 / 框架 / 网络结构",
  "type": "single",
  "stem": "PyTorch 中执行优化器一步更新的函数是？",
  "options": [
   [
    "A",
    "optimizer.zero_grad()"
   ],
   [
    "B",
    "optimizer.backward()"
   ],
   [
    "C",
    "optimizer.step()"
   ],
   [
    "D",
    "optimizer.update()"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "step() 按梯度更新参数。"
 },
 {
  "id": "4/22-19",
  "board": "板块二　深度学习基础",
  "sub": "反向传播 / 混合精度 / 框架 / 网络结构",
  "type": "multi",
  "stem": "**[4/22-19]** 关于反向传播计算效率，正确的是？",
  "options": [
   [
    "A",
    "反传计算量约为前向的 2 倍"
   ],
   [
    "B",
    "符号微分与数值微分是两种体系，训练时只能用其一"
   ],
   [
    "C",
    "反传需存储所有中间层激活，因此显存消耗大"
   ],
   [
    "D",
    "相比数值微分，符号微分求梯度更快"
   ]
  ],
  "correct": [
   "A",
   "C",
   "D"
  ],
  "answer": "ACD",
  "explain": "B 错（可混用/自动微分本质是符号-数值结合）。"
 },
 {
  "id": "4/08-4",
  "board": "板块二　深度学习基础",
  "sub": "反向传播 / 混合精度 / 框架 / 网络结构",
  "type": "single",
  "stem": "混合精度训练中 loss scaling 主要解决哪种数值问题？",
  "options": [
   [
    "A",
    "梯度爆炸"
   ],
   [
    "B",
    "梯度下溢"
   ],
   [
    "C",
    "激活饱和"
   ],
   [
    "D",
    "权重过大"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "FP16 小梯度下溢为 0，放大 loss 防下溢。"
 },
 {
  "id": "4/23-20",
  "board": "板块二　深度学习基础",
  "sub": "反向传播 / 混合精度 / 框架 / 网络结构",
  "type": "multi",
  "stem": "**[4/23-20]** 混合精度训练数值稳定性，正确的是？",
  "options": [
   [
    "A",
    "Softmax 算 exp(xᵢ) 时大值在 FP16 易溢出"
   ],
   [
    "B",
    "可用 max-shift：先减 max 再算 exp 防溢出"
   ],
   [
    "C",
    "BatchNorm 用 FP32 存 running mean/var 提高稳定性"
   ],
   [
    "D",
    "LayerNorm 在混合精度中完全无风险、无需处理"
   ]
  ],
  "correct": [
   "A",
   "B",
   "C"
  ],
  "answer": "ABC",
  "explain": "D 错，归一化的方差/求和仍需 FP32 防误差。"
 },
 {
  "id": "4/15-15",
  "board": "板块二　深度学习基础",
  "sub": "反向传播 / 混合精度 / 框架 / 网络结构",
  "type": "single",
  "stem": "神经网络相比线性模型的优势在于？",
  "options": [
   [
    "A",
    "参数更少"
   ],
   [
    "B",
    "不需要激活函数"
   ],
   [
    "C",
    "计算更简单"
   ],
   [
    "D",
    "可以学习非线性关系"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "非线性激活赋予拟合非线性的能力。"
 },
 {
  "id": "4/15-18",
  "board": "板块二　深度学习基础",
  "sub": "反向传播 / 混合精度 / 框架 / 网络结构",
  "type": "multi",
  "stem": "**[4/15-18]** 关于神经网络的层，正确的是？",
  "options": [
   [
    "A",
    "输入层通常不计算，只传递数据"
   ],
   [
    "B",
    "隐藏层可以有多个"
   ],
   [
    "C",
    "输出层神经元数通常由任务决定"
   ],
   [
    "D",
    "所有层神经元数必须相同"
   ]
  ],
  "correct": [
   "A",
   "B",
   "C"
  ],
  "answer": "ABC",
  "explain": "D 错，各层宽度可不同。"
 },
 {
  "id": "3/04-3",
  "board": "板块二　深度学习基础",
  "sub": "反向传播 / 混合精度 / 框架 / 网络结构",
  "type": "single",
  "stem": "循环神经网络（RNN）相比前馈网络更适合？",
  "options": [
   [
    "A",
    "时间序列预测"
   ],
   [
    "B",
    "高维降维"
   ],
   [
    "C",
    "图像分类"
   ],
   [
    "D",
    "文本分类"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "RNN 擅长序列/时序依赖建模。"
 },
 {
  "id": "3/04-18",
  "board": "板块二　深度学习基础",
  "sub": "反向传播 / 混合精度 / 框架 / 网络结构",
  "type": "multi",
  "stem": "**[3/04-18]** 下列属于常用神经网络模块的有？",
  "options": [
   [
    "A",
    "Batch Norm"
   ],
   [
    "B",
    "全连接层"
   ],
   [
    "C",
    "Attention"
   ],
   [
    "D",
    "卷积层"
   ]
  ],
  "correct": [
   "A",
   "B",
   "C",
   "D"
  ],
  "answer": "ABCD",
  "explain": "均为标准模块。"
 },
 {
  "id": "4/15-2",
  "board": "板块三　机器学习经典",
  "sub": "聚类",
  "type": "single",
  "stem": "使用 K-Means 前必须预先指定的关键参数是？",
  "options": [
   [
    "A",
    "聚类中心初始坐标"
   ],
   [
    "B",
    "聚类数量 K"
   ],
   [
    "C",
    "数据密度阈值"
   ],
   [
    "D",
    "学习率"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "K-Means 必须先给簇数 K。"
 },
 {
  "id": "4/15-5",
  "board": "板块三　机器学习经典",
  "sub": "聚类",
  "type": "single",
  "stem": "K-Means 迭代中衡量样本归属的核心准则是？",
  "options": [
   [
    "A",
    "到质心的欧氏距离最小"
   ],
   [
    "B",
    "样本范围密度最大"
   ],
   [
    "C",
    "样本间余弦相似度"
   ],
   [
    "D",
    "连通性"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "就近分配到欧氏距离最近的质心。"
 },
 {
  "id": "4/22-9",
  "board": "板块三　机器学习经典",
  "sub": "聚类",
  "type": "single",
  "stem": "层次聚类（HAC）中用于定义**簇间距离**的常见方式是？",
  "options": [
   [
    "A",
    "Expectation-Maximization"
   ],
   [
    "B",
    "K-means"
   ],
   [
    "C",
    "DBSCAN"
   ],
   [
    "D",
    "Complete Linkage"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "全连接（最远点）是经典簇间距离；其余非簇间距离定义。"
 },
 {
  "id": "3/14-7",
  "board": "板块三　机器学习经典",
  "sub": "聚类",
  "type": "single",
  "stem": "高斯混合模型（GMM）中，EM 算法的 E 步主要计算？",
  "options": [
   [
    "A",
    "参数更新"
   ],
   [
    "B",
    "后验概率"
   ],
   [
    "C",
    "特征函数"
   ],
   [
    "D",
    "先验概率"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "E 步算各样本属各分量的后验责任度 γ。"
 },
 {
  "id": "2/04-20",
  "board": "板块三　机器学习经典",
  "sub": "聚类",
  "type": "multi",
  "stem": "**[2/04-20]** 关于聚类算法，正确的是？",
  "options": [
   [
    "A",
    "K-Means 每次迭代都更新所有簇中心"
   ],
   [
    "B",
    "GMM 可为每个点分配到多个簇的概率"
   ],
   [
    "C",
    "层次聚类只能生成固定层次、无法扁平化"
   ],
   [
    "D",
    "DBSCAN 能自动确定簇数并处理噪声"
   ]
  ],
  "correct": [
   "A",
   "B",
   "D"
  ],
  "answer": "ABD",
  "explain": "C 错，树状图可在任意高度切出扁平簇。"
 },
 {
  "id": "4/15-6",
  "board": "板块三　机器学习经典",
  "sub": "降维 / PCA",
  "type": "single",
  "stem": "特征工程中通常用于减少特征维度并保留主要信息的操作是？",
  "options": [
   [
    "A",
    "特征降维"
   ],
   [
    "B",
    "特征选择"
   ],
   [
    "C",
    "特征编码"
   ],
   [
    "D",
    "特征缩放"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "降维（如 PCA）压缩维度保留主成分信息。"
 },
 {
  "id": "4/08-5",
  "board": "板块三　机器学习经典",
  "sub": "降维 / PCA",
  "type": "single",
  "stem": "已中心化二维数据点 x=[3,4]ᵀ，投影到最大特征值对应的第一主成分方向上，投影值约为？",
  "options": [
   [
    "A",
    "3.8"
   ],
   [
    "B",
    "2.4"
   ],
   [
    "C",
    "5.0"
   ],
   [
    "D",
    "4.8"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C（5.0）",
  "explain": "当主成分方向为 x 自身方向 [3,4]/5 时，投影 = ‖x‖ = 5。⚠️存疑：主成分方向数值被页面截断，按方向≈数据主轴估算。"
 },
 {
  "id": "1/07-17",
  "board": "板块三　机器学习经典",
  "sub": "降维 / PCA",
  "type": "multi",
  "stem": "**[1/07-17]** PCA 的前 k 个主成分的性质？",
  "options": [
   [
    "A",
    "方差依次最大"
   ],
   [
    "B",
    "原始数据旋转后主成分不变"
   ],
   [
    "C",
    "主成分之间正交"
   ],
   [
    "D",
    "与原始特征线性无关"
   ]
  ],
  "correct": [
   "A",
   "C"
  ],
  "answer": "AC",
  "explain": "B 错（PCA 对坐标旋转敏感）；D 错（主成分是原特征的线性组合）。"
 },
 {
  "id": "4/22-10",
  "board": "板块三　机器学习经典",
  "sub": "评估指标",
  "type": "single",
  "stem": "多分类中类别 A 有 1000 样本、B 有 10 样本，用 Micro-F1，主要反映哪个类别性能？",
  "options": [
   [
    "A",
    "两者权重相同"
   ],
   [
    "B",
    "取决于具体公式"
   ],
   [
    "C",
    "类别 B"
   ],
   [
    "D",
    "类别 A"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "Micro 按样本总量汇总 TP/FP/FN，被多数类 A 主导。"
 },
 {
  "id": "4/23-6",
  "board": "板块三　机器学习经典",
  "sub": "评估指标",
  "type": "single",
  "stem": "回归中真实值与预测误差服从均值 0 正态，最能反映整体精度的指标是？",
  "options": [
   [
    "A",
    "最大绝对误差"
   ],
   [
    "B",
    "中位数绝对误差"
   ],
   [
    "C",
    "极差"
   ],
   [
    "D",
    "均方误差（MSE）"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "高斯误差下 MSE 对应极大似然，最反映整体精度。"
 },
 {
  "id": "3/04-4",
  "board": "板块三　机器学习经典",
  "sub": "评估指标",
  "type": "single",
  "stem": "精确率（Precision）与召回率（Recall）的关系是？",
  "options": [
   [
    "A",
    "一般情况下两者相互矛盾"
   ],
   [
    "B",
    "精确率越高召回率一定越高"
   ],
   [
    "C",
    "精确率衡量真正例比例、召回率衡量预测正例中实际为正的比例"
   ],
   [
    "D",
    "两者均与阈值无关"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "P/R 通常此消彼长（阈值权衡）。（C 把两者定义说反）"
 },
 {
  "id": "3/04-6",
  "board": "板块三　机器学习经典",
  "sub": "评估指标",
  "type": "single",
  "stem": "分类评估中，对类别不平衡**最不敏感**的指标是？",
  "options": [
   [
    "A",
    "AUC"
   ],
   [
    "B",
    "Accuracy"
   ],
   [
    "C",
    "Recall"
   ],
   [
    "D",
    "Precision"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "AUC 基于排序、与正负比例无关，最稳健。"
 },
 {
  "id": "2/04-7",
  "board": "板块三　机器学习经典",
  "sub": "评估指标",
  "type": "single",
  "stem": "混淆矩阵 TP=50, FP=10, TN=30, FN=10，准确率 Accuracy 是？",
  "options": [
   [
    "A",
    "0.75"
   ],
   [
    "B",
    "0.8"
   ],
   [
    "C",
    "0.83"
   ],
   [
    "D",
    "0.9"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "(50+30)/(50+10+30+10)=80/100=0.8。"
 },
 {
  "id": "1/07-2",
  "board": "板块三　机器学习经典",
  "sub": "评估指标",
  "type": "single",
  "stem": "情感分类数据 9:1 严重不平衡时，最不能客观反映性能的指标是？",
  "options": [
   [
    "A",
    "召回率"
   ],
   [
    "B",
    "AUC"
   ],
   [
    "C",
    "F1-score"
   ],
   [
    "D",
    "准确率（Accuracy）"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "全猜多数类 Accuracy 也很高，失真。"
 },
 {
  "id": "4/15-9",
  "board": "板块三　机器学习经典",
  "sub": "损失函数 / 回归 / 过拟合",
  "type": "single",
  "stem": "关于线性回归的 R²（决定系数），正确的是？",
  "options": [
   [
    "A",
    "增加无关特征会使 R² 降低"
   ],
   [
    "B",
    "R² 是拟合优度常用指标，含截距 OLS 对训练集拟合时通常取值 [0,1]"
   ],
   [
    "C",
    "R² 可用于比较不同数据集上模型优劣"
   ],
   [
    "D",
    "R² 越接近 0 拟合越好"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "A 错（R² 不降反升或不变）、C 错（不可跨数据集比）、D 错（越接近 1 越好）。"
 },
 {
  "id": "4/08-12",
  "board": "板块三　机器学习经典",
  "sub": "损失函数 / 回归 / 过拟合",
  "type": "single",
  "stem": "关于 Huber 损失（Smooth L1），正确的是？",
  "options": [
   [
    "A",
    "平衡了 MSE 对异常值的敏感性与 MAE 在零点的不可导性"
   ],
   [
    "B",
    "存在不可导点需特殊处理"
   ],
   [
    "C",
    "误差小时线性、误差大时二次"
   ],
   [
    "D",
    "所有区间都是二次、与 MSE 完全相同"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "Huber：小误差二次、大误差线性，兼顾鲁棒与可导。（C 恰说反）"
 },
 {
  "id": "1/07-7",
  "board": "板块三　机器学习经典",
  "sub": "损失函数 / 回归 / 过拟合",
  "type": "single",
  "stem": "若模型过拟合，下列能缓解的是？",
  "options": [
   [
    "A",
    "在原数据集重新训练"
   ],
   [
    "B",
    "添加正则化"
   ],
   [
    "C",
    "复制数据集后再训练"
   ],
   [
    "D",
    "减少数据集后再训练"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "正则化（L1/L2/Dropout）抑制过拟合。"
 },
 {
  "id": "4/15-11",
  "board": "板块三　机器学习经典",
  "sub": "特征工程 / 特征选择",
  "type": "single",
  "stem": "怀疑特征 X 与 Y 存在复杂非线性相关（如 Y=X²/周期）且 X 非正态，最适合的特征选择方法？",
  "options": [
   [
    "A",
    "Spearman 等级相关"
   ],
   [
    "B",
    "ANOVA F 值"
   ],
   [
    "C",
    "Pearson 相关系数"
   ],
   [
    "D",
    "互信息（Mutual Information）"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "互信息基于信息熵，可捕获任意非线性依赖。"
 },
 {
  "id": "3/04-11",
  "board": "板块三　机器学习经典",
  "sub": "特征工程 / 特征选择",
  "type": "single",
  "stem": "关于特征选择常用方法，说法正确的是？",
  "options": [
   [
    "A",
    "过滤法依据已训练模型的特征重要性筛选"
   ],
   [
    "B",
    "包裹法用交叉验证评估候选子集，成本高但能减过拟合"
   ],
   [
    "C",
    "嵌入法在训练前算特征-目标相关系数、独立于模型"
   ],
   [
    "D",
    "方差阈值法保留方差较低的特征"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "A/C 描述错位（过滤独立于模型、嵌入随训练进行）；D 错（保留高方差）。"
 },
 {
  "id": "1/07-9",
  "board": "板块三　机器学习经典",
  "sub": "特征工程 / 特征选择",
  "type": "single",
  "stem": "将 28×28 灰度图像转为特征向量且**完整保留信息**的操作是？",
  "options": [
   [
    "A",
    "仅保留边缘像素"
   ],
   [
    "B",
    "每 4×4 块取均值成 49 维"
   ],
   [
    "C",
    "按行展开为 784 维向量"
   ],
   [
    "D",
    "直接用原像素矩阵"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "flatten 成 784 维不丢信息（D 非“向量”）。"
 },
 {
  "id": "4/22-13",
  "board": "板块三　机器学习经典",
  "sub": "距离与相似度度量",
  "type": "single",
  "stem": "适合高维稀疏向量相似度计算的是？",
  "options": [
   [
    "A",
    "余弦相似度"
   ],
   [
    "B",
    "切比雪夫距离"
   ],
   [
    "C",
    "欧氏距离"
   ],
   [
    "D",
    "曼哈顿距离"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "余弦只看方向，对高维稀疏（如 TF-IDF）最稳。"
 },
 {
  "id": "4/22-17",
  "board": "板块三　机器学习经典",
  "sub": "距离与相似度度量",
  "type": "multi",
  "stem": "**[4/22-17]** 适用于度量两个特征向量相似度的有？",
  "options": [
   [
    "A",
    "欧氏距离"
   ],
   [
    "B",
    "余弦相似度"
   ],
   [
    "C",
    "汉明距离"
   ],
   [
    "D",
    "KL 散度"
   ]
  ],
  "correct": [
   "A",
   "B",
   "C"
  ],
  "answer": "ABC",
  "explain": "KL 散度度量两个**概率分布**的差异，严格说不是向量距离。⚠️（按出题口径 D 有时也算）"
 },
 {
  "id": "2/04-4",
  "board": "板块三　机器学习经典",
  "sub": "距离与相似度度量",
  "type": "single",
  "stem": "曼哈顿距离公式是？",
  "options": [
   [
    "A",
    "max|xᵢ−yᵢ|"
   ],
   [
    "B",
    "√Σ(xᵢ−yᵢ)²"
   ],
   [
    "C",
    "Σ|xᵢ−yᵢ|"
   ],
   [
    "D",
    "[Σ(xᵢ−yᵢ)ᵖ]^{1/p}"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "L1 距离（A 切比雪夫、B 欧氏、D 闵可夫斯基）。"
 },
 {
  "id": "3/14-2",
  "board": "板块三　机器学习经典",
  "sub": "监督学习 / 集成 / SVM",
  "type": "single",
  "stem": "下列哪个算法属于监督学习？",
  "options": [
   [
    "A",
    "主成分分析（PCA）"
   ],
   [
    "B",
    "线性回归"
   ],
   [
    "C",
    "K-means 聚类"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "线性回归有标签 y（PCA/K-means 无监督）。"
 },
 {
  "id": "3/04-7",
  "board": "板块三　机器学习经典",
  "sub": "监督学习 / 集成 / SVM",
  "type": "single",
  "stem": "集成学习中通过多个学习器投票降低方差，属于 Bagging 类的是？",
  "options": [
   [
    "A",
    "Random Forest"
   ],
   [
    "B",
    "GBDT"
   ],
   [
    "C",
    "Decision Tree"
   ],
   [
    "D",
    "Linear Regression"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "随机森林是 Bagging；GBDT 是 Boosting。"
 },
 {
  "id": "2/04-18",
  "board": "板块三　机器学习经典",
  "sub": "监督学习 / 集成 / SVM",
  "type": "multi",
  "stem": "**[2/04-18]** 以下可作为 SVM 核函数的是？",
  "options": [
   [
    "A",
    "逻辑核函数"
   ],
   [
    "B",
    "高斯径向基核"
   ],
   [
    "C",
    "多项式核"
   ],
   [
    "D",
    "线性核"
   ]
  ],
  "correct": [
   "B",
   "C",
   "D"
  ],
  "answer": "BCD",
  "explain": "RBF/多项式/线性是标准核；“逻辑核”非常规核函数。"
 },
 {
  "id": "3/14-9",
  "board": "板块四　线性代数",
  "sub": "矩阵运算 / 初等变换",
  "type": "single",
  "stem": "A=[1,2;3,4]，x=[5;6]，则 A·x =？",
  "options": [
   [
    "A",
    "[17,23;39,53]"
   ],
   [
    "B",
    "[5,6;15,24]"
   ],
   [
    "C",
    "[23;34]"
   ],
   [
    "D",
    "[17;39]"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "[1·5+2·6; 3·5+4·6]=[17;39]。"
 },
 {
  "id": "1/07-4",
  "board": "板块四　线性代数",
  "sub": "矩阵运算 / 初等变换",
  "type": "single",
  "stem": "A 为 3 阶方阵：交换第 1、2 列得 B，再把 B 的第 2 列加到第 3 列得 C，则满足 AQ=C 的可逆矩阵 Q 为？",
  "options": [
   [
    "A",
    "[[0,1,0];[1,0,0];[1,0,1]]"
   ],
   [
    "B",
    "[[0,1,0];[1,0,0];[0,1,1]]"
   ],
   [
    "C",
    "[[0,1,1];[1,0,0];[0,0,1]]"
   ],
   [
    "D",
    "[[0,1,0];[1,0,1];[0,0,1]]"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "右乘=列变换；交换列 × 加列 = [[0,1,1];[1,0,0];[0,0,1]]。"
 },
 {
  "id": "4/22-5",
  "board": "板块四　线性代数",
  "sub": "可逆 / 正交 / 逆与伴随 / 行列式",
  "type": "single",
  "stem": "下列哪个矩阵**一定**可逆？",
  "options": [
   [
    "A",
    "对称矩阵"
   ],
   [
    "B",
    "行列式为零的矩阵"
   ],
   [
    "C",
    "单位矩阵"
   ],
   [
    "D",
    "全零矩阵"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "单位阵 det=1≠0 必可逆。"
 },
 {
  "id": "2/04-1",
  "board": "板块四　线性代数",
  "sub": "可逆 / 正交 / 逆与伴随 / 行列式",
  "type": "single",
  "stem": "A 为实正交矩阵（AAᵀ=I），则正确的是？",
  "options": [
   [
    "A",
    "A 的列向量不一定线性无关"
   ],
   [
    "B",
    "Aᵀ=A⁻¹"
   ],
   [
    "C",
    "det(A)=−1"
   ],
   [
    "D",
    "Aᵀ=A"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "正交矩阵定义即 Aᵀ=A⁻¹（det=±1）。"
 },
 {
  "id": "1/07-3",
  "board": "板块四　线性代数",
  "sub": "可逆 / 正交 / 逆与伴随 / 行列式",
  "type": "single",
  "stem": "A 为 3 阶矩阵，|A|=2，求 |(⅓A)⁻¹ − ½A\\*|（A\\* 为伴随）。",
  "options": [
   [
    "A",
    "125/16"
   ],
   [
    "B",
    "−4/27"
   ]
  ],
  "correct": [],
  "answer": "⚠️存疑",
  "explain": "按 (⅓A)⁻¹=3A⁻¹、A\\*=|A|A⁻¹=2A⁻¹，原式=3A⁻¹−A⁻¹=2A⁻¹，det=2³·(1/2)=**4**；该值与所列选项不符，疑题面系数/选项被页面截断，请核对原卷。**方法**：(kA)⁻¹=k⁻¹A⁻¹，A\\*=|A|A⁻¹，det(cM₃)=c³det(M)。"
 },
 {
  "id": "3/14-8",
  "board": "板块四　线性代数",
  "sub": "特征值 / 对角化 / 迹 / 特征向量",
  "type": "single",
  "stem": "矩阵 B=[2,1;0,2]，正确的是？",
  "options": [
   [
    "A",
    "特征值 1,3 且不可对角化"
   ],
   [
    "B",
    "特征值 2,2 且可对角化"
   ],
   [
    "C",
    "特征值 1,3 且可对角化"
   ],
   [
    "D",
    "特征值 2,2 且不可对角化"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "重特征值 2，几何重数 1<2，亏损不可对角化。"
 },
 {
  "id": "3/14-12",
  "board": "板块四　线性代数",
  "sub": "特征值 / 对角化 / 迹 / 特征向量",
  "type": "single",
  "stem": "A 为 3 阶不可逆矩阵，α₁,α₂ 是 Ax=0 的基础解系，α₃ 是 λ=2 的特征向量。**不是** A 特征向量的是？",
  "options": [
   [
    "A",
    "2α₁+α₃"
   ],
   [
    "B",
    "3α₁−4α₂"
   ],
   [
    "C",
    "−5α₃"
   ],
   [
    "D",
    "α₁+2α₂"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "α₁,α₂ 属 λ=0，α₃ 属 λ=2；跨特征值线性组合 2α₁+α₃ 不再是特征向量。"
 },
 {
  "id": "1/07-12",
  "board": "板块四　线性代数",
  "sub": "特征值 / 对角化 / 迹 / 特征向量",
  "type": "open",
  "stem": "A∈R^{2×2} 的特征值 λ₁=3, λ₂=−1，则 A 的迹为？",
  "options": [],
  "correct": [],
  "answer": "2",
  "explain": "迹 = 特征值之和 = 3+(−1)=2。"
 },
 {
  "id": "3/04-8",
  "board": "板块四　线性代数",
  "sub": "特征值 / 对角化 / 迹 / 特征向量",
  "type": "single",
  "stem": "数据集 {(0,0),(1,1),(2,2)}，其协方差矩阵的迹（Trace）为？",
  "options": [
   [
    "A",
    "2/3"
   ],
   [
    "B",
    "4/3"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B（4/3）",
  "explain": "均值 (1,1)，按 1/n：var_x=var_y=(1+0+1)/3=2/3，迹=4/3。"
 },
 {
  "id": "3/14-15",
  "board": "板块四　线性代数",
  "sub": "特征值 / 对角化 / 迹 / 特征向量",
  "type": "single",
  "stem": "A=[−11,4;−30,11]，求 (A+E)(E−A+A²−A³+A⁴−A⁵+A⁶)。",
  "options": [
   [
    "A",
    "[−10,4;−30,12]"
   ],
   [
    "B",
    "[12,4;30,10]"
   ],
   [
    "C",
    "[10,4;30,12]"
   ],
   [
    "D",
    "[−12,4;−30,10]"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "等比化简 =I+A⁷；由 tr=0、det=−1 知 A²=I，故 A⁷=A，I+A=[−10,4;−30,12]。"
 },
 {
  "id": "4/08-2",
  "board": "板块四　线性代数",
  "sub": "SVD / 秩 / 线性方程组",
  "type": "single",
  "stem": "实矩阵 A 的 SVD 为 A=UΣVᵀ，则 rank(A) 等于？",
  "options": [
   [
    "A",
    "trace(Σ)"
   ],
   [
    "B",
    "Σ 对角线上非零奇异值的个数"
   ],
   [
    "C",
    "V 的行数"
   ],
   [
    "D",
    "U 的列数"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "秩 = 非零奇异值个数。"
 },
 {
  "id": "3/14-10",
  "board": "板块四　线性代数",
  "sub": "SVD / 秩 / 线性方程组",
  "type": "single",
  "stem": "A 的 SVD A=UΣVᵀ，关于三矩阵正确的是？",
  "options": [
   [
    "A",
    "V 是 m×m 正交、列为 AᵀA 特征向量"
   ],
   [
    "B",
    "U 是 m×n 正交、列为 AᵀA 特征向量"
   ],
   [
    "C",
    "Σ 是 m×n 对角、对角元非负且降序"
   ],
   [
    "D",
    "若 A 可逆则 Σ 对角元均为 0"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "奇异值非负、降序排列（U 为 m×m、V 为 n×n）。"
 },
 {
  "id": "4/15-12",
  "board": "板块四　线性代数",
  "sub": "SVD / 秩 / 线性方程组",
  "type": "single",
  "stem": "矩阵奇异值分解（SVD）**无法**直接应用于以下哪个场景？",
  "options": [
   [
    "A",
    "图像去噪"
   ],
   [
    "B",
    "决策树分类"
   ],
   [
    "C",
    "文本主题建模"
   ],
   [
    "D",
    "推荐系统评分矩阵降维"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "决策树是基于划分的判别模型，与 SVD 无关。"
 },
 {
  "id": "3/14-13",
  "board": "板块四　线性代数",
  "sub": "SVD / 秩 / 线性方程组",
  "type": "single",
  "stem": "给定样本矩阵 X∈R^{n×d}，不丢信息前提下降维、使重构误差最小，应采用？",
  "options": [
   [
    "A",
    "QR 分解"
   ],
   [
    "B",
    "LU 分解"
   ],
   [
    "C",
    "Cholesky 分解"
   ],
   [
    "D",
    "奇异值分解（SVD）截断"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "截断 SVD（=PCA）给出最小二乘最优低秩逼近。"
 },
 {
  "id": "3/14-11",
  "board": "板块四　线性代数",
  "sub": "SVD / 秩 / 线性方程组",
  "type": "single",
  "stem": "实矩阵 A∈R^{m×n} 满足 m≥n 且 rank(A)=n，则一定正确的是？",
  "options": [
   [
    "A",
    "若 m>n 则 Ax=b 无解"
   ],
   [
    "B",
    "det(AᵀA)=0"
   ],
   [
    "C",
    "A 的列向量线性相关"
   ],
   [
    "D",
    "方程 AᵀAx=Aᵀb 有唯一解"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "列满秩 ⇒ AᵀA 可逆，正规方程唯一解（最小二乘）。"
 },
 {
  "id": "2/04-13",
  "board": "板块四　线性代数",
  "sub": "SVD / 秩 / 线性方程组",
  "type": "single",
  "stem": "关于矩阵秩的叙述，正确的是？",
  "options": [
   [
    "A",
    "矩阵的秩等于行空间维数，与列空间维数无关"
   ],
   [
    "B",
    "rank(AB)≥rank(A)"
   ],
   [
    "C",
    "初等行变换不改变矩阵的秩"
   ],
   [
    "D",
    "若 A 可逆则 rank(A)≠rank(A⁻¹)"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "初等变换保秩（行秩=列秩；rank(AB)≤min）。"
 },
 {
  "id": "2/04-17",
  "board": "板块四　线性代数",
  "sub": "SVD / 秩 / 线性方程组",
  "type": "multi",
  "stem": "**[2/04-17]** A∈R^{m×n}, B∈R^{n×p}，关于 rank(AB) 总成立的是？",
  "options": [
   [
    "A",
    "若 A 或 B 为零矩阵则 rank(AB)=0"
   ],
   [
    "B",
    "rank(AB)≤rank(A)"
   ],
   [
    "C",
    "rank(AB)≤rank(B)"
   ],
   [
    "D",
    "若 A、B 均满秩则 rank(AB)=min{m,p}"
   ]
  ],
  "correct": [
   "A",
   "B",
   "C"
  ],
  "answer": "ABC",
  "explain": "D 不总成立（若 n<min(m,p) 则秩=n）。"
 },
 {
  "id": "4/15-3",
  "board": "板块四　线性代数",
  "sub": "向量空间 / 线性相关 / 子空间 / 范数 / 二次型",
  "type": "single",
  "stem": "X∈R^{n×d}，做线性映射 Z=XW，W∈R^{d×k}，则 Z 的形状为？",
  "options": [
   [
    "A",
    "n×d"
   ],
   [
    "B",
    "n×k"
   ],
   [
    "C",
    "d×k"
   ],
   [
    "D",
    "k×n"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "(n×d)(d×k)=n×k。"
 },
 {
  "id": "4/15-14",
  "board": "板块四　线性代数",
  "sub": "向量空间 / 线性相关 / 子空间 / 范数 / 二次型",
  "type": "single",
  "stem": "实矩阵 A 的零空间是指？",
  "options": [
   [
    "A",
    "与列空间正交的空间"
   ],
   [
    "B",
    "列向量张成的空间"
   ],
   [
    "C",
    "满足 Ax=0 的所有 x 构成的空间"
   ],
   [
    "D",
    "行向量张成的空间"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "零空间（核）= {x : Ax=0}。"
 },
 {
  "id": "4/23-14",
  "board": "板块四　线性代数",
  "sub": "向量空间 / 线性相关 / 子空间 / 范数 / 二次型",
  "type": "single",
  "stem": "若向量组 {a₁,a₂,a₃} 线性无关，则正确的是？",
  "options": [
   [
    "A",
    "不存在不全为零的系数使线性组合为零"
   ],
   [
    "B",
    "可由更少向量生成同一空间"
   ],
   [
    "C",
    "任意两个向量线性相关"
   ],
   [
    "D",
    "向量个数大于维度"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "线性无关的定义即只有零系数能使组合为零。"
 },
 {
  "id": "4/08-15",
  "board": "板块四　线性代数",
  "sub": "向量空间 / 线性相关 / 子空间 / 范数 / 二次型",
  "type": "single",
  "stem": "子空间的必要条件是？",
  "options": [
   [
    "A",
    "向量个数有限"
   ],
   [
    "B",
    "向量两两正交"
   ],
   [
    "C",
    "所有向量长度相等"
   ],
   [
    "D",
    "包含零向量"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "子空间必含零向量（且对加法/数乘封闭）。"
 },
 {
  "id": "1/07-6",
  "board": "板块四　线性代数",
  "sub": "向量空间 / 线性相关 / 子空间 / 范数 / 二次型",
  "type": "open",
  "stem": "向量 A=[1,2,3,0,−3] 的 L1 范数为？",
  "options": [],
  "correct": [],
  "answer": "9",
  "explain": "|1|+|2|+|3|+0+|−3| = 9（L2 才是 √23）。"
 },
 {
  "id": "1/07-1",
  "board": "板块四　线性代数",
  "sub": "向量空间 / 线性相关 / 子空间 / 范数 / 二次型",
  "type": "open",
  "stem": "二次型 f=5x₁²+5x₂²+cx₃²−2x₁x₂+6x₁x₃−6x₂x₃ 的秩为 2，则 c=？",
  "options": [],
  "correct": [],
  "answer": "c=3",
  "explain": "矩阵 [[5,−1,3],[−1,5,−3],[3,−3,c]]，秩 2 ⇒ det=24c−72=0 ⇒ c=3。"
 },
 {
  "id": "1/07-16",
  "board": "板块四　线性代数",
  "sub": "向量空间 / 线性相关 / 子空间 / 范数 / 二次型",
  "type": "multi",
  "stem": "**[1/07-16]** 下列说法正确的是？",
  "options": [
   [
    "A",
    "线性相关当且仅当任意一个向量可由其余表示"
   ],
   [
    "B",
    "(α₁−α₂,…,α_{n−1}−α_n, 2(α_n−α₁)) 一定线性相关"
   ],
   [
    "C",
    "若 AB=0 且 A,B 非零，则 A 的列或 B 的行向量线性相关"
   ],
   [
    "D",
    "若 3 阶非零实方阵 A 的伴随 A\\*=−Aᵀ，则 det(A)<0"
   ]
  ],
  "correct": [
   "B",
   "C",
   "D"
  ],
  "answer": "BCD",
  "explain": "A 错（应为“至少一个”而非“任意一个”）；B 系数矩阵行列式为 0 故相关；C 由 AB=0 推得；D 由 |A|³=−|A|² 解得 |A|=−1<0。"
 },
 {
  "id": "4/22-15",
  "board": "板块四　线性代数",
  "sub": "向量与相似度计算",
  "type": "single",
  "stem": "向量 a=[1,2,3]、b=[4,5,6]，余弦相似度为？",
  "options": [
   [
    "A",
    "1.0"
   ],
   [
    "B",
    "0.87"
   ],
   [
    "C",
    "0.97"
   ],
   [
    "D",
    "0.67"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "(4+10+18)/(√14·√77)=32/√1078≈0.974。"
 },
 {
  "id": "4/23-15",
  "board": "板块四　线性代数",
  "sub": "向量与相似度计算",
  "type": "open",
  "stem": "线性分类 y=wᵀx+b，w=(1,2)，x=(3,4)，b=1，求 y。",
  "options": [],
  "correct": [],
  "answer": "12",
  "explain": "1·3+2·4+1 = 12。"
 },
 {
  "id": "4/08-3",
  "board": "板块五　概率统计",
  "sub": "贝叶斯 / 全概率",
  "type": "single",
  "stem": "P(A)=0.4，P(B|A)=0.5，P(B|¬A)=0.3，则 P(A|B) 最接近？",
  "options": [
   [
    "A",
    "0.4"
   ],
   [
    "B",
    "0.5"
   ],
   [
    "C",
    "0.3"
   ],
   [
    "D",
    "0.6"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "P(B)=0.4·0.5+0.6·0.3=0.38，P(A|B)=0.2/0.38≈0.53。"
 },
 {
  "id": "4/08-9",
  "board": "板块五　概率统计",
  "sub": "贝叶斯 / 全概率",
  "type": "single",
  "stem": "A、B 互斥，P(A)=0.3，P(B)=0.4，P(C|A)=0.8，P(C|B)=0.5，P(C|¬A∩¬B)=0.1，则 P(A|C)=？",
  "options": [
   [
    "A",
    "约 0.52"
   ],
   [
    "B",
    "约 0.38"
   ],
   [
    "C",
    "约 0.47"
   ],
   [
    "D",
    "约 0.65"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "P(C)=0.24+0.2+0.03=0.47，P(A|C)=0.24/0.47≈0.51。"
 },
 {
  "id": "3/14-4",
  "board": "板块五　概率统计",
  "sub": "贝叶斯 / 全概率",
  "type": "single",
  "stem": "关于先验概率和后验概率，正确的是？",
  "options": [
   [
    "A",
    "后验概率可大于 1"
   ],
   [
    "B",
    "后验概率必须通过贝叶斯定理计算"
   ],
   [
    "C",
    "先验是已知条件概率后的修正结果"
   ],
   [
    "D",
    "先验是未考虑新信息前的初始概率"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "先验=看到数据前的信念，后验=先验经似然修正。"
 },
 {
  "id": "1/07-19",
  "board": "板块五　概率统计",
  "sub": "贝叶斯 / 全概率",
  "type": "multi",
  "stem": "**[1/07-19]** A₁,A₂,A₃ 构成划分，P=0.2/0.3/0.5，P(B|Aᵢ)=0.1/0.4/0.6，正确的是？",
  "options": [
   [
    "A",
    "P(A₂|B)=P(B|A₂)"
   ],
   [
    "B",
    "P(B)=0.44"
   ],
   [
    "C",
    "P(A₁|B)≈0.045"
   ],
   [
    "D",
    "P(A₂|B)≈0.273"
   ]
  ],
  "correct": [
   "B",
   "C",
   "D"
  ],
  "answer": "BCD",
  "explain": "全概率 P(B)=0.44；后验 P(Aᵢ|B)=P(B|Aᵢ)P(Aᵢ)/0.44。"
 },
 {
  "id": "4/22-18",
  "board": "板块五　概率统计",
  "sub": "最大似然估计（MLE）",
  "type": "multi",
  "stem": "**[4/22-18]** X₁…Xₙ~N(μ,σ²)，下面正确的有？",
  "options": [
   [
    "A",
    "μ 的 MLE 是样本均值 X̄"
   ],
   [
    "B",
    "μ 的 MLE 是无偏的"
   ],
   [
    "C",
    "σ² 的 MLE 是 (1/n)Σ(Xᵢ−X̄)²"
   ],
   [
    "D",
    "σ² 的 MLE 是无偏的"
   ]
  ],
  "correct": [
   "A",
   "B",
   "C"
  ],
  "answer": "ABC",
  "explain": "σ² 的 MLE 除以 n、有偏（无偏需除以 n−1）。"
 },
 {
  "id": "4/15-8",
  "board": "板块五　概率统计",
  "sub": "最大似然估计（MLE）",
  "type": "single",
  "stem": "样本来自 N(μ,σ²)，μ 未知 σ² 已知，似然 L(μ)=exp[…]，则 MLE 满足？",
  "options": [
   [
    "A",
    "Σ(Xᵢ−μ)=σ²"
   ],
   [
    "B",
    "Σ(Xᵢ−μ)²=0"
   ],
   [
    "C",
    "Σ(Xᵢ−μ)²=nσ²"
   ],
   [
    "D",
    "Σ(Xᵢ−μ)=0"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "对 μ 求导置零 ⇒ Σ(Xᵢ−μ)=0 ⇒ μ̂=X̄。"
 },
 {
  "id": "3/14-5",
  "board": "板块五　概率统计",
  "sub": "最大似然估计（MLE）",
  "type": "single",
  "stem": "下列方法中**没有**考虑先验分布的是？",
  "options": [
   [
    "A",
    "贝叶斯分类器"
   ],
   [
    "B",
    "最大似然估计"
   ],
   [
    "C",
    "贝叶斯学习"
   ],
   [
    "D",
    "最大后验估计"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "MLE 只用似然，不引入先验（MAP 才含先验）。"
 },
 {
  "id": "4/15-19",
  "board": "板块五　概率统计",
  "sub": "期望方差 / 不等式",
  "type": "multi",
  "stem": "**[4/15-19]** 关于期望性质，正确的有？",
  "options": [
   [
    "A",
    "E[XY]=E[X]·E[Y] 总成立"
   ],
   [
    "B",
    "Var(X)=E[X²]−(E[X])² 恒成立"
   ],
   [
    "C",
    "E[aX+bY+c]=aE[X]+bE[Y]+c"
   ],
   [
    "D",
    "E[X²]≥(E[X])² 恒成立"
   ]
  ],
  "correct": [
   "B",
   "C",
   "D"
  ],
  "answer": "BCD",
  "explain": "A 仅在独立时成立；D 由 Var≥0 得。"
 },
 {
  "id": "3/04-5",
  "board": "板块五　概率统计",
  "sub": "期望方差 / 不等式",
  "type": "single",
  "stem": "X 为非负整数随机变量，则 P(X≥1) 与 E[X] 满足？",
  "options": [
   [
    "A",
    "P(X≥1)=E[X]"
   ],
   [
    "B",
    "P(X≥1)≥E[X]"
   ],
   [
    "C",
    "无必然关系"
   ],
   [
    "D",
    "P(X≥1)≤E[X]"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "马尔可夫不等式：E[X]=Σk·P(X=k)≥Σ_{k≥1}P(X=k)=P(X≥1)。"
 },
 {
  "id": "2/04-10",
  "board": "板块五　概率统计",
  "sub": "期望方差 / 不等式",
  "type": "single",
  "stem": "X~Uniform(0,2)，求 E[X²]？",
  "options": [
   [
    "A",
    "2/3"
   ],
   [
    "B",
    "1/3"
   ],
   [
    "C",
    "4/3"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "∫₀² x²·(1/2)dx = (1/2)(8/3)=4/3。"
 },
 {
  "id": "4/23-19",
  "board": "板块五　概率统计",
  "sub": "分布与随机过程",
  "type": "multi",
  "stem": "**[4/23-19]** T₁~Exp(λ₁=2)、T₂~Exp(λ₂=3) 独立（百小时），Y=min(T₁,T₂)，正确的是？",
  "options": [
   [
    "A",
    "P(T₁<T₂)=2/5"
   ],
   [
    "B",
    "E[Y]=1/5 百小时"
   ],
   [
    "C",
    "P(Y>1)=e⁻⁵"
   ],
   [
    "D",
    "Y~Exp(5)"
   ]
  ],
  "correct": [
   "A",
   "B",
   "C",
   "D"
  ],
  "answer": "ABCD",
  "explain": "指数最小值仍指数，参数 λ₁+λ₂=5；P(先坏)=λᵢ/Σλ。"
 },
 {
  "id": "2/04-16",
  "board": "板块五　概率统计",
  "sub": "分布与随机过程",
  "type": "multi",
  "stem": "**[2/04-16]** 泊松流（泊松过程）具有的典型性质？",
  "options": [
   [
    "A",
    "无偏性"
   ],
   [
    "B",
    "无后效性"
   ],
   [
    "C",
    "非负性"
   ],
   [
    "D",
    "平稳性"
   ],
   [
    "E",
    "普通性"
   ]
  ],
  "correct": [
   "B",
   "C",
   "D",
   "E"
  ],
  "answer": "BCDE",
  "explain": "独立增量(无后效)、平稳增量、普通性(orderliness)、计数非负；“无偏性”非其性质。"
 },
 {
  "id": "3/14-17",
  "board": "板块五　概率统计",
  "sub": "分布与随机过程",
  "type": "multi",
  "stem": "**[3/14-17]** 关于连续型随机变量，正确的是？",
  "options": [
   [
    "A",
    "PDF 在任意点的值可以大于 1"
   ],
   [
    "B",
    "CDF 一定是连续函数"
   ],
   [
    "C",
    "对任意 a，P(X=a)=0"
   ],
   [
    "D",
    "若 PDF 为常数，则分布关于 0 对称"
   ]
  ],
  "correct": [
   "A",
   "B",
   "C"
  ],
  "answer": "ABC",
  "explain": "D 错（常数 PDF 关于区间中点对称，未必关于 0）。"
 },
 {
  "id": "4/08-1",
  "board": "板块五　概率统计",
  "sub": "相关系数 / 大数律 / 集合",
  "type": "single",
  "stem": "若相关系数 ρ_{xy}=−1，说明 X 和 Y？",
  "options": [
   [
    "A",
    "相互独立"
   ],
   [
    "B",
    "存在线性函数关系"
   ],
   [
    "C",
    "完全负线性相关"
   ],
   [
    "D",
    "完全不相关"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "ρ=−1 ⇔ 完全负线性相关（点落在负斜率直线上）。"
 },
 {
  "id": "3/04-10",
  "board": "板块五　概率统计",
  "sub": "相关系数 / 大数律 / 集合",
  "type": "single",
  "stem": "强大数律（SLLN）与弱大数律（WLLN）的关键差别在于？",
  "options": [
   [
    "A",
    "随机变量是否独立"
   ],
   [
    "B",
    "样本容量"
   ],
   [
    "C",
    "收敛方式"
   ],
   [
    "D",
    "矩条件"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "SLLN 几乎必然收敛，WLLN 依概率收敛。"
 },
 {
  "id": "3/04-20",
  "board": "板块五　概率统计",
  "sub": "相关系数 / 大数律 / 集合",
  "type": "single",
  "stem": "设 A、B、C 为事件，下列等式正确的是？",
  "options": [
   [
    "A",
    "(A−B)∩(A−C)=A−(B∪C)"
   ],
   [
    "B",
    "A∪B−B=A−B"
   ],
   [
    "C",
    "(A∪B)−C=A∪(B−C)"
   ],
   [
    "D",
    "(A−B)∪B=A"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "A∩Bᶜ∩Cᶜ=A∩(B∪C)ᶜ=A−(B∪C)。"
 },
 {
  "id": "4/22-3",
  "board": "板块六　数值计算",
  "sub": "迭代法",
  "type": "single",
  "stem": "牛顿迭代法的迭代公式为？",
  "options": [
   [
    "A",
    "x_{n+1}=x_n−f(x_n)/f'(x_n)"
   ],
   [
    "B",
    "x_{n+1}=x_n−f(x_n)"
   ],
   [
    "C",
    "x_{n+1}=x_n+f(x_n)/f'(x_n)"
   ],
   [
    "D",
    "x_{n+1}=x_n−f'(x_n)/f(x_n)"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "切线法标准公式。"
 },
 {
  "id": "2/04-12",
  "board": "板块六　数值计算",
  "sub": "迭代法",
  "type": "single",
  "stem": "雅可比法求 Ax=b（A 为 n 阶方阵）收敛的一个**充分条件**是？",
  "options": [
   [
    "A",
    "A 为正定矩阵"
   ],
   [
    "B",
    "A 半正定且 b 为零向量"
   ],
   [
    "C",
    "对角元均 >1 且非对角元 ∈[−1/n,0]"
   ],
   [
    "D",
    "每个对角元绝对值 > 同一行任一非对角元绝对值"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "该条件 ⇒ 严格对角占优（|aᵢᵢ|>Σ_{j≠i}|aᵢⱼ|），保证收敛；D 仅大于“单个”不足。"
 },
 {
  "id": "1/07-15",
  "board": "板块六　数值计算",
  "sub": "迭代法",
  "type": "single",
  "stem": "二分法（Bisection）的收敛速度是？",
  "options": [
   [
    "A",
    "超线性"
   ],
   [
    "B",
    "不收敛"
   ],
   [
    "C",
    "线性"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "每步误差减半，线性收敛（阶 1）。"
 },
 {
  "id": "4/15-16",
  "board": "板块六　数值计算",
  "sub": "迭代法",
  "type": "multi",
  "stem": "**[4/15-16]** Newton-Schulz 迭代求 A⁻¹（非奇异 A，误差 Eₖ），正确的是？",
  "options": [
   [
    "A",
    "若存在相容范数使 ‖E₀‖<1，则二次收敛到 A⁻¹，且 ‖Eₖ‖≤‖E₀‖^{2^k}"
   ],
   [
    "B",
    "若谱半径 ρ(E₀)<1 则收敛到 A⁻¹"
   ],
   [
    "C",
    "若 A 可逆则迭代对初值 X₀ 不敏感"
   ],
   [
    "D",
    "误差满足 E_{k+1}=Eₖ³，收敛阶为 3"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "E_{k+1}=Eₖ²（二次收敛）；C 错（强依赖初值）、D 错（阶 2）。⚠️（B 在精确算术下亦可收敛，按“充分条件”口径以 A 为准）"
 },
 {
  "id": "3/04-19",
  "board": "板块六　数值计算",
  "sub": "迭代法",
  "type": "multi",
  "stem": "**[3/04-19]** 以下哪些措施可提高迭代法的收敛性？",
  "options": [
   [
    "A",
    "使用稀疏矩阵存储"
   ],
   [
    "B",
    "选择适当的松弛因子"
   ],
   [
    "C",
    "增加计算精度"
   ],
   [
    "D",
    "改进迭代初始值"
   ]
  ],
  "correct": [
   "B",
   "D"
  ],
  "answer": "BD",
  "explain": "松弛因子（SOR）与好初值直接影响收敛；A 仅省存储、C 仅减舍入误差。⚠️（C 在有限精度下亦有帮助，视口径）"
 },
 {
  "id": "4/15-20",
  "board": "板块六　数值计算",
  "sub": "插值",
  "type": "multi",
  "stem": "**[4/15-20]** 关于插值多项式，正确的是？",
  "options": [
   [
    "A",
    "插值多项式在节点处的值一定等于给定函数值"
   ],
   [
    "B",
    "n+1 个互异节点，次数 ≤n 的插值多项式存在且唯一"
   ],
   [
    "C",
    "高次插值多项式通常能更好逼近原函数"
   ],
   [
    "D",
    "Lagrange 法与 Newton 法构造的插值多项式相同"
   ]
  ],
  "correct": [
   "A",
   "B",
   "D"
  ],
  "answer": "ABD",
  "explain": "C 错（高次易 Runge 振荡）；Lagrange/Newton 是同一多项式的不同表示。"
 },
 {
  "id": "4/23-13",
  "board": "板块六　数值计算",
  "sub": "插值",
  "type": "single",
  "stem": "f(x)=1/(1+25x²) 在 [−1,1] 取等距节点高次插值，n 增大时两端会出现？",
  "options": [
   [
    "A",
    "收敛到 f(x)"
   ],
   [
    "B",
    "趋于零"
   ],
   [
    "C",
    "振荡加剧，误差变大"
   ],
   [
    "D",
    "趋于直线"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "经典 Runge 现象。"
 },
 {
  "id": "3/04-2",
  "board": "板块六　数值计算",
  "sub": "插值",
  "type": "single",
  "stem": "关于三次样条插值的描述，**错误**的是？",
  "options": [
   [
    "A",
    "插值函数在节点处二阶导数不连续"
   ],
   [
    "B",
    "每个子区间用三次多项式逼近"
   ],
   [
    "C",
    "通过所有给定数据点"
   ],
   [
    "D",
    "相比高次多项式插值能避免 Runge 现象"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "三次样条在节点处一阶、二阶导均连续。"
 },
 {
  "id": "4/22-12",
  "board": "板块六　数值计算",
  "sub": "数值积分",
  "type": "single",
  "stem": "关于蒙特卡洛积分与黎曼积分的对比，正确的是？",
  "options": [
   [
    "A",
    "蒙特卡洛仅适用低维，高维应用黎曼"
   ],
   [
    "B",
    "蒙特卡洛 O(N⁻²)、黎曼(等距) O(N⁻¹)"
   ],
   [
    "C",
    "蒙特卡洛复杂度远低于黎曼，故总是首选"
   ],
   [
    "D",
    "蒙特卡洛 O(N^{−1/2})、黎曼(等距) O(N⁻²)"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "MC 误差 ∝ N^{−1/2}（与维度无关，故高维更优）。"
 },
 {
  "id": "1/07-13",
  "board": "板块六　数值计算",
  "sub": "数值积分",
  "type": "single",
  "stem": "梯形法则定积分，二阶导在 [a,b] 上最大为 M、等分 n 段，截断误差上界为？",
  "options": [
   [
    "A",
    "M(b−a)²/(2n²)"
   ],
   [
    "B",
    "M(b−a)³/(12n²)"
   ],
   [
    "C",
    "M(b−a)/n"
   ],
   [
    "D",
    "M(b−a)⁴/(24n³)"
   ]
  ],
  "correct": [
   "B"
  ],
  "answer": "B",
  "explain": "复合梯形误差 = M(b−a)³/(12n²)。"
 },
 {
  "id": "3/04-12",
  "board": "板块六　数值计算",
  "sub": "数值微分与误差",
  "type": "single",
  "stem": "用中心差分 f'(x)≈[f(x+h)−f(x−h)]/(2h) 近似导数，误差阶为？",
  "options": [
   [
    "A",
    "O(h)"
   ],
   [
    "B",
    "O(h log h)"
   ],
   [
    "C",
    "O(h³)"
   ],
   [
    "D",
    "O(h²)"
   ]
  ],
  "correct": [
   "D"
  ],
  "answer": "D",
  "explain": "中心差分截断误差 O(h²)（前向/后向才是 O(h)）。"
 },
 {
  "id": "4/08-11",
  "board": "板块六　数值计算",
  "sub": "数值微分与误差",
  "type": "single",
  "stem": "用 sin(x)=x−x³/6 近似 sin(0.1)，其截断误差的主要阶数为？",
  "options": [
   [
    "A",
    "O(x⁴)"
   ],
   [
    "B",
    "O(x³)"
   ],
   [
    "C",
    "O(x⁵)"
   ],
   [
    "D",
    "O(x⁶)"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C",
  "explain": "下一非零项为 x⁵/120，故误差 O(x⁵)。"
 },
 {
  "id": "4/08-17",
  "board": "板块六　数值计算",
  "sub": "数值微分与误差",
  "type": "multi",
  "stem": "**[4/08-17]** 关于浮点数计算误差，正确的是？",
  "options": [
   [
    "A",
    "大数加小数可能导致小数被“吞掉”"
   ],
   [
    "B",
    "计算机无法精确表示所有十进制小数"
   ],
   [
    "C",
    "浮点数加法满足结合律"
   ],
   [
    "D",
    "两个相近的数相减会导致有效位数严重丢失"
   ]
  ],
  "correct": [
   "A",
   "B",
   "D"
  ],
  "answer": "ABD",
  "explain": "C 错（浮点加法不满足结合律）。"
 },
 {
  "id": "3/14-18",
  "board": "板块六　数值计算",
  "sub": "数值微分与误差",
  "type": "multi",
  "stem": "**[3/14-18]** 截断误差与舍入误差的区别，正确的是？",
  "options": [
   [
    "A",
    "舍入误差源于有限精度表示"
   ],
   [
    "B",
    "截断误差源于有限步近似无穷过程（如泰勒截断）"
   ],
   [
    "C",
    "两者均可完全消除"
   ],
   [
    "D",
    "迭代法中通常截断误差随迭代减小、舍入误差随迭代累积"
   ]
  ],
  "correct": [
   "A",
   "B",
   "D"
  ],
  "answer": "ABD",
  "explain": "C 错（二者只能减小、不能完全消除）。"
 },
 {
  "id": "4/22-2",
  "board": "板块七　其他",
  "sub": "",
  "type": "single",
  "stem": "对比 3 种训练数据配比下的准确率差异、便于组间对比，最适合的可视化图表是？",
  "options": [
   [
    "A",
    "分组柱状图"
   ],
   [
    "B",
    "雷达图"
   ],
   [
    "C",
    "直方图"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "分组（簇状）柱状图最适合“类别 × 分组”的数值对比。"
 },
 {
  "id": "4/23-5",
  "board": "板块七　其他",
  "sub": "",
  "type": "single",
  "stem": "以下关于凸函数的说法，正确的是？",
  "options": [
   [
    "A",
    "凸函数的局部最小值一定是全局最小值"
   ],
   [
    "B",
    "凸函数的二阶导可以为负"
   ],
   [
    "C",
    "凸函数一定没有最小值"
   ],
   [
    "D",
    "所有多项式函数都是凸函数"
   ]
  ],
  "correct": [
   "A"
  ],
  "answer": "A",
  "explain": "凸性 ⇒ 局部最优即全局最优（凸优化的核心性质）。"
 },
 {
  "id": "3/14-6",
  "board": "板块七　其他",
  "sub": "",
  "type": "single",
  "stem": "MDP：s₁ 执行 a₁ 以概率 1 转移到终止态 s₂ 获得奖励 r，γ=0.9，α=0.1，初始 Q=0。按 Q-learning 更新后 Q(s₁,a₁)=？",
  "options": [
   [
    "A",
    "0.4"
   ],
   [
    "B",
    "0.3"
   ],
   [
    "C",
    "0.2"
   ],
   [
    "D",
    "0.5"
   ]
  ],
  "correct": [
   "C"
  ],
  "answer": "C（0.2）",
  "explain": "Q←Q+α[r+γ·maxQ(s₂)−Q]=0+0.1·(r+0)=0.1r，由 r=2 得 0.2。⚠️（即时奖励 r 的具体值被页面截断，按 r=2 推算）"
 }
];
window.CODING = [
 {
  "id": "4/15-21",
  "board": "编程真题",
  "name": "小红的云服务器带宽预测模型",
  "kp": "手写 AdamW",
  "statement": "线性神经元 y=w₁x₁+w₂x₂+b，初始 w₁=w₂=b=0。对 N 个样本**逐样本**用 AdamW 更新（β₁=0.9, β₂=0.999, λ=0.01, α=0.001, ε=1e-8），梯度 g_{w₁}=2(y_pred−y_true)x₁ 等。输出 N 次更新后的 w₁ w₂ b（6 位小数，银行家舍入）。",
  "approach": "标准 AdamW，对每个参数维护一阶动量 m、二阶动量 v，含偏差校正与解耦权重衰减 λθ。",
  "code": "import sys\ndef main():\n    d=sys.stdin.read().split(); i=0\n    n=int(d[i]); i+=1\n    b1,b2,lam,a,eps=0.9,0.999,0.01,0.001,1e-8\n    w=[0.0,0.0,0.0]                    # w1,w2,b\n    m=[0.0]*3; v=[0.0]*3\n    for t in range(1,n+1):\n        x1,x2,yt=float(d[i]),float(d[i+1]),float(d[i+2]); i+=3\n        yp=w[0]*x1+w[1]*x2+w[2]\n        g=[2*(yp-yt)*x1, 2*(yp-yt)*x2, 2*(yp-yt)]\n        for j in range(3):\n            m[j]=b1*m[j]+(1-b1)*g[j]\n            v[j]=b2*v[j]+(1-b2)*g[j]*g[j]\n            mh=m[j]/(1-b1**t); vh=v[j]/(1-b2**t)\n            w[j]-=a*(mh/(vh**0.5+eps)+lam*w[j])\n    print(f\"{w[0]:.6f} {w[1]:.6f} {w[2]:.6f}\")\nmain()"
 },
 {
  "id": "4/08-21",
  "board": "编程真题",
  "name": "小红的语言模型推理耗时预测",
  "kp": "手写 BGD + Min-Max 归一化 + 权重还原",
  "statement": "3 特征线性回归。流程：① 每列 Min-Max 归一化 x'=(x−min)/(max−min)（max=min 时该列归一为 0）；② 在归一化数据上跑 N 轮**批量梯度下降** w_k←w_k−α·g_k；③ 还原 w'_j=w_j/(max_j−min_j)，w'_0=w_0−Σ_{j=1}^3 w'_j·min_j。输出还原后 w0 w1 w2 w3（2 位小数，银行家舍入）。",
  "approach": "归一化训练数值更稳；训练完用线性变换把权重映射回原始尺度，等价于直接在原尺度回归。梯度按题面 MSE 定义。",
  "code": "import sys\ndef main():\n    d=sys.stdin.read().split(); i=0\n    m=int(d[i]); N=int(d[i+1]); a=float(d[i+2]); i+=3\n    X=[];Y=[]\n    for _ in range(m):\n        X.append([float(d[i]),float(d[i+1]),float(d[i+2])]); Y.append(float(d[i+3])); i+=4\n    mn=[min(r[j] for r in X) for j in range(3)]\n    mx=[max(r[j] for r in X) for j in range(3)]\n    Z=[[(r[j]-mn[j])/(mx[j]-mn[j]) if mx[j]!=mn[j] else 0.0 for j in range(3)] for r in X]\n    w=[0.0]*4                                   # w0,w1,w2,w3\n    for _ in range(N):\n        g=[0.0]*4\n        for k in range(m):\n            e=w[0]+sum(w[j+1]*Z[k][j] for j in range(3))-Y[k]\n            g[0]+=e\n            for j in range(3): g[j+1]+=e*Z[k][j]\n        for j in range(4): w[j]-=a*(2.0/m)*g[j]   # 梯度系数按题面，可能为 1/m 或 2/m\n    wr=[0.0]*4\n    for j in range(3): wr[j+1]=w[j+1]/(mx[j]-mn[j]) if mx[j]!=mn[j] else 0.0\n    wr[0]=w[0]-sum(wr[j+1]*mn[j] for j in range(3))\n    print(\" \".join(f\"{x:.2f}\" for x in wr))\nmain()"
 },
 {
  "id": "3/04-22",
  "board": "编程真题",
  "name": "多项式岭回归",
  "kp": "手写二阶多项式岭回归（矩阵求解）",
  "statement": "N=200 天供水量，M 处缺失（首末日不缺）。对每处缺失，用其**前、后最近的连续真实段**作训练样本，拟合二阶多项式岭回归 ŷ=β₂x²+β₁x+β₀，系数 **β=(XᵀX+λI)⁻¹Xᵀy**（λ=0.1，X 行=[xᵢ², xᵢ, 1]），预测该缺失点。按 Gap 顺序输出 `Gap_i: 预测值`（2 位小数）。",
  "approach": "核心是 3×3 正规方程 + 岭正则，手写 3×3 矩阵求逆即可；难点在“区间确定规则”（向前/向后遇到第一个缺失即为边界）。\n```python",
  "code": ""
 },
 {
  "id": "4/08-22",
  "board": "编程真题",
  "name": "小红的 AI 配送聚类优化",
  "kp": "手写 K-Means + 几何耗时",
  "statement": "K 个服务点、N 个包裹坐标。按题述初始化（按到原点距离排序选种子）→ K-Means 迭代（分配=最近欧氏距离，更新=组内均值，终止阈值 1e-4）→ 路径规划算总耗时（距离/speed×3600，向下取整，单位秒）。",
  "approach": "标准 Lloyd K-Means + 收敛判据；输出为时间整数。N≤100，朴素实现即可。",
  "code": "def kmeans(pts, centers, eps=1e-4):\n    while True:\n        groups=[[] for _ in centers]\n        for p in pts:\n            j=min(range(len(centers)), key=lambda c: (p[0]-centers[c][0])**2+(p[1]-centers[c][1])**2)\n            groups[j].append(p)\n        nc=[]\n        for c,g in zip(centers,groups):\n            nc.append([sum(x)/len(x) for x in zip(*g)] if g else c)\n        if max(((a[0]-b[0])**2+(a[1]-b[1])**2)**0.5 for a,b in zip(centers,nc))<eps: \n            return nc\n        centers=nc"
 },
 {
  "id": "3/04-21",
  "board": "编程真题",
  "name": "用户分群",
  "kp": "手写 K-Means（3 维）",
  "statement": "3 维特征（消费/访问/退货率），给定 K 个初始中心、迭代次数、m 个数据点，输出迭代结束后各中心（每行 3 个，保留 2 位）。",
  "approach": "与 4/08-22 同框架，固定迭代次数版；欧氏距离 d=√Σ(xᵢ−yᵢ)²。",
  "code": "def kmeans_fixed(pts, centers, iters):\n    for _ in range(iters):\n        g=[[] for _ in centers]\n        for p in pts:\n            j=min(range(len(centers)), key=lambda c: sum((p[t]-centers[c][t])**2 for t in range(3)))\n            g[j].append(p)\n        centers=[[sum(col)/len(col) for col in zip(*grp)] if grp else centers[k]\n                 for k,grp in enumerate(g)]\n    return centers"
 },
 {
  "id": "3/14-22",
  "board": "编程真题",
  "name": "小红的智能语音分类器",
  "kp": "手写 KNN",
  "statement": "N 个 3 维带标签样本，给定 K，对目标向量取欧氏距离最近 K 个，多数投票输出类别（题保证边界无平票）。",
  "approach": "算全部距离→排序取前 K→Counter 多数票。N、查询都不大，O(N log N) 足够。",
  "code": "import sys\nfrom collections import Counter\ndef main():\n    d=sys.stdin.read().split(); i=0\n    n=int(d[i]); k=int(d[i+1]); i+=2\n    pts=[]\n    for _ in range(n):\n        pts.append(((float(d[i]),float(d[i+1]),float(d[i+2])), int(d[i+3]))); i+=4\n    q=(float(d[i]),float(d[i+1]),float(d[i+2]))\n    pts.sort(key=lambda it: sum((q[t]-it[0][t])**2 for t in range(3)))\n    print(Counter(l for _,l in pts[:k]).most_common(1)[0][0])\nmain()"
 },
 {
  "id": "4/23-22",
  "board": "编程真题",
  "name": "小红的告警树诊断",
  "kp": "手写 ID3 决策树 + 离散化",
  "statement": "连续指标按阈值二值化（<阈值→0，≥→1）→ 用 0/1 特征训练 ID3 决策树（信息熵 H=−Σpᵢlog₂pᵢ，信息增益 Gain(D,A)=H(D)−Σ(|Dᵥ|/|D|)H(Dᵥ)，选增益最大特征划分）→ 对查询样本同法离散化后沿树预测。",
  "approach": "递归建树（标签纯/无可用特征→叶子，多个最大增益取下标小者），M≤20、N≤1000 朴素递归即可。",
  "code": "import math\ndef entropy(labels):\n    n=len(labels); \n    if n==0: return 0.0\n    from collections import Counter\n    return -sum((c/n)*math.log2(c/n) for c in Counter(labels).values())\ndef build(rows, labels, feats):                 # rows: 0/1 特征行\n    if len(set(labels))<=1: return labels[0]\n    if not feats: return Counter(labels).most_common(1)[0][0]\n    base=entropy(labels); best=None; bg=-1\n    for f in feats:\n        gain=base\n        for v in (0,1):\n            idx=[i for i,r in enumerate(rows) if r[f]==v]\n            gain-=len(idx)/len(rows)*entropy([labels[i] for i in idx])\n        if gain>bg: bg,best=gain,f\n    node={'f':best,0:None,1:None}; rest=[f for f in feats if f!=best]\n    for v in (0,1):\n        idx=[i for i,r in enumerate(rows) if r[best]==v]\n        node[v]=build([rows[i] for i in idx],[labels[i] for i in idx],rest) if idx \\\n                else Counter(labels).most_common(1)[0][0]\n    return node"
 },
 {
  "id": "1/07-21",
  "board": "编程真题",
  "name": "多分类加权指标计算",
  "kp": "手写加权 Precision / Recall / F1",
  "statement": "给预测、真实标签、各类权重（非负且和为 1）。逐类统计 TP/FP/FN→precision_c=TP/(TP+FP)（分母 0 记 0）、recall_c=TP/(TP+FN)、f1_c=2PR/(P+R)（P+R=0 记 0）→加权汇总 Σweights[c]·指标_c。输出 `precision recall f1`（2 位小数）。",
  "approach": "纯统计题，注意分母为 0 的边界与“四舍五入保留 2 位”。",
  "code": "import sys\ndef main():\n    d=sys.stdin.read().split('\\n')\n    pred=list(map(int,d[0].split())); true=list(map(int,d[1].split()))\n    w=list(map(float,d[2].split())); C=len(w)\n    P=R=F=0.0\n    for c in range(C):\n        tp=sum(1 for p,t in zip(pred,true) if p==c and t==c)\n        fp=sum(1 for p,t in zip(pred,true) if p==c and t!=c)\n        fn=sum(1 for p,t in zip(pred,true) if p!=c and t==c)\n        pc=tp/(tp+fp) if tp+fp else 0.0\n        rc=tp/(tp+fn) if tp+fn else 0.0\n        fc=2*pc*rc/(pc+rc) if pc+rc else 0.0\n        P+=w[c]*pc; R+=w[c]*rc; F+=w[c]*fc\n    print(f\"{P:.2f} {R:.2f} {F:.2f}\")\nmain()"
 },
 {
  "id": "3/14-21",
  "board": "编程真题",
  "name": "小红的显存清理挑战",
  "kp": "0/1 背包（达标下界）",
  "statement": "n 个张量，每个有空间值，两种处理（swap / 重算）各有成本，对被清理张量取**较小成本**。选若干张量使释放空间和 ≥ m，求最小总成本；无法达到输出 `error`。",
  "approach": "背包容量截到 m（多释放无妨），dp[j]=释放（封顶 j）的最小成本。",
  "code": "import sys\ndef main():\n    d=sys.stdin.read().split(); i=0\n    m=int(d[i]); n=int(d[i+1]); i+=2\n    space=[int(d[i+k]) for k in range(n)]; i+=n\n    swap =[int(d[i+k]) for k in range(n)]; i+=n\n    recmp=[int(d[i+k]) for k in range(n)]; i+=n\n    cost=[min(swap[k],recmp[k]) for k in range(n)]\n    INF=float('inf'); dp=[INF]*(m+1); dp[0]=0\n    for k in range(n):\n        for s in range(m,-1,-1):\n            if dp[s]<INF:\n                ns=min(m,s+space[k])\n                dp[ns]=min(dp[ns],dp[s]+cost[k])\n    print(dp[m] if dp[m]<INF else \"error\")\nmain()"
 },
 {
  "id": "2/04-21",
  "board": "编程真题",
  "name": "加速优化问题",
  "kp": "约束下最小化（DFS 枚举 / 风险离散化 DP）",
  "statement": "L 个中转段，每段 K 种运输方式（风险, 运费），在**总延误风险 ≤ T** 的前提下求最小总运费。",
  "approach": "段数小可 DFS 枚举每段选择、剪枝风险超阈；规模大则对风险离散化做背包式 DP。",
  "code": "def main():\n    import sys\n    d=sys.stdin.read().split(); i=0\n    L=int(d[i]); T=float(d[i+1]); i+=2\n    segs=[]\n    for _ in range(L):\n        K=int(d[i]); i+=1; opts=[]\n        for _ in range(K):\n            name=d[i]; r=float(d[i+1]); c=float(d[i+2]); i+=3\n            opts.append((r,c))\n        segs.append(opts)\n    best=[float('inf')]\n    def dfs(s,risk,cost):\n        if risk>T+1e-9: return\n        if s==L: best[0]=min(best[0],cost); return\n        for r,c in segs[s]: dfs(s+1,risk+r,cost+c)\n    dfs(0,0.0,0.0)\n    print(f\"{best[0]:.2f}\")\nmain()"
 },
 {
  "id": "2/04-22",
  "board": "编程真题",
  "name": "关闭工位",
  "kp": "选 k 个不相邻元素最小和（打家劫舍变体）",
  "statement": "T 个工位关 k 个，关第 i 个增加偏差 dev[i]（共 T−1 个值），**不能关相邻工位**。求最小总偏差；不可行输出 −1。",
  "approach": "dp[j][last]=已选 j 个、上一个是否选中的最小和；选当前要求上一个未选。",
  "code": "def main():\n    import sys\n    d=sys.stdin.read().split(); i=0\n    T=int(d[i]); k=int(d[i+1]); i+=2\n    dev=[int(d[i+x]) for x in range(T-1)]; INF=float('inf')\n    dp=[[INF,INF] for _ in range(k+1)]; dp[0][0]=0\n    for x in dev:\n        ndp=[[INF,INF] for _ in range(k+1)]\n        for j in range(k+1):\n            for last in (0,1):\n                if dp[j][last]==INF: continue\n                ndp[j][0]=min(ndp[j][0],dp[j][last])          # 不关 x\n                if last==0 and j+1<=k:                          # 关 x（上一个未关）\n                    ndp[j+1][1]=min(ndp[j+1][1],dp[j][last]+x)\n        dp=ndp\n    ans=min(dp[k]); print(ans if ans<INF else -1)\nmain()"
 },
 {
  "id": "1/07-22",
  "board": "编程真题",
  "name": "RAG 系统最大收益",
  "kp": "带有效期的区间 DP",
  "statement": "n 天，每天可【更新并查询】(付 update_cost，得 query_reward，并使后 d 天有效)、【仅查询】(有效期内得 reward，否则 0)、【不做】。求 n 天“总查询收益 − 总更新成本”最大值。",
  "approach": "dp[r]=进入当天时剩余有效天数为 r 的最大净利润，对每天三种动作转移。",
  "code": "def main():\n    import sys\n    d=sys.stdin.read().split(); i=0\n    n=int(d[i]); dd=int(d[i+1]); i+=2\n    uc=[int(d[i+x]) for x in range(n)]; i+=n\n    qr=[int(d[i+x]) for x in range(n)]; i+=n\n    NEG=float('-inf'); dp={0:0}\n    for day in range(n):\n        ndp={}\n        def put(r,v):\n            if ndp.get(r,NEG)<v: ndp[r]=v\n        for r,val in dp.items():\n            put(dd-1, val+qr[day]-uc[day])      # 更新并查询\n            if r>0:\n                put(r-1, val+qr[day])            # 仅查询\n                put(r-1, val)                    # 不做\n            else:\n                put(0, val)\n        dp=ndp\n    print(max(dp.values()))\nmain()"
 },
 {
  "id": "4/15-22",
  "board": "编程真题",
  "name": "大模型推理 Token 调度",
  "kp": "分糖果贪心（candy）",
  "statement": "优先级数组，**≤0 的请求分 0 并作为分隔**；每个有效子段内“相邻评分更高者分更多 token、每人至少 1（相等无约束）”，求总 token 最小。",
  "approach": "按 0 切段，每段做 candy（左右两遍取 max）。",
  "code": "def candy(a):\n    n=len(a); c=[1]*n\n    for i in range(1,n):\n        if a[i]>a[i-1]: c[i]=c[i-1]+1\n    for i in range(n-2,-1,-1):\n        if a[i]>a[i+1]: c[i]=max(c[i],c[i+1]+1)\n    return sum(c)\nimport sys\narr=list(map(int,sys.stdin.read().replace(',',' ').split()))\ntot=0; seg=[]\nfor x in arr:\n    if x<=0: tot+=candy(seg); seg=[]\n    else: seg.append(x)\ntot+=candy(seg); print(tot)"
 },
 {
  "id": "4/22-21",
  "board": "编程真题",
  "name": "小红的推理树平衡链路",
  "kp": "二叉树向下路径和计数（前缀和）",
  "statement": "按层序（队列取非空节点读左右孩子，`None` 为空）建二叉树。统计“平衡路径”数：从**任意节点**开始、每步只能走左/右孩子（始终向下）、**路径节点和 = 0** 的路径条数（答案可能超 32 位）。",
  "approach": "等价 LeetCode 437「向下路径和=target」，DFS 维护根到当前的前缀和哈希表。",
  "code": "import sys\nfrom collections import deque,defaultdict\ndef main():\n    sys.setrecursionlimit(300000)\n    d=sys.stdin.read().split(); n=int(d[0]); v=d[1:1+n]; it=iter(v)\n    tree=[[int(next(it)),-1,-1]]; q=deque([0])\n    while q:\n        u=q.popleft()\n        for side in (1,2):\n            tok=next(it,None)\n            if tok is not None and tok!='None':\n                tree.append([int(tok),-1,-1]); c=len(tree)-1\n                tree[u][side]=c; q.append(c)\n    cnt=0; pref=defaultdict(int); pref[0]=1; TARGET=0\n    def dfs(u,cur):\n        nonlocal cnt\n        if u==-1: return\n        cur+=tree[u][0]; cnt+=pref[cur-TARGET]; pref[cur]+=1\n        dfs(tree[u][1],cur); dfs(tree[u][2],cur); pref[cur]-=1\n    dfs(0,0); print(cnt)\nmain()"
 },
 {
  "id": "4/22-22",
  "board": "编程真题",
  "name": "小红的异常流量传播链",
  "kp": "DAG 最长路（节点权 Users）",
  "statement": "每点有坐标、时间戳 t、负载 w、用户数 Users。曼哈顿距离 ≤ dist 即“直接联动”。**关键节点**：自身+所有直接联动节点的 w 之和 ≥ Wthreshold。关键节点间若可直接联动且 t 严格更小 → 有向边。求最大“传播链”（链上 Users 之和）。",
  "approach": "① 算邻域负载定关键节点；② 严格时间递增 ⇒ DAG，按时间排序做最长路 DP；N≤200 用 O(N²)。",
  "code": "def main():\n    import sys\n    d=sys.stdin.read().split(); i=0\n    N=int(d[i]); dist=int(d[i+1]); W=int(d[i+2]); i+=3\n    P=[tuple(int(d[i+5*r+k]) for k in range(5)) for r in range(N)]; i+=5*N\n    man=lambda a,b: abs(P[a][0]-P[b][0])+abs(P[a][1]-P[b][1])\n    key=[a for a in range(N)\n         if P[a][3]+sum(P[b][3] for b in range(N) if b!=a and man(a,b)<=dist)>=W]\n    key.sort(key=lambda a:P[a][2]); dp={}; best=0\n    for idx,a in enumerate(key):\n        cur=P[a][4]\n        for b in key[:idx]:\n            if P[b][2]<P[a][2] and man(a,b)<=dist: cur=max(cur,dp[b]+P[a][4])\n        dp[a]=cur; best=max(best,cur)\n    print(best)\nmain()"
 },
 {
  "id": "4/23-21",
  "board": "编程真题",
  "name": "小红的示例检索重排",
  "kp": "MMR 最大边际相关性（贪心模拟）",
  "statement": "N 候选（rel, ID）+ 对称相似度矩阵 sim + λ + K。重复 K 轮，每轮在未选中里取 MMR 最大者（S 空时 max 相似度按 0）加入 S：\n`MMR(i)=λ·rel[i] − (1−λ)·max_{j∈S} sim[i][j]`，平票取 ID 较小者。按选择顺序输出 K 个 ID。",
  "approach": "直接 O(K·N²) 贪心模拟即可（N≤1000）。",
  "code": "def main():\n    import sys\n    d=sys.stdin.read().split(); i=0\n    N=int(d[i]); i+=1\n    rel=[0.0]*N; ID=[0]*N\n    for k in range(N): rel[k]=float(d[i]); ID[k]=int(d[i+1]); i+=2\n    sim=[[float(d[i+r*N+c]) for c in range(N)] for r in range(N)]; i+=N*N\n    lam=float(d[i]); K=int(d[i+1])\n    S=[]; used=set(); out=[]\n    for _ in range(K):\n        bi=-1; bv=None\n        for k in range(N):\n            if k in used: continue\n            mx=max((sim[k][j] for j in S), default=0.0)\n            v=lam*rel[k]-(1-lam)*mx\n            if bv is None or v>bv+1e-12 or (abs(v-bv)<=1e-12 and ID[k]<ID[bi]):\n                bv=v; bi=k\n        used.add(bi); S.append(bi); out.append(ID[bi])\n    print(\" \".join(map(str,out)))\nmain()"
 }
];
