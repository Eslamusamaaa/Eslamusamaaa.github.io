export type Shot = { src: string; alt: string; caption: string; width: number; height: number };
export type GalleryGroup = { title: string; note?: string; shots: Shot[] };

const s = (dir: string, file: string, width: number, height: number, caption: string, alt = caption): Shot => ({
  src: `img/projects/${dir}/${file}.webp`,
  alt,
  caption,
  width,
  height,
});

/** Screenshots and analysis figures, keyed by project slug (or repository slug for the smaller repos). */
export const galleries: Record<string, GalleryGroup[]> = {
  "volleyball-group-activity-recognition": [
    {
      title: "Group activity samples",
      note: "Test-split clips from videos never used in training, shown only where the pipeline's prediction matches the ground truth. They illustrate the output and are not an accuracy measurement.",
      shots: [
        s("volleyball-activity", "group_l_set", 1280, 720, "Group activity: left team set, with tracked players and predicted actions drawn on the frame."),
        s("volleyball-activity", "group_r_spike", 1280, 720, "Group activity: right team spike."),
        s("volleyball-activity", "group_r_pass", 1280, 720, "Group activity: right team pass."),
        s("volleyball-activity", "group_l_winpoint", 1280, 720, "Group activity: left team wins the point."),
      ],
    },
    {
      title: "Player action samples",
      shots: [
        s("volleyball-activity", "player_spiking", 1280, 720, "Player action: spiking."),
        s("volleyball-activity", "player_blocking", 1920, 1080, "Player action: blocking."),
        s("volleyball-activity", "player_setting", 1920, 1080, "Player action: setting."),
        s("volleyball-activity", "player_digging", 1920, 1080, "Player action: digging."),
      ],
    },
    {
      title: "Model pipelines",
      note: "Every diagram uses the same real test clip (Brazil against France, FIVB World League Finals 2015, label right spike), so only the architecture changes.",
      shots: [
        s("volleyball-activity", "b1_pipeline", 1466, 862, "B1: whole-frame ResNet50 to one scene label, 72.2% test accuracy."),
        s("volleyball-activity", "b5_pipeline", 2200, 862, "B5: one LSTM per tracked player, then max-pool, 79.0%."),
        s("volleyball-activity", "b8_pipeline", 1702, 862, "B8: per-player LSTM, team-separated pooling and a scene LSTM, 88.8%."),
        s("volleyball-activity", "b8mt_pipeline", 1512, 862, "B8-mt: B8 plus a per-player action head trained jointly, 87.4% scene and 75.7% player action."),
        s("volleyball-activity", "explainer_static_vs_tracked_box", 2600, 390, "A static centre-frame box against the real tracked box across the 9 frames."),
      ],
    },
    {
      title: "Model evaluation",
      shots: [
        s("volleyball-activity", "b8_confusion_matrix", 1040, 910, "B8 confusion matrix on the test split."),
        s("volleyball-activity", "b8mt_scene_confusion_matrix", 1040, 910, "B8-mt scene confusion matrix."),
        s("volleyball-activity", "b8_training_curve", 1040, 910, "B8 training curve."),
        s("volleyball-activity", "b3a_v1_vs_v2_curve", 910, 585, "Player-action backbone: weighted loss (kept) against focal loss with a balanced sampler (worse on rare classes)."),
      ],
    },
  ],

  "sports-pose-analysis": [
    {
      title: "Approaches and experiments",
      note: "Figures from the project repository. Match and swimming footage is not shown because its usage rights are unclear.",
      shots: [
        s("sports-pose-analysis", "karate-approaches", 1720, 856, "Every karate approach and where it stands, from built to not started."),
        s("sports-pose-analysis", "vlm-flow", 1920, 370, "The vision-language labelling steps: windows, frame grids, JSON-schema answers and reports."),
        s("sports-pose-analysis", "vlm-label-counts", 1920, 820, "Labels given by three vision-language models on the same match. They disagree, and there is no ground truth."),
      ],
    },
    {
      title: "Measurements",
      shots: [
        s("sports-pose-analysis", "swim-val-accuracy", 1280, 680, "Swimming ST-GCN: validation accuracy per epoch, on synthetic data only."),
        s("sports-pose-analysis", "pose-engines-swim", 1200, 344, "Share of frames where each pose engine found the swimmer, front-view clip."),
        s("sports-pose-analysis", "openpose-speed", 1200, 276, "OpenPose time per frame: 2.19 s on the CPU, 0.071 s on the GPU."),
        s("sports-pose-analysis", "window-length", 1200, 344, "Strikes found by window length on kumite footage: 1 second works best."),
      ],
    },
  ],

  "pharmavique-drug-intelligence": [
    {
      title: "App screens",
      note: "Screenshots of the running app. The interface is Arabic and right-to-left.",
      shots: [
        s("pharmavique", "home", 780, 1688, "Home: search by name or ingredient, scan a medicine box or search by voice."),
        s("pharmavique", "search", 780, 1688, "Search results for Panadol, with a spelling suggestion, filters and the match type of each result."),
        s("pharmavique", "drug", 780, 1688, "Drug page: registration number, official-data badge, fetch date and active ingredient."),
        s("pharmavique", "scan-review", 780, 1688, "Box scan review: the text read from the photo and the closest products in the official registry."),
        s("pharmavique", "assistant", 780, 1688, "Assistant: three answer levels, a cited answer, a listen button and follow-up questions."),
        s("pharmavique", "voice", 780, 1688, "Voice search while listening; the transcript can be edited before searching."),
      ],
    },
    {
      title: "Dark theme",
      shots: [
        s("pharmavique", "home-dark", 780, 1688, "Home in the dark theme."),
        s("pharmavique", "search-dark", 780, 1688, "Search results in the dark theme."),
        s("pharmavique", "assistant-dark", 780, 1688, "Assistant in the dark theme."),
      ],
    },
  ],

  "arabic-medical-llm": [
    {
      title: "Chat interface",
      shots: [
        s("arabic-medical-llm", "chat-ui", 1200, 800, "Shifa, the Arabic chat front end served by the FastAPI backend, with suggested questions and an educational-use disclaimer."),
        s("arabic-medical-llm", "chat-example-mock", 1200, 860, "Example layout of an exchange. The image itself is labelled an illustrative mock, not actual model output.", "Mock-up of an example question and answer in the chat interface"),
      ],
    },
  ],

  "elara-ecosystem": [
    {
      title: "Student KPIs web app",
      note: "The classifier behind the app turns learning KPIs into one of five performance levels.",
      shots: [
        s("student-kpis", "app-form", 1000, 1000, "Input form for the learning KPIs, with buttons that fill a beginner or proficient example."),
        s("student-kpis", "app-beginner", 1000, 1091, "Level 1: Beginner, with per-level confidence and suggested in-app support."),
        s("student-kpis", "app-proficient", 1000, 1007, "Level 4: Proficient, with the confidence spread across neighbouring levels."),
      ],
    },
    {
      title: "Data exploration",
      shots: [
        s("student-kpis", "eda-level-distribution", 910, 520, "The 300 real records are balanced across the five levels, 60 each."),
        s("student-kpis", "eda-boxplots", 1600, 1035, "KPI distributions per performance level."),
        s("student-kpis", "eda-correlation", 1300, 1040, "Correlation between the KPIs."),
        s("student-kpis", "eda-real-vs-augmented", 1600, 427, "Real (300) against augmented feature densities for accuracy, hint usage and hard-question accuracy."),
      ],
    },
    {
      title: "Model evaluation",
      note: "Measured on data that includes synthetic augmentation, so read these as pipeline checks rather than real-world accuracy.",
      shots: [
        s("student-kpis", "confusion-matrix", 975, 780, "Confusion matrix on unseen real students over 5 repeated hold-outs."),
        s("student-kpis", "feature-importance", 975, 650, "Random Forest feature importance."),
      ],
    },
  ],

  "building-energy-digital-twin": [
    {
      title: "Digital twin dashboard",
      note: "React dashboard over the Flask API, running on the synthetic dataset.",
      shots: [
        s("building-energy-twin", "dashboard-live", 1400, 1700, "Live sensor status."),
        s("building-energy-twin", "dashboard-predictions", 1400, 1700, "Predictions from the HVAC, lighting and plug sub-models and the meta-learner."),
        s("building-energy-twin", "dashboard-simulation", 1400, 1700, "Scenario simulation, for example a heatwave, against the baseline."),
        s("building-energy-twin", "dashboard-optimization", 1400, 1700, "Optimization engine comparing consumption before and after."),
        s("building-energy-twin", "dashboard-analytics", 1400, 1700, "Historical trends and analytics."),
      ],
    },
    {
      title: "Data exploration",
      shots: [
        s("building-energy-twin", "eda-overview", 1600, 1029, "Monthly and hourly load, consumption by end use, weekday against weekend."),
        s("building-energy-twin", "eda-drivers", 1600, 571, "Outdoor temperature against HVAC energy, and occupancy against total energy."),
        s("building-energy-twin", "eda-correlation", 1600, 1257, "Correlation matrix across the raw and engineered features."),
      ],
    },
  ],

  "topic-classification-ag-news": [
    {
      title: "Web app",
      shots: [
        s("topic-classification", "app-home", 900, 800, "Flask app: enter a news headline or description."),
        s("topic-classification", "app-business", 900, 800, "A business headline classified with its confidence score."),
        s("topic-classification", "app-sports", 900, 800, "A sports headline classified with its confidence score."),
        s("topic-classification", "app-scitech", 900, 800, "A science and technology headline classified with its confidence score."),
      ],
    },
    {
      title: "Analysis and evaluation",
      shots: [
        s("topic-classification", "eda-overview", 1600, 448, "Balanced topic counts, and description and title length distributions."),
        s("topic-classification", "ngram-comparison", 1600, 514, "Unigram, bigram and trigram language models: held-out log probability and perplexity on 2,000 unseen sentences."),
        s("topic-classification", "model-comparison", 910, 455, "Validation accuracy for each vectorizer and classifier pairing."),
        s("topic-classification", "confusion-matrix", 845, 715, "Confusion matrix on the external test set of 7,600 articles."),
      ],
    },
  ],

  "equipment-failure-prediction": [
    {
      title: "Web app",
      note: "The same form returns a status, a stability confidence and a recommended action.",
      shots: [
        s("equipment-failure-prediction", "1-form", 1100, 921, "Input form: product type, tool wear, temperatures, rotational speed and torque."),
        s("equipment-failure-prediction", "2-no-failure", 1100, 1381, "Result: no failure, routine maintenance."),
        s("equipment-failure-prediction", "3-heat-dissipation", 1100, 1381, "Result: heat dissipation failure, check cooling."),
        s("equipment-failure-prediction", "4-tool-wear-alert", 1100, 1405, "Result: tool wear failure, replace the tool."),
      ],
    },
  ],

  "sleep-quality-consultant": [
    {
      title: "Web app",
      shots: [
        s("sleep-quality-prediction", "app-form", 1200, 2500, "Personal, work, sleep and health-metric inputs."),
        s("sleep-quality-prediction", "app-good-sleeper", 1200, 2500, "Result for a profile with a high sleep-quality score."),
        s("sleep-quality-prediction", "app-poor-sleeper", 1200, 2500, "Result for a profile with a low score: analysis, what-if changes and an optimization plan."),
      ],
    },
    {
      title: "Data exploration",
      shots: [
        s("sleep-quality-prediction", "eda-quality-distribution", 1040, 650, "Sleep-quality levels, with real records (few) against the synthetic ones that make up most rows."),
        s("sleep-quality-prediction", "eda-sleep-disorder", 1040, 650, "Sleep disorder (none, sleep apnea, insomnia) by sleep-quality level."),
        s("sleep-quality-prediction", "eda-boxplots", 1600, 800, "Key features against sleep quality."),
        s("sleep-quality-prediction", "eda-mean-features", 1430, 780, "Average feature values per sleep-quality level."),
        s("sleep-quality-prediction", "eda-correlation-heatmap", 1170, 910, "Correlation heatmap."),
        s("sleep-quality-prediction", "eda-real-vs-synthetic", 1560, 585, "Real and synthetic records for sleep duration and caffeine intake against quality."),
      ],
    },
    {
      title: "Model evaluation",
      shots: [
        s("sleep-quality-prediction", "confusion-matrix", 910, 715, "Confusion matrix on unseen real rows over 5 repeated hold-outs."),
        s("sleep-quality-prediction", "feature-importance", 910, 585, "Feature importance of the final model."),
      ],
    },
  ],
  "akhessai-platform": [
    {
      title: "Parent flow",
      note: "One complete case with fictional test data, from a local run. The parent registers a child and answers the adaptive questionnaire.",
      shots: [
        s("akhessai", "register-child-form", 800, 502, "Parent dashboard: register a new child."),
        s("akhessai", "register-child-filled", 800, 502, "Registration form with fictional test data and the screening specialties selected."),
        s("akhessai", "parent-dashboard-child-registered", 800, 500, "Case created, with the progress tracker at step 2 of 6."),
        s("akhessai", "parent-question-single-choice", 800, 500, "Single-choice question in Arabic (RTL)."),
        s("akhessai", "parent-question-rating-scale", 800, 500, "A 1 to 5 rating-scale question."),
        s("akhessai", "parent-question-answer-selected", 800, 500, "An answer selected before saving and continuing."),
        s("akhessai", "parent-question-language", 800, 500, "Adaptive follow-up question on speech and language."),
        s("akhessai", "parent-dashboard-waiting-for-teacher", 800, 500, "After finishing, the case waits for the teacher."),
      ],
    },
    {
      title: "Teacher flow",
      note: "The teacher answers the school-environment questionnaire for the same case.",
      shots: [
        s("akhessai", "teacher-question", 800, 500, "Teacher questionnaire with school-environment items."),
        s("akhessai", "teacher-question-social", 800, 500, "Social interaction question."),
        s("akhessai", "teacher-dashboard-awaiting-clinical-observation", 800, 500, "Teacher dashboard: the case moves on to the clinician."),
      ],
    },
    {
      title: "Specialist flow",
      note: "The specialist records a clinical observation and reviews the deterministic rule-engine results.",
      shots: [
        s("akhessai", "specialist-dashboard", 800, 500, "Specialist dashboard: a case awaiting clinical observation."),
        s("akhessai", "clinical-observation-form", 800, 500, "Clinical observation form with 1 to 5 scales."),
        s("akhessai", "clinical-observation-submit", 800, 500, "Observation notes and submit."),
        s("akhessai", "results-domain-severity-scores", 800, 500, "Severity level and anxiety index per domain, from the rule engine."),
        s("akhessai", "results-priority-tier-and-informant-gaps", 800, 500, "Overall priority tier and parent and teacher discrepancy flags."),
      ],
    },
    {
      title: "Final report",
      note: "Captured from a real run against the live deployment with a synthetic test case (autism specialty), not a mockup. The specialist sees the scores and the AI draft on one editable page before approving.",
      shots: [
        s("akhessai", "clinical-observation-review", 1280, 900, "Clinical observation review."),
        s("akhessai", "domain-severity-scores", 1280, 900, "Domain severity scores from the deterministic rule engine."),
        s("akhessai", "ai-report-summary", 1280, 900, "AI-drafted report: narrative summary and differential considerations."),
        s("akhessai", "ai-report-smart-goals", 1280, 900, "AI-drafted report: SMART goals."),
        s("akhessai", "ai-report-referrals", 1280, 900, "AI-drafted report: specialty referrals."),
      ],
    },
  ],
  "rashihli-salla-widget": [
    {
      title: "Salla App Store listing artwork",
      note: "The gallery images submitted with the app listing. They are illustrations made for the store page, with sample products and sample numbers, not screenshots of a live store.",
      shots: [
        s("rashihli", "listing-hero", 1280, 720, "Listing hero: the quiz widget over a storefront, in Arabic."),
        s("rashihli", "listing-questions", 1280, 720, "Questions written from the store's own products, with a progress bar and a choice per answer."),
        s("rashihli", "listing-results", 1280, 720, "Up to three recommendations, each with the reason it fits."),
        s("rashihli", "listing-dashboard", 1280, 720, "The merchant panel: the funnel, pausing the quiz and resyncing products."),
        s("rashihli", "listing-setup", 1280, 720, "Install, catalogue read and the widget appearing on the storefront, with no setup."),
      ],
    },
  ],
};
