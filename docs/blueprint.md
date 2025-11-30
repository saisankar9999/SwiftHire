# **App Name**: SwiftHire

## Core Features:

- Job Recommendation: Suggest 10 high-fit roles within 60 seconds of resume upload by semantically matching candidate profiles/resumes with job descriptions. Includes reason panel explaining skills overlap, recency, seniority, location and visa/remote flags.
- Application Pack Preparation: Generates a tailored resume, cover letter and key talking points, powered by AI to align with the job description.
- Job Search and Filtering: Enable users to search for jobs with filters for remote work, visa requirements, salary expectations, and seniority levels.
- Ingestion Service: Adapters for company career pages (sitemaps/structured JSON), public job boards, ATS feeds and user submitted roles with rate limiting, retries, and fingerprinting
- Hybrid Ranker: A hybrid ranking tool, based on rule filters, BM25, and semantic score that decides the importance of each component. Provides transparency on match quality with clear explanations.
- Admin console: A dashboard for crawl health, domain management, queue depth, spam review, and content takedown workflows, as well as allow and deny lists.
- AI Key Router: LLM provider abstraction that can swap models per task without code churn using an Emergent LLM key.

## Style Guidelines:

- Primary color: Slate blue (#708090), offering a balance between calmness and professionalism appropriate for career-focused app.
- Background color: Light gray (#F0F8FF), a very desaturated version of slate blue to maintain consistency but avoid distractions.
- Accent color: Mustard Yellow (#E1AD01), is chosen for contrast with the primary and background, providing clear visual cues for important actions or highlighted information.
- Body and headline font: 'Inter', a grotesque-style sans-serif, for both headlines and body text; clean and neutral, offering a contemporary appearance that works well for large blocks of text.
- Use simple, line-based icons for a modern, uncluttered look.
- A clean, minimal UI with keyboard shortcuts and optimistic updates to enhance usability.
- Subtle transitions and loading animations to provide feedback without being distracting.