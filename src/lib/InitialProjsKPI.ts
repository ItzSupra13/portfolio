import { TargetProject, LearningResource } from '../types/journal';

export const INITIAL_TARGET_PROJECTS: TargetProject[] = [
  {
    id: 'proj-gemm-optimization',
    order: 1,
    title: 'Making Matrix Multiplication go BRRR with CUDA',
    description: 'Progression from naive global memory matmul to trying to beat CUBLAS. Document % of cuBLAS achieved at each milestone on a single GPU.',
    status: 'in-progress',
    targetTimeline: '2 Months',
    techStack: ['CUDA', 'Nsight Compute', 'cuBLAS',],
    notes: 'Definition of done: Written a harness that executes all kernels, times them properly, pushed to >80% cuBLAS parity with written breakdown of memory coalescing, bank conflict elimination, and register pressure and made a blog to store it all',
    repoUrl: 'https://github.com/ItzSupra13/sgemm'
  },
  {
    id: 'proj-transpose-bank-conflicts',
    order: 2,
    title: 'Matrix Transpose Optimization & Bank Conflict Elimination',
    description: 'ReimplemenRoadmat NVIDIA/cuda-samples matrix transpose optimizations (naive → coalesced → bank-conflict-free via +1 shared memory padding). Measure and reproduce bandwidth saturation curves on rented GPUs.',
    status: 'wishlist',
    targetTimeline: 'Weeks 3–5 (Phase 1)',
    techStack: ['CUDA C++', 'Shared Memory Banks', 'Memory Coalescing', 'Nsight Systems'],
    notes: 'Eliminate all 32-way bank conflicts during column store phase by padding `__shared__ float tile[TILE_DIM][TILE_DIM + 1]`. Achieves near peak HBM bandwidth.',
    repoUrl: ''
  },
  {
    id: 'proj-triton-fused',
    order: 3,
    title: 'Fused LayerNorm & Softmax Kernel in Triton vs PyTorch',
    description: 'Write custom fused Triton kernels for LayerNorm and Softmax. Benchmark execution latency and HBM roundtrips against native torch.compile / PyTorch across powers-of-two batch and hidden dimensions.',
    status: 'wishlist',
    targetTimeline: 'Weeks 6–10 (Phase 2)',
    techStack: ['OpenAI Triton', 'Python', 'PyTorch Autograd Extension', 'Nsight Compute Roofline'],
    notes: 'Determine exact crossover point where fused SRAM retention beats PyTorch kernel launch overhead. Verify gradient computation in backwards pass.',
    repoUrl: ''
  },
  {
    id: 'proj-flashattention-scratch',
    order: 4,
    title: 'FlashAttention from Scratch (Forward + Backward) & FA1→FA4 Study',
    description: 'Implement FlashAttention-1 forward pass in Triton using online softmax rescaling. Profile against standard attention in Nsight Compute, calculate theoretical vs achieved arithmetic intensity, and write the architectural delta breakdown for FA2, FA3 (Hopper TMA/WGMMA), and FA4.',
    status: 'wishlist',
    targetTimeline: 'Weeks 8–10 & 14–17 (Phases 2 & 3)',
    techStack: ['Triton', 'CUDA C++', 'Online Softmax', 'Nsight Compute Roofline', 'SRAM Tiling'],
    notes: 'Key insight: Keep intermediates in fast SRAM, reducing slow HBM memory access from O(N^2) to O(N). Avoid materializing the full N×N attention matrix.',
    repoUrl: ''
  },
  {
    id: 'proj-ns-gpu',
    order: 5,
    title: 'A tiny Navier Stokes library (tinyNS)',
    description: 'Build a tiny version of a typical Navier Stokes equation solver found in applications like OpenFOAM using SIMPLE Algorithm as the base, and optimize the combute bound work with GPU Kernels',
    status: 'wishlist',
    targetTimeline: 'Weeks 14–17 (Phase 3)',
    techStack: ['Navier Stokes', 'SIMPLE', 'C++ Templates', 'CFD', 'Modal'],
    notes: 'NS-solver from ground up while keeping specific environments (ex. open lid) and verify speedup with bare algorithm and closest OpenFOAM solver',
    repoUrl: ''
  },
  {
    id: 'proj-fsdp-scaling',
    order: 6,
    title: 'Multi-GPU Distributed Fine-Tuning & Open-Source Infra PR',
    description: 'Fine-tune a 1–3B parameter LLM across multiple GPUs using PyTorch FSDP (ZeRO-3 equivalent). Profile NCCL all-reduce and reduce-scatter collective communication overhead; plot throughput scaling (1→2→4 GPUs). Open and merge a contribution PR into Megatron-LM or DeepSpeed.',
    status: 'wishlist',
    targetTimeline: 'Weeks 18–23 (Phase 4)',
    techStack: ['PyTorch FSDP', 'NCCL', 'DeepSpeed ZeRO', 'Megatron-LM', 'Multi-GPU Profiling'],
    notes: 'Diagnose non-linear scaling gap (comm/comp overlap latency). Identify an open issue or documentation ambiguity in upstream training repos and submit fix.',
    repoUrl: ''
  },
  {
    id: 'proj-vllm-serving-kernel',
    order: 7,
    title: 'Custom Quantization Kernel Shipped into vLLM Serving Engine',
    description: 'Deploy vLLM/SGLang serving a 7B model on cloud GPUs. Benchmark TTFT (p50/p95), TPOT, and throughput under concurrent request loads. Write a custom Triton/CUDA kernel (e.g. FP8/INT4 fused dequant-GEMM or FlashMLA decode attention) and ship it into the serving pipeline, documenting end-to-end latency delta.',
    status: 'wishlist',
    targetTimeline: 'Weeks 24–30 (Phase 5)',
    techStack: ['vLLM Internals', 'PagedAttention', 'KV Cache Block Manager', 'SGLang', 'Triton Kernel'],
    notes: 'The flagship proof-of-work: bridges raw kernel authoring with production inference serving infrastructure.',
    repoUrl: ''
  }
];

export const INITIAL_LEARNING_RESOURCES: LearningResource[] = [
  // Phase 1: Computer Systems, GPU Architecture & CUDA Fundamentals
  {
    id: 'dive',
    title: 'Dive into Systems',
    url: 'https://diveintosystems.org/book/index.html',
    category: 'book',
    authorOrSource: 'Suzanne J. Matthews, Tia Newhall & Kevin C. Webb',
    notes: 'Free online systems textbook covering C programming, binary data representation, computer architecture, x86/ARM assembly, storage & memory hierarchy locality, OS internals, and multicore/parallel computing.',
    tags: ['Computer Systems', 'Memory Hierarchy', 'Architecture', 'Phase 1'],
    dateAdded: '2026-11-13',
    isFavorite: true
  },
  {
    id: 'res-tiny-gpu',
    title: 'adam-maj/tiny-gpu — Minimal GPU Design in Verilog',
    url: 'https://github.com/adam-maj/tiny-gpu',
    category: 'repo',
    authorOrSource: 'Adam Majmudar',
    notes: 'Educational minimal GPU implemented in fewer than 15 documented Verilog files with complete architecture & ISA docs, thread/block dispatcher, SIMD cores, memory controllers, and working matrix add/matmul kernel simulations.',
    tags: ['GPU Architecture', 'Verilog', 'Hardware', 'SIMD', 'Phase 1'],
    dateAdded: '2026-12-19',
    isFavorite: true
  },
  {
    id: 'res-cuda-by-example',
    title: 'CUDA by Example: An Introduction to General-Purpose GPU Programming',
    url: 'https://developer.nvidia.com/cuda-example',
    category: 'book',
    authorOrSource: 'Jason Sanders & Edward Kandrot',
    notes: 'Accessible hands-on on-ramp if PMPP chapters 1–2 feel dense. Covers grid launch configurations, shared memory, and foundational parallel patterns.',
    tags: ['CUDA', 'Beginner', 'Phase 1'],
    dateAdded: '2026-03-01',
    isFavorite: false
  },
  {
    id: 'res-gpu-prog-python-cuda',
    title: 'Hands-On GPU Programming with Python and CUDA',
    url: 'https://github.com/PacktPublishing/Hands-On-GPU-Programming-with-Python-and-CUDA',
    category: 'book',
    authorOrSource: 'Dr. Brian Tuomanen (Packt)',
    notes: 'Practical Python-first introduction to CUDA via PyCUDA covering Amdahl\'s Law, profiling, device functions, warp shuffling, cuBLAS/cuFFT, and building a GPU neural network from scratch (best used alongside PMPP for modern CUDA C++).',
    tags: ['CUDA', 'Python', 'PyCUDA', 'Beginner', 'Phase 1'],
    dateAdded: '2026-12-19',
    isFavorite: false
  },
  {
    id: 'res-pmpp',
    title: 'Programming Massively Parallel Processors: A Hands-on Approach (4th Edition)',
    url: 'https://shop.elsevier.com/books/programming-massively-parallel-processors/hwu/978-0-323-91231-0',
    category: 'book',
    authorOrSource: 'Wen-mei W. Hwu, David B. Kirk & Izzat El Hajj',
    notes: 'The canonical textbook for CUDA fundamentals: hardware execution model, thread warps, memory coalescing, shared memory tiling, and parallel patterns (note: a 5th edition was released in Feb 2026).',
    tags: ['CUDA', 'Textbook', 'Phase 1', 'Hardware Architecture'],
    dateAdded: '2026-03-01',
    isFavorite: true
  },
  {
    id: 'res-gpu-puzzles',
    title: 'Sasha Rush GPU Puzzles (Numba / CUDA)',
    url: 'https://github.com/srush/GPU-Puzzles',
    category: 'practice',
    authorOrSource: 'Sasha Rush (Cornell / Hugging Face)',
    notes: 'Interactive puzzle notebooks teaching thread indexing, guard conditions, shared memory, prefix sums, and matrix multiplication.',
    tags: ['Puzzles', 'Interactive', 'Indexing', 'Phase 1'],
    dateAdded: '2026-03-04',
    isFavorite: false
  },
  {
    id: 'res-cuda-c-guide',
    title: 'NVIDIA CUDA C++ Programming Guide',
    url: 'https://docs.nvidia.com/cuda/cuda-c-programming-guide/',
    category: 'docs',
    authorOrSource: 'NVIDIA Official Documentation',
    notes: 'Primary engineering reference while writing kernels: execution model, warp shuffle primitives, atomic operations, synchronization barriers, and memory consistency.',
    tags: ['Official Docs', 'CUDA Reference', 'Phase 1'],
    dateAdded: '2026-03-02',
    isFavorite: true
  },
  {
    id: 'res-cuda-samples',
    title: 'NVIDIA CUDA Code Samples Repository',
    url: 'https://github.com/NVIDIA/cuda-samples',
    category: 'repo',
    authorOrSource: 'NVIDIA',
    notes: 'Study `matrixMul`, `reduction`, and `transpose` samples line-by-line to understand progressive production optimization steps.',
    tags: ['cuda-samples', 'Reference Code', 'Phase 1'],
    dateAdded: '2026-03-02',
    isFavorite: true
  },

  // Phase 2: Profiling, Roofline Analysis, Triton & Core DL Kernels
  {
    id: 'res-horace-brrr',
    title: 'Making Deep Learning Go Brrr From First Principles',
    url: 'https://horace.io/brrr_intro.html',
    category: 'blog',
    authorOrSource: 'Horace He (Meta PyTorch)',
    notes: 'The single best intuitive guide on compute-bound vs. memory-bandwidth-bound vs. overhead-bound bottlenecks and roofline math.',
    tags: ['Roofline', 'Horace He', 'Core Reading', 'Phase 2'],
    dateAdded: '2026-03-05',
    isFavorite: true
  },
  {
    id: 'res-nsight-compute',
    title: 'NVIDIA Nsight Compute Profiling Documentation',
    url: 'https://docs.nvidia.com/nsight-compute/',
    category: 'docs',
    authorOrSource: 'NVIDIA',
    notes: 'Learn to read Speed-of-Light (SOL) throughput bars, warp stall reasons, memory hierarchy charts, and the Compute vs. Memory Roofline chart.',
    tags: ['Nsight Compute', 'Profiling', 'Phase 2'],
    dateAdded: '2026-03-05',
    isFavorite: true
  },
  {
    id: 'dl-sys',
    title: 'CMU 10-414/714: Deep Learning Systems — Algorithms and Implementation',
    url: 'https://dlsyscourse.org/',
    category: 'course',
    authorOrSource: 'Zico Kolter & Tianqi Chen (Carnegie Mellon University)',
    notes: 'Foundational systems course where you build the Needle deep learning library from scratch in Python and C++/CUDA: automatic differentiation, NN modules/optimizers, custom CPU/CUDA NDArray backends, and CNNs/RNNs.',
    tags: ['CMU', 'DL Systems', 'Autodiff', 'CUDA Backend', 'From Scratch', 'Phase 2'],
    dateAdded: '2026-11-13',
    isFavorite: true
  },
  {
    id: 'res-leetgpu',
    title: 'LeetGPU — GPU Programming Challenges',
    url: 'https://leetgpu.com/challenges',
    category: 'practice',
    authorOrSource: 'LeetGPU',
    notes: 'Interactive GPU kernel coding challenges supporting CUDA, Triton, PyTorch, Mojo, CuTe DSL, and JAX with execution on real GPUs and leaderboard benchmarking.',
    tags: ['LeetGPU', 'Practice', 'Problem Solving', 'Phase 2'],
    dateAdded: '2026-03-04',
    isFavorite: true
  },
  {
    id: 'res-triton-tutorials',
    title: 'OpenAI Triton Official Tutorials & Documentation',
    url: 'https://triton-lang.org/main/getting-started/tutorials/index.html',
    category: 'docs',
    authorOrSource: 'Triton Authors (Philippe Tillet et al.)',
    notes: 'Work through the tutorials in order: Vector Add, Fused Softmax, Matrix Multiplication, LayerNorm, Fused Attention, Grouped GEMM, and Persistent Matmul.',
    tags: ['Triton', 'OpenAI', 'Python Kernels', 'Phase 2'],
    dateAdded: '2026-03-06',
    isFavorite: true
  },
  {
    id: 'res-llm-c',
    title: 'karpathy/llm.c — LLM Training in Simple, Raw C/CUDA',
    url: 'https://github.com/karpathy/llm.c',
    category: 'repo',
    authorOrSource: 'Andrej Karpathy',
    notes: 'Raw CUDA kernels for GPT-2 training with zero framework bloat. Study the standalone kernel implementations in `dev/cuda`.',
    tags: ['llm.c', 'Karpathy', 'GPT-2', 'Clean Kernels', 'Phase 2'],
    dateAdded: '2026-03-03',
    isFavorite: true
  },

  // Phase 3: Frontier Kernel Engineering — Transformer Kernels, FlashAttention, CuTe & Hopper/Blackwell
  {
    id: 'res-cuda-for-llms',
    title: 'CUDA for LLMs: Building Fast Transformer Kernels',
    url: 'https://www.manning.com/books/cuda-for-llms',
    category: 'book',
    authorOrSource: 'Elliot Arledge (Manning)',
    notes: 'Profiling-driven guide to porting a Transformer to CUDA (companion code: `github.com/Infatoshi/book.cu`): GEMV decoding, fused warp-shuffled softmax, 1D/2D blocktiled GEMM, WMMA/WGMMA Tensor Cores, FlashAttention, quantization, CUTLASS, and NCCL parallelism.',
    tags: ['CUDA', 'LLMs', 'Tensor Cores', 'FlashAttention', 'Phase 3'],
    dateAdded: '2026-12-19',
    isFavorite: true
  },
  {
    id: 'res-umar-jamil-fa',
    title: 'Flash Attention Derived and Coded from First Principles with Triton (Python)',
    url: 'https://www.youtube.com/watch?v=zy8ChVd_oTM',
    category: 'video',
    authorOrSource: 'Umar Jamil',
    notes: 'Step-by-step mathematical derivation and Triton implementation bridging standard attention to online softmax tiling and IO-aware SRAM management.',
    tags: ['FlashAttention', 'Umar Jamil', 'Triton', 'SRAM Tiling', 'Phase 3'],
    dateAdded: '2026-03-06',
    isFavorite: true
  },
  {
    id: 'res-flashattention-repo',
    title: 'Dao-AILab/flash-attention (FA1, FA2, and FA3 Hopper)',
    url: 'https://github.com/Dao-AILab/flash-attention',
    category: 'repo',
    authorOrSource: 'Tri Dao et al. (Stanford / Princeton)',
    notes: 'Study `flash_attn_triton.py` first, then inspect the C++/CUTLASS implementations for FA2 and FA3 async Hopper TMA/WGMMA pipelines.',
    tags: ['FlashAttention', 'Tri Dao', 'Phase 3 Frontier'],
    dateAdded: '2026-03-07',
    isFavorite: true
  },
  {
    id: 'res-cutlass-cute',
    title: 'NVIDIA CUTLASS & CuTe Layout Algebra Documentation',
    url: 'https://github.com/NVIDIA/cutlass/tree/main/media/docs/cpp/cute',
    category: 'docs',
    authorOrSource: 'NVIDIA CUTLASS Team',
    notes: 'Master CuTe layout algebra: Shape, Stride, Hierarchical Layouts, Tensors, MMA atoms, TMA tensors, and Copy/GEMM partitioning for Tensor Cores.',
    tags: ['CUTLASS', 'CuTe', 'Layout Algebra', 'Phase 3'],
    dateAdded: '2026-03-08',
    isFavorite: true
  },
  {
    id: 'res-deepgemm-flashmla',
    title: 'DeepSeek-AI/DeepGEMM — Clean FP8/BF16 GEMM Kernel Library',
    url: 'https://github.com/deepseek-ai/DeepGEMM',
    category: 'repo',
    authorOrSource: 'DeepSeek-AI',
    notes: 'Lightweight, readable dense and MoE grouped GEMM library (FP8/FP4/BF16) for NVIDIA Hopper (SM90) and Blackwell (SM100) using TMA and fine-grained scaling.',
    tags: ['DeepSeek', 'DeepGEMM', 'FP8', 'Hopper', 'Blackwell', 'Phase 3 Frontier'],
    dateAdded: '2026-03-08',
    isFavorite: true
  },
  {
    id: 'res-gpu-mode',
    title: 'GPU MODE (CUDA MODE) Lecture Series & Materials',
    url: 'https://github.com/gpu-mode/lectures',
    category: 'video',
    authorOrSource: 'GPU MODE Community (YouTube & GitHub)',
    notes: 'Practitioner-level lecture notebooks, slides, and walkthroughs covering CUDA, Triton, SASS/PTX, CUTLASS, CuTe, FlashAttention, NCCL, and LLM serving optimizations.',
    tags: ['GPU MODE', 'YouTube', 'Practitioner Community', 'Phase 3 Frontier'],
    dateAdded: '2026-03-03',
    isFavorite: true
  },
  {
    id: 'res-agentic-gpu-mlsys',
    title: 'Agentic GPU Programming for MLSys',
    url: 'https://mlc.ai/agentic-gpu-programming-for-mlsys/chapters/overview.html',
    category: 'book',
    authorOrSource: 'MLC Community (Tianqi Chen et al., CMU)',
    notes: 'Open-source companion book on pairing ML compiler infrastructure with coding agents for iterative GPU kernel optimization: minimal IRs (TIRx), domain-specific compiler analysis, kernel knowledge bases, benchmarking/profiling (KCoral), and agent workflows.',
    tags: ['Agentic GPU Programming', 'MLC', 'TIRx', 'Compilers', 'Phase 3 Frontier'],
    dateAdded: '2026-12-19',
    isFavorite: true
  },
  {
    id: 'res-kernelbench',
    title: 'ScalingIntelligence/KernelBench — Can LLMs Write Efficient GPU Kernels?',
    url: 'https://github.com/ScalingIntelligence/KernelBench',
    category: 'repo',
    authorOrSource: 'Scaling Intelligence Lab (Stanford)',
    notes: 'ICML 2025 benchmark and evaluation toolkit testing LLM-generated GPU kernel correctness and speedup (`fast_p`) against PyTorch across 250+ tasks (CUDA, Triton, CuTe, TileLang).',
    tags: ['KernelBench', 'AI Kernels', 'Benchmarking', 'Phase 3 Frontier'],
    dateAdded: '2026-03-09',
    isFavorite: false
  },

  // Phase 4: Quantitative AI Infra, Multi-GPU Communication & Distributed Training
  {
    id: 'res-ai-infra-book',
    title: 'Understanding AI Infra: Quantitative Analysis & System Design',
    url: 'https://bojieli.github.io/ai-infra-book/',
    category: 'book',
    authorOrSource: 'Bojie Li (Chinese original + English community edition)',
    notes: 'First-principles quantitative AI systems book deriving LLM inference and training architecture from hardware limits and data movement across 12 chapters: resource accounting, attention/MoE workloads, accelerators, operator/runtime fusion, supernodes, datacenter networking, inference optimization, distributed serving, training, and scheduling (with Python calculators & experiments).',
    tags: ['AI Infra', 'Quantitative Analysis', 'Inference Systems', 'Distributed ML', 'Phase 4'],
    dateAdded: '2026-12-19',
    isFavorite: true
  },
  {
    id: 'llm-from-scratch',
    title: 'Stanford CS336: Language Modeling from Scratch',
    url: 'https://cs336.stanford.edu/',
    category: 'course',
    authorOrSource: 'Tatsunori Hashimoto & Percy Liang (Stanford)',
    notes: 'Systems-intensive course with minimal scaffolding: build a Transformer LM from scratch, write a Triton FlashAttention-2 kernel, implement distributed training, fit scaling laws, curate pretraining data, and run reasoning RL.',
    tags: ['Stanford', 'CS336', 'From Scratch', 'Triton', 'Distributed Training', 'Phase 4'],
    dateAdded: '2026-11-13',
    isFavorite: true
  },
  {
    id: 'res-ultrascale-playbook',
    title: 'The Ultra-Scale Playbook: Training LLMs on GPU Clusters',
    url: 'https://huggingface.co/spaces/nanotron/ultrascale-playbook',
    category: 'docs',
    authorOrSource: 'Hugging Face (Nanotron Team)',
    notes: 'Interactive guide backed by 4,000+ scaling experiments up to 512 GPUs covering 5D parallelism (DP/ZeRO, TP, SP, CP, PP), memory breakdowns, and compute-communication overlap.',
    tags: ['FSDP', 'ZeRO', 'Distributed Training', 'Phase 4'],
    dateAdded: '2026-03-10',
    isFavorite: true
  },
  {
    id: 'dist-ml',
    title: 'Distributed ML Systems — IBGDA & GPU Communication',
    url: 'https://uccl-project.github.io/distml/gpu-communication/ibgda/',
    category: 'docs',
    authorOrSource: 'Yang Zhou & UCCL Community',
    notes: 'Chapter on InfiniBand GPUDirect Async (IBGDA) enabling GPU threads to directly drive RDMA NICs—part of a 23-chapter open book covering NVLink, RDMA, NCCL, DeepEP, 5D parallelism, kernel-comm overlapping, and TPU/Trainium interconnects.',
    tags: ['IBGDA', 'RDMA', 'Distributed ML', 'GPU Communication', 'Phase 4'],
    dateAdded: '2026-11-13',
    isFavorite: true
  },
  {
    id: 'res-stas-ml-eng',
    title: 'Machine Learning Engineering Open Book',
    url: 'https://github.com/stas00/ml-engineering',
    category: 'book',
    authorOrSource: 'Stas Bekman (ex-Hugging Face BigScience)',
    notes: 'Practical field manual on large-scale multi-GPU training: debugging OOMs, NCCL hangs/timeouts, stragglers, networking diagnostics, and cluster hardware health checks.',
    tags: ['Troubleshooting', 'NCCL', 'Multi-GPU', 'Phase 4'],
    dateAdded: '2026-03-10',
    isFavorite: true
  },

  // Phase 5: LLM Inference Engineering, Serving Engines & Model Efficiency
  {
    id: 'res-pagedattention-paper',
    title: 'Efficient Memory Management for Large Language Model Serving with PagedAttention',
    url: 'https://arxiv.org/abs/2309.06180',
    category: 'paper',
    authorOrSource: 'Woosuk Kwon et al. (UC Berkeley / vLLM)',
    notes: 'Foundational paper introducing OS-inspired virtual memory paging to KV cache management, virtually eliminating memory fragmentation in LLM serving.',
    tags: ['vLLM', 'PagedAttention', 'Paper', 'Phase 5'],
    dateAdded: '2026-03-11',
    isFavorite: true
  },
  {
    id: 'inside-nano-vllm',
    title: 'Inside nano-vLLM',
    url: 'https://junupark.xyz/mlsys-notes/notes-inference-engine-inside-nano-vllm.html',
    category: 'blog',
    authorOrSource: 'Junu Park (mlsys-notes)',
    notes: 'Code-level dissection of nano-vLLM, a lightweight vLLM implementation built from scratch for offline inference based on the vLLM V0 architecture.',
    tags: ['vLLM', 'nano-vLLM', 'Inference Engine', 'Phase 5'],
    dateAdded: '2026-04-12',
    isFavorite: true
  },
  {
    id: 'pract',
    title: 'Tiny-LLM — Build an LLM Serving System with MLX',
    url: 'https://skyzh.github.io/tiny-llm/',
    category: 'course',
    authorOrSource: 'Alex Chi Z. (skyzh)',
    notes: 'Four-week hands-on systems course implementing a Qwen3 serving engine (mini-vLLM) on Apple Silicon: RoPE/GQA/RMSNorm, chunked KV cache, quantized matvec & SIMD Metal kernels, continuous batching, paged KV FlashAttention, and a coding agent.',
    tags: ['Tiny-LLM', 'Inference Engine', 'MLX', 'Metal', 'Phase 5'],
    dateAdded: '2026-11-13',
    isFavorite: true
  },
  {
    id: 'zero-to-sglang',
    title: 'Zero to SGLang: Build SGLang from Scratch',
    url: 'https://datawhalechina.github.io/zero-to-sglang/eng/',
    category: 'course',
    authorOrSource: 'Datawhale & RadixArk',
    notes: 'Hands-on bilingual course progressing from inference fundamentals (prefill vs. decode, KV cache) to writing a mini-SGLang engine by hand, reading real SGLang internals, and profiling/contributing PRs.',
    tags: ['SGLang', 'Inference Engine', 'KV Cache', 'Phase 5'],
    dateAdded: '2026-03-12',
    isFavorite: true
  },
  {
    id: 'res-vllm-repo',
    title: 'vLLM: High-Throughput and Memory-Efficient LLM Serving Engine',
    url: 'https://github.com/vllm-project/vllm',
    category: 'repo',
    authorOrSource: 'vLLM Project Authors',
    notes: 'Production LLM inference engine. Study the KV cache block manager, continuous batching scheduler, and custom PagedAttention kernels for source-level mastery.',
    tags: ['vLLM', 'Source Reading', 'Inference Engine', 'Phase 5'],
    dateAdded: '2026-03-11',
    isFavorite: true
  },
  {
    id: 'res-sglang-repo',
    title: 'SGLang: Fast Serving Framework with RadixAttention',
    url: 'https://github.com/sgl-project/sglang',
    category: 'repo',
    authorOrSource: 'Lianmin Zheng et al. (LMSYS / SGLang Team)',
    notes: 'High-performance LLM and multimodal serving framework. Examine RadixAttention prefix-caching trees, zero-overhead CPU scheduling, and structured output decoding.',
    tags: ['SGLang', 'RadixAttention', 'Prefix Caching', 'Phase 5'],
    dateAdded: '2026-03-12',
    isFavorite: true
  },
  {
    id: 'eff-ml',
    title: 'MIT 6.5940: TinyML and Efficient AI Computing (Fall 2026)',
    url: 'https://hanlab.mit.edu/courses/2026-fall-65940',
    category: 'course',
    authorOrSource: 'Song Han & Shang Yang (MIT Han Lab)',
    notes: 'PhD-level course on efficient AI systems and edge/laptop LLM deployment with 5 hands-on labs: GPU basics & FlashAttention profiling, pruning, neural architecture search, quantization, and on-device LLM deployment.',
    tags: ['MIT', 'Efficient AI', 'Quantization', 'Pruning', 'On-Device ML', 'Phase 5'],
    dateAdded: '2026-11-13',
    isFavorite: true
  },

  // Phase 6: AI Hardware Architecture & Hardware/Software Co-Design (Deepening Track)
  {
    id: 'ai-ha',
    title: 'EEO616: Artificial Intelligence Hardware Architectures',
    url: 'https://www.ee.iitb.ac.in/academics/courses/EEO616/',
    category: 'course',
    authorOrSource: 'Department of Electrical Engineering, IIT Bombay',
    notes: 'Graduate hardware architecture syllabus covering on-chip buffers vs. DRAM/HBM memory systems, data reuse and locality optimization, in-memory and near-memory computing, and beyond-CMOS AI fabrics.',
    tags: ['AI Hardware', 'HBM', 'Memory Hierarchy', 'IIT Bombay', 'Phase 6'],
    dateAdded: '2026-11-13',
    isFavorite: true
  },
  {
    id: 'res-ai-hardware-accelerators',
    title: 'Artificial Intelligence and Hardware Accelerators',
    url: 'https://doi.org/10.1007/978-3-031-22170-5',
    category: 'book',
    authorOrSource: 'Ashutosh Mishra, Jaekwang Cha, Hyunbin Park & Shiho Kim (Eds., Springer)',
    notes: 'Survey bridging AI algorithms and custom hardware accelerator architectures across standalone compute, cloud/server inference & training, configurable FPGAs, mobile SoCs, and autonomous vehicle platforms.',
    tags: ['AI Hardware', 'Accelerators', 'FPGA', 'Hardware Architecture', 'Phase 6'],
    dateAdded: '2026-12-19',
    isFavorite: true
  },
  {
    id: 'res-hw-sw-codesign',
    title: 'A Practical Introduction to Hardware/Software Codesign (2nd Edition)',
    url: 'https://schaumont.wpi.edu/textbook.html',
    category: 'book',
    authorOrSource: 'Patrick R. Schaumont (Springer)',
    notes: 'Systematic textbook on combining sequential software with spatial custom hardware: data-flow/control-flow analysis of C programs, custom datapaths (FSMD), on-chip buses, hardware/software interfaces, and FPGA SoC design.',
    tags: ['HW/SW Codesign', 'Architecture', 'Dataflow', 'SoC', 'Phase 6'],
    dateAdded: '2026-12-19',
    isFavorite: false
  },

  // Phase 7: Broader LLM Architecture, Agents, Interpretability & Interview Prep (Parallel / Optional)
  {
    id: 'llm-stanford',
    title: 'Stanford CME 295: Transformers & Large Language Models',
    url: 'https://cme295.stanford.edu/syllabus/',
    category: 'course',
    authorOrSource: 'Afshine Amidi & Shervine Amidi (Stanford)',
    notes: 'Full syllabus with slides, cheatsheets, and recorded lectures covering Transformers, MoE/GQA/RoPE, pretraining/LoRA, RL (PPO/GRPO), LLM systems (FlashAttention, KV caching, speculative decoding), agents, and evals.',
    tags: ['Stanford', 'Transformers', 'LLMs', 'LLM Systems'],
    dateAdded: '2026-11-13',
    isFavorite: true
  },
  {
    id: 'llm-georgia-tech',
    title: 'CS 8803-LLM: Large Language Models (Spring 2026)',
    url: 'https://cocoxu.github.io/CS8803-LLM-spring2026/',
    category: 'course',
    authorOrSource: 'Wei Xu (Georgia Tech)',
    notes: 'Research-paper-first graduate seminar spanning pretraining, MoE, Multi-Head Latent Attention (MLA), RL (DPO/GRPO), agent harnesses, test-time scaling, linear transformers, diffusion LMs, and interpretability.',
    tags: ['LLMs', 'Research Papers', 'Georgia Tech', 'Course'],
    dateAdded: '2026-11-13',
    isFavorite: true
  },
  {
    id: 'eng-ai-agents',
    title: 'Stanford CS329Z: Engineering AI Agents',
    url: 'https://cs329z.stanford.edu/',
    category: 'course',
    authorOrSource: 'Diyi Yang, Michael Ryan & John Yang (Stanford)',
    notes: 'Graduate engineering course on compound AI and agentic systems: workflows vs. agents, context engineering, tool use & MCP, open-source agent harnesses, memory architectures (MemGPT), multi-agent orchestration, and evals.',
    tags: ['Stanford', 'AI Agents', 'Context Engineering', 'Evaluation'],
    dateAdded: '2026-11-13',
    isFavorite: true
  },
  {
    id: 'mech-int-1',
    title: 'Learn Mechanistic Interpretability (Inside the Black Box)',
    url: 'https://mechinterp.neuralavb.com/',
    category: 'book',
    authorOrSource: 'Avishek Biswas (Neural Breakdown with AVB)',
    notes: 'Interactive online book and reproducible code series explaining mechanistic interpretability from first principles: superposition, transformer internals, activation patching, sparse autoencoders, and steering.',
    tags: ['Mechanistic Interpretability', 'Superposition', 'Activation Patching', 'Steering'],
    dateAdded: '2026-11-13',
    isFavorite: true
  },
  {
    id: 'ant-mech-int',
    title: 'Transformer Circuits Thread — Anthropic Interpretability Research',
    url: 'https://transformer-circuits.pub/',
    category: 'paper',
    authorOrSource: 'Anthropic Interpretability Team',
    notes: 'Web-first research publication series reverse-engineering transformer internals, covering circuits, superposition, sparse autoencoders, attribution graphs, attention visualization, and LLM biology.',
    tags: ['Mechanistic Interpretability', 'Anthropic', 'Circuits', 'Research'],
    dateAdded: '2026-11-13',
    isFavorite: true
  },
  {
    id: 'buncho',
    title: 'Buncho — AI, ML & GenAI Interview Practice',
    url: 'https://www.buncho.live/',
    category: 'practice',
    authorOrSource: 'Ritesh Patel (Buncho)',
    notes: 'Interview prep platform with 900+ AI/ML practice problems, real interview round breakdowns, and structured role roadmaps across LLM foundations, RAG, agents, fine-tuning, evaluation, and AI system design.',
    tags: ['Interview Prep', 'Practice', 'AI System Design', 'ML Engineering'],
    dateAdded: '2026-11-13',
    isFavorite: true
  }
];