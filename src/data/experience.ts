import type { WorkExperience } from '../types';

export const experiences: WorkExperience[] = [
  {
    id: 'flyrank-ai-intern',
    company: 'FlyRank AI',
    companyLogo: '/assets/images/companies/flyrank_logo.svg',
    companyPhoto: undefined,
    location: 'Ho Chi Minh City, Vietnam',
    role: 'AI Engineering Intern',
    type: 'Internship',
    mode: 'Remote',
    startDate: 'July 2026',
    endDate: 'October 2026',
    isActive: false,
    responsibilities: [
      'Remote intern in the AI Engineering Internship Program, building backend services for multi-agent LLM workflows.',
      'Built a shared FastAPI + Redis layer that gives every LangGraph agent the same session state, tool-execution interface, and guarded SQL access, so a new agent workflow plugs in without its own glue code.',
      'Built a multi-agent text-to-SQL pipeline on local LLMs (Ollama): schema grounding passes only the relevant tables and columns to the model, and AST validation rejects invalid or unsafe SQL before it reaches the database.',
      'Added end-to-end tracing and structured logging that tie every tool call (input, output, error, latency) to one trace ID, so a failed agent run can be traced to the exact step that broke.'
    ],
    skills: ['FastAPI', 'LangChain', 'LangGraph', 'Python', 'TypeScript', 'Ollama', 'vLLM', 'Redis'],
    photos: [],
    certificate: {
      image: '/assets/images/certificates/professional/flyrank_backend_ai_engineering.jpg',
      title: 'Certificate of Completion — Backend AI Engineering',
      issuer: 'FlyRank Corp. · Jul–Oct 2026',
    },
    status: 'active'
  },
  {
    id: 'hcmut-ai-research-assistant',
    company: 'Ho Chi Minh City University of Technology (HCMUT)',
    companyLogo: '/assets/images/companies/bku_logo.webp',
    companyPhoto: undefined,
    location: 'Ho Chi Minh City, Vietnam',
    role: 'Undergraduate AI Researcher',
    type: 'Part-time',
    mode: 'On-site',
    startDate: 'August 2026',
    endDate: 'Present',
    isActive: true,
    responsibilities: [
      'Undergraduate AI Researcher in the Speech Processing Team at AITechLab - ML4U (HCMUT), supervised by Dr. Nguyen Duc Dung.',
      'Research automatic speech recognition (ASR), full-duplex voice agents, and on-device speech-to-speech pipelines.',
      'Benchmark STT, TTS, and audio LLMs on word error rate (WER), character error rate (CER), real-time factor (RTF), and latency to choose components for real-time voice agents.',
      'Built the acoustic-scene simulator for AAC-BENCH: it places speech and background sounds in simulated rooms at controlled levels, keeps every stem so each mixture is exactly speech + noise, writes a JSON recipe for every sample, and rebuilds bit-identical audio on rerun.',
      'Co-authored 2 papers: AAC-BENCH (accepted to Findings of AAMAS 2027) and DriftDx, on how small language models fail when their tool catalog changes (first author, submitted to ACIIDS 2027).'
    ],
    skills: ['Automatic Speech Recognition (ASR)', 'TTS/STT', 'Audio LLMs', 'Speech Evaluation (WER, CER, RTF)', 'Acoustic Simulation', 'Python'],
    photos: [],
    status: 'active'
  },
  {
    id: 'globaltech-annotator',
    company: 'GlobalTech SJC VietNam',
    companyLogo: '/assets/images/companies/globaltech_logo.webp',
    companyPhoto: undefined, // placeholder
    location: 'Ho Chi Minh City, Vietnam',
    role: 'Speech Data Annotator & Quality Control',
    type: 'Part-time',
    mode: 'Remote',
    startDate: 'May 2026',
    endDate: 'Present',
    isActive: true,
    responsibilities: [
      'Correct AI pre-labeled Vietnamese transcripts against the source .wav audio for ASR training data, across 11,000+ segments.',
      'Tag speaker, audio quality, and noise, music, overlapping-speech, and unclear events, so weak clips can be filtered out before training.',
      'Run quality control on transcript text and acoustic labels in JSON, handling up to about 4 hours of audio per week.'
    ],
    skills: ['LabelStudio', 'HTML', 'JSON', 'Excel', 'Data Labeling', 'Quality Assurance', 'Data Annotation'],
    photos: [],
    status: 'active'
  }
];
