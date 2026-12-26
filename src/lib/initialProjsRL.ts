import { TargetProject, LearningResource } from '../types/journal';

export const INITIAL_TARGET_PROJECTS: TargetProject[] = [
  {
    id: 'proj-cartpole',
    order: 1,
    title: 'RL on Simple CartPole',
    description: 'Classic inverted pendulum balance using Gymnasium CartPole-v1. Compare policy gradients (REINFORCE) with tabular discretization and DQN.',
    status: 'in-progress',
    targetTimeline: 'Days 01–20',
    techStack: ['Gymnasium', 'PyTorch', 'DQN', 'REINFORCE'],
    notes: 'Goal: Benchmark sample efficiency with and without baseline subtraction on angle error.',
    repoUrl: ''
  },
  {
    id: 'proj-snake',
    order: 2,
    title: 'RL on Snake with Pygame',
    description: 'Custom 2D grid Snake environment wrapped with Gymnasium API. Train vision and state-vector agents to navigate and consume food without collisions.',
    status: 'wishlist',
    targetTimeline: 'Days 21–35',
    techStack: ['Pygame', 'Gymnasium API', 'DQN', 'Experience Replay'],
    notes: 'Design dense reward shaping vs sparse rewards (+10 food, -10 death, +0.1 toward food).',
    repoUrl: ''
  },
  {
    id: 'proj-library',
    order: 3,
    title: 'Portable Micro-RL Python Library',
    description: 'Build a lightweight, clean, python-portable RL micro-library (zero bloat, minimal dependencies). Use it directly to train the Pygame Snake agent.',
    status: 'wishlist',
    targetTimeline: 'Days 35–50',
    techStack: ['Python', 'NumPy / PyTorch', 'Wheel Packaging', 'Modular Replay Buffer'],
    notes: 'Architect clean abstractions: Env, Agent, Policy, ReplayBuffer, Loss. Test portability across environments.',
    repoUrl: ''
  },
  {
    id: 'proj-rlhf',
    order: 4,
    title: 'RLHF & DPO on Language Models',
    description: 'Experiment with preference tuning: pairwise reward model training, PPO generation loops with KL penalties, and Direct Preference Optimization (DPO).',
    status: 'wishlist',
    targetTimeline: 'Days 81–95',
    techStack: ['HuggingFace TRL', 'PyTorch', 'DPO', 'Reward Modeling'],
    notes: 'Fine-tune a small open model (e.g. Qwen / Llama 1B) on instruction pairs and measure reward hacking.',
    repoUrl: ''
  },
  {
    id: 'proj-fruitfly',
    order: 5,
    title: 'Fruit Fly Connectome Plays Flappy Bird',
    description: 'Bio-inspired neural connectome / spiking network modeling Drosophila melanogaster sensory-motor circuits to flap through obstacles.',
    status: 'wishlist',
    targetTimeline: 'Days 90–100',
    techStack: ['Connectome / SNN', 'Flappy Bird Gym', 'Neuromorphic RL', 'Hebbian Plasticity'],
    notes: 'Investigate optic flow sensing and motion detectors (T4/T5 neurons) mapped to flap actuation.',
    repoUrl: ''
  }
];

export const INITIAL_LEARNING_RESOURCES: LearningResource[] = [
  // 1. RL Intuition & Foundations
  {
    id: 'res-karpathy-pong',
    title: 'Deep Reinforcement Learning: Pong from Pixels',
    url: 'http://karpathy.github.io/2016/05/31/rl/',
    category: 'blog',
    authorOrSource: 'Andrej Karpathy',
    notes: 'Best intuitive on-ramp before diving into heavy theory: explains policy gradients from scratch with a ~130-line raw NumPy implementation playing Atari Pong.',
    tags: ['Policy Gradients', 'Karpathy', 'NumPy', 'Atari', 'Foundations'],
    dateAdded: '2026-03-03',
    isFavorite: true
  },
  {
    id: 'res-david-silver',
    title: 'DeepMind x UCL: Introduction to Reinforcement Learning',
    url: 'https://www.youtube.com/playlist?list=PLqYmG7hTraZDM-OYHWgPebj2MfCFzFObQ',
    category: 'video',
    authorOrSource: 'David Silver (DeepMind / UCL)',
    notes: '10 foundational video lectures (~16.5 hours) covering MDPs, dynamic programming, Monte Carlo & TD learning, value function approximation, policy gradients, planning, and exploration.',
    tags: ['Video', 'UCL', 'DeepMind', 'Lecture Series', 'Foundations'],
    dateAdded: '2026-03-01',
    isFavorite: true
  },
  {
    id: 'res-sutton-barto',
    title: 'Reinforcement Learning: An Introduction (2nd Edition)',
    url: 'http://incompleteideas.net/book/the-book-2nd.html',
    category: 'book',
    authorOrSource: 'Richard S. Sutton & Andrew G. Barto',
    notes: 'The canonical RL textbook (free PDF, errata, and slides): bandits, MDPs, Bellman optimality equations, tabular methods, eligibility traces, and function approximation.',
    tags: ['Foundations', 'MDPs', 'Theory', 'Textbook'],
    dateAdded: '2026-03-01',
    isFavorite: true
  },
  {
    id: 'res-lilian-rl',
    title: 'A (Long) Peek into Reinforcement Learning',
    url: 'https://lilianweng.github.io/posts/2018-02-19-rl-overview/',
    category: 'blog',
    authorOrSource: 'Lilian Weng (Lil\'Log)',
    notes: 'High-signal mathematical consolidation bridging MDPs, Bellman expectation/optimality equations, dynamic programming, MC/TD control, and modern deep RL algorithm families.',
    tags: ['LilLog', 'Survey', 'Math Derivations', 'Foundations'],
    dateAdded: '2026-03-04',
    isFavorite: false
  },
  {
    id: 'res-lilian-rl',
    title: 'Reinforcement Learning from Verifiable Rewards',
    url: 'https://rlvrbook.com/',
    category: 'blog',
    authorOrSource: 'Kian Kyars',
    notes: 'High-signal mathematical consolidation bridging MDPs, Bellman expectation/optimality equations, dynamic programming, MC/TD control, and modern deep RL algorithm families.',
    tags: ['LilLog', 'Survey', 'Math Derivations', 'Foundations'],
    dateAdded: '2026-03-04',
    isFavorite: false
  },
  // 2. Deep RL & Implementation Craft
  {
    id: 'res-spinning-up',
    title: 'Spinning Up in Deep RL',
    url: 'https://spinningup.openai.com/',
    category: 'course',
    authorOrSource: 'OpenAI (Joshua Achiam)',
    notes: 'Structured educational bridge from theory to code: clear derivations, curated key-papers list, and reference implementations of VPG, TRPO, PPO, DDPG, TD3, and SAC.',
    tags: ['OpenAI', 'Deep RL', 'Policy Gradients', 'PyTorch', 'Reference Code'],
    dateAdded: '2026-03-02',
    isFavorite: true
  },
  {
    id: 'res-cleanrl',
    title: 'CleanRL: High-Quality Single-File Deep RL Implementations',
    url: 'https://github.com/vwxyzjn/cleanrl',
    category: 'repo',
    authorOrSource: 'Shengyi Huang et al.',
    notes: 'Standalone single-file PyTorch & JAX implementations (PPO, DQN, C51, DDPG, TD3, SAC, PPG, RND) with Weights & Biases / TensorBoard tracking and benchmarked learning curves.',
    tags: ['CleanRL', 'GitHub', 'PPO', 'DQN', 'SAC', 'PyTorch', 'JAX'],
    dateAdded: '2026-03-05',
    isFavorite: true
  },
  {
    id: 'res-ppo-37-details',
    title: 'The 37 Implementation Details of Proximal Policy Optimization',
    url: 'https://iclr-blog-track.github.io/2022/03/25/ppo-implementation-details/',
    category: 'blog',
    authorOrSource: 'Shengyi Huang et al. (ICLR Blog Track)',
    notes: 'Direct companion to CleanRL dissecting the subtle engineering details (orthogonal initialization, advantage normalization, value loss clipping, continuous-action robotics tricks) that make or break PPO from scratch.',
    tags: ['PPO', 'Implementation Details', 'CleanRL', 'Deep RL', 'Engineering'],
    dateAdded: '2026-12-19',
    isFavorite: true
  },
  {
    id: 'res-rl-debugging',
    title: 'Debugging RL, Without the Agonizing Pain',
    url: 'https://andyljones.com/posts/rl-debugging.html',
    category: 'blog',
    authorOrSource: 'Andy Jones',
    notes: 'Practical field manual for isolating subtle RL bugs using minimal probe environments that verify value loss, backprop, discounting, and policy updates one layer at a time.',
    tags: ['Debugging', 'Deep RL', 'Probe Environments', 'Engineering'],
    dateAdded: '2026-12-19',
    isFavorite: true
  },
  {
    id: 'res-rl-hard',
    title: 'Deep Reinforcement Learning Doesn\'t Work Yet',
    url: 'https://www.alexirpan.com/2018/02/14/rl-hard.html',
    category: 'blog',
    authorOrSource: 'Alex Irpan',
    notes: 'Grounded analysis of sample inefficiency, reward hacking, local optima, and hyperparameter fragility—essential calibration before applying RL to real physical systems.',
    tags: ['Deep RL', 'Failure Modes', 'Reward Hacking', 'Engineering'],
    dateAdded: '2026-12-19',
    isFavorite: false
  },
  {
    id: 'res-berkeley-cs285',
    title: 'UC Berkeley CS 185/285: Deep Reinforcement Learning',
    url: 'https://rail.eecs.berkeley.edu/deeprlcourse/',
    category: 'course',
    authorOrSource: 'Sergey Levine (UC Berkeley RAIL)',
    notes: 'Graduate deep RL course with recorded lectures and coding homeworks spanning imitation learning, policy gradients, actor-critic, Q-learning, model-based RL, control as inference, inverse RL, exploration, and meta-RL.',
    tags: ['UC Berkeley', 'CS285', 'Deep RL', 'Model-Based RL', 'Imitation Learning'],
    dateAdded: '2026-12-19',
    isFavorite: true
  },
  {
    id: 'res-stanford-cs224r',
    title: 'Stanford CS 224R: Deep Reinforcement Learning',
    url: 'https://cs224r.stanford.edu/',
    category: 'course',
    authorOrSource: 'Chelsea Finn (Stanford)',
    notes: 'Applied graduate deep RL course explicitly emphasizing robotics/motor control and LLM RL (including a default LLM RL project), covering imitation learning, offline RL, goal-conditioned RL, and meta-RL in PyTorch.',
    tags: ['Stanford', 'CS224R', 'Deep RL', 'Robotics', 'LLM RL'],
    dateAdded: '2026-12-19',
    isFavorite: true
  },

  // 3A. Frontier Track — LLM RL Post-Training & Reasoning
  {
    id: 'res-rlhf-book',
    title: 'RLHF Book: Reinforcement Learning from Human Feedback and LLM Post-Training',
    url: 'https://rlhfbook.com/',
    category: 'book',
    authorOrSource: 'Nathan Lambert',
    notes: 'Structured open textbook with an accompanying lecture course and codebase covering instruction fine-tuning, reward modeling, PPO/GRPO, DPO, RLVR, synthetic data/distillation, tool-use RL, and agentic evaluations.',
    tags: ['RLHF', 'LLM Post-Training', 'DPO', 'GRPO', 'RLVR', 'Frontiers'],
    dateAdded: '2026-12-19',
    isFavorite: true
  },
  {
    id: 'res-deepseek-r1',
    title: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via RL',
    url: 'https://github.com/deepseek-ai/DeepSeek-R1',
    category: 'paper',
    authorOrSource: 'DeepSeek-AI',
    notes: 'Seminal release and technical report demonstrating large-scale pure RL (GRPO / RLVR) on DeepSeek-R1-Zero for emergent chain-of-thought reasoning, multi-stage SFT+RL for R1, and distillation into smaller dense models.',
    tags: ['RLVR', 'Reasoning', 'GRPO', 'LLM Post-Training', 'Frontiers'],
    dateAdded: '2026-03-06',
    isFavorite: true
  },
  {
    id: 'rl-post-training',
    title: 'Home RL Wiki — RL Post-Training Learning Path',
    url: 'https://0xsero.github.io/home-rl-wiki/wiki/learning-path',
    category: 'docs',
    authorOrSource: '0xSero (Home RL Wiki)',
    notes: 'Wikipedia-style structured learning path and practical reference for RL post-training with LoRA on local/home hardware: core concepts, algorithms, models, frameworks, run-time estimates, and curated papers/videos.',
    tags: ['RL Post-Training', 'LoRA', 'Home Hardware', 'Learning Path', 'Frontiers'],
    dateAdded: '2026-03-06',
    isFavorite: true
  },

  // 3B. Frontier Track — Robotics & Embodied Learning
  {
    id: 'res-modern-robotics',
    title: 'Modern Robotics: Mechanics, Planning, and Control',
    url: 'https://hades.mech.northwestern.edu/index.php/modern_Robotics',
    category: 'book',
    authorOrSource: 'Kevin M. Lynch & Frank C. Park (Northwestern University)',
    notes: 'Free preprint textbook, lightboard video lectures, CoppeliaSim scenes, and Python code library covering configuration spaces, screw theory, forward/inverse kinematics, rigid-body dynamics, trajectory generation, and motion planning.',
    tags: ['Robotics', 'Kinematics', 'Dynamics', 'Motion Planning', 'Control'],
    dateAdded: '2026-12-19',
    isFavorite: true
  },
  {
    id: 'res-pora-book',
    title: 'Principles of Robot Autonomy',
    url: 'https://porabook.com/',
    category: 'book',
    authorOrSource: 'Daniele Gammelli, Joseph Lorenzetti, Katie Luo, Gioele Zardini & Marco Pavone (Stanford)',
    notes: 'Full online textbook, interactive exercises, and lecture recordings covering modern robot autonomy stacks from first principles: ROS software architecture, kinematics & dynamics, optimal control, trajectory optimization, perception, and planning.',
    tags: ['Robot Autonomy', 'Dynamics', 'Trajectory Optimization', 'Control', 'Stanford'],
    dateAdded: '2026-12-19',
    isFavorite: true
  },
  {
    id: 'res-mit-underactuated',
    title: 'MIT 6.8210: Underactuated Robotics — Algorithms for Walking, Running, Swimming, Flying, and Manipulation',
    url: 'https://underactuated.csail.mit.edu/',
    category: 'book',
    authorOrSource: 'Russ Tedrake (MIT CSAIL)',
    notes: 'Interactive online textbook and lecture series bridging nonlinear dynamics and RL: Lyapunov stability, LQR, dynamic programming, trajectory optimization, robust/compliant control, and policy search for dynamic robots.',
    tags: ['Underactuated Robotics', 'MIT', 'Optimal Control', 'Trajectory Optimization', 'Locomotion'],
    dateAdded: '2026-12-19',
    isFavorite: true
  },
  {
    id: 'res-mit-manipulation',
    title: 'MIT 6.4210/6.4212: Robotic Manipulation — Perception, Planning, and Control',
    url: 'https://manipulation.csail.mit.edu/index.html',
    category: 'book',
    authorOrSource: 'Russ Tedrake (MIT CSAIL)',
    notes: 'Interactive HTML textbook with Drake simulations covering pick-and-place, point-cloud geometric perception, antipodal grasping, force/stiffness control, motion planning with Graphs of Convex Sets (GCS), tactile sensing, and RL for manipulation.',
    tags: ['Manipulation', 'MIT', 'Motion Planning', 'Force Control', 'Perception'],
    dateAdded: '2026-12-19',
    isFavorite: true
  },
  {
    id: 'RoboL',
    title: 'ETH Zurich: Robot Learning — From Fundamentals to Foundation Models',
    url: 'https://cvg.ethz.ch/lectures/Robot-Learning/',
    category: 'course',
    authorOrSource: 'Oier Mees (ETH Zurich CVG)',
    notes: 'Spring 2026 graduate course with slides, recordings, paper discussions, and coding labs bridging robot control & MDPs, imitation learning, RL, sequence modeling (ALOHA), world models, and Vision-Language-Action (VLA) foundation models.',
    tags: ['Robot Learning', 'ETH Zurich', 'VLA', 'Imitation Learning', 'World Models'],
    dateAdded: '2026-03-05',
    isFavorite: true
  }
];