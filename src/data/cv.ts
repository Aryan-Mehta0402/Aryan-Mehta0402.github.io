// The resume, as data. Used by the CV page and the About page.
// Source: Aryan_Mehta_Resume.pdf (December 2026). Achievements live in src/data/updates.yaml (kind: award).

export const education = [
  { degree: 'B.Tech, Artificial Intelligence', school: 'IIT Hyderabad', years: '2023–2027', score: 'CGPA 9.0' },
  { degree: 'Class XII, Gujarat Secondary and Higher Secondary Education Board', school: 'Abhijat Vidhyavihar', years: '2023', score: '82.2%' },
  { degree: 'Class X, Gujarat Secondary and Higher Secondary Education Board', school: 'A.G. High School', years: '2021', score: '86.0%' },
];

export const research = [
  {
    title: 'Soccer commentary generation',
    with: 'Mentors: Sandipan Dandapat (IIT Hyderabad) and Manish Gupta (Microsoft)',
    points: [
      'Co-authored a survey paper on the landscape of soccer commentary generation.',
      'Built a multimodal system that writes play-by-play commentary from broadcast video. It combines Broadcast2Pitch game-state reconstruction, T-DEED event spotting and temporal aggregation, and GPT-5.4 with a rolling context, so the commentary stays grounded in time and coherent.',
    ],
  },
];

export const projects = [
  {
    title: 'Edge-efficient deepfake detection',
    context: 'AI3603 course project, Prof. Konda Reddy',
    link: '/projects/edge-deepfake-detection/',
    points: [
      'Designed a video deepfake detection pipeline with frame sampling, face detection and region-based feature extraction.',
      'Built a lightweight MobileNet + HTSM detector that uses hierarchical temporal modelling to capture dependencies across frames.',
      'Benchmarked MobileNet + HTSM against XceptionNet on FaceForensics++: 90.2% lower energy use than XceptionNet with competitive detection performance.',
    ],
  },
  {
    title: 'LLM reasoning and safety classification',
    context: 'AI3703 course project, Prof. Maunendra DeSarkar',
    link: '/projects/reasoning-trajectories/',
    points: [
      'Classified reasoning trajectories as human- or LLM-written with a random forest and with BERT + BiGRU, reaching up to 97.5% accuracy on test data.',
      'Built step-level and trajectory-level safety classification with DeBERTa and rule-based risk signals to flag unsafe reasoning in LLM outputs.',
      'Engineered features from reasoning traces (token counts, LaTeX use, hedging) and combined NLI scoring with an MLP aggregator in a multi-stage pipeline.',
    ],
  },
  {
    title: 'Foundations of Machine Learning',
    context: 'AI2000 coursework, Prof. Sri Rama Murty Kodukula',
    link: '/projects/ml-from-scratch/',
    points: [
      'Built a configurable k-nearest-neighbours classifier with several distance metrics, tested on MNIST.',
      'Implemented linear regression and studied how hyperparameters behave on noisy data.',
      'Compared least squares, LDA, FDA, perceptron and logistic regression classifiers, with and without outliers.',
      'Wrote the EM algorithm for Gaussian mixture models and analysed its convergence.',
      'Trained neural networks on MNIST and non-linear datasets with Adam, dropout, early stopping and regularisation.',
    ],
  },
  {
    title: 'Reinforcement learning',
    context: 'AI3000 coursework, Prof. Easwar Subramanian',
    link: '/projects/reinforcement-learning/',
    points: [
      'Built DQN agents for MountainCar-v0 and Pong-v0 with experience replay and image preprocessing for pixel states.',
      'Built policy-gradient agents for CartPole-v0 and LunarLander-v2 with reward-to-go and advantage normalisation.',
      'Ran controlled experiments on exploration strategies, hyperparameters and batch sizes, and their effect on stability and convergence.',
    ],
  },
];

export const skills = [
  { group: 'Languages and tools', items: ['Python', 'C', 'C++', 'HTML', 'CSS', 'Bash', 'Git', 'SQL', 'LaTeX'] },
  { group: 'Libraries', items: ['NumPy', 'scikit-learn', 'PyTorch', 'OpenAI Gym', 'OpenCV'] },
];
