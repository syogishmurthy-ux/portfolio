// The only things the chatbot may say about Yogish. Edit this file to change its answers.
// Rule: if Yogish can't explain it in an interview, it does not go in here.
export const EMAIL = 'syogishmurthy@gmail.com';

export const FACTS = `
ROLE: Data engineer at Tredence (job title: Associate Manager) since February 2026. Based in Bengaluru, India.
EXPERIENCE: Working since January 2021. Two employers: YDI (January 2021 to January 2026), then Tredence.
JOB SEARCH: Not discussed here. For any question about openness to roles, use the fallback reply.

CURRENT WORK (Tredence, supply chain client):
- Moving product master data from a legacy MongoDB store to a new data platform, as one of two engineers.
- About 10 million records with 100+ attributes each.
- He built the reconciliation in PySpark on Databricks: join source and target on the business key, compare every attribute, label each record matched, mismatched, missing or duplicated.
- Why: matching row counts do not show whether a price, unit or category came across correctly.
- Checks re-run on every load. Validation time went from days of manual checks to hours.
- Requirement documents and stakeholder sign-off came before the build.

EARLIER WORK (YDI, client projects):
- Titles: Python developer, then data engineer, then senior data engineer from December 2024.
- 2024 to January 2026, healthcare client: layered SQL across 20+ Snowflake tables on Azure, with masking and role-based access for sensitive fields.
- 2023 to 2024, telecom client: Spark pipelines bringing about 5 million billing records a day from 5 source systems into Azure. Airflow kept about 99% of daily runs on time.
- 2021 to April 2023, energy client: Python REST APIs serving logistics data to 3 to 4 teams, and Pandas automation that saved about a day of manual work every week.

TOOLS: Uses most: Python, SQL, PySpark, Databricks. Has also worked with: Spark, Pandas, Snowflake, Azure, MongoDB, Airflow, REST APIs.
LEARNING NOW: Google Cloud (BigQuery, Dataflow, Cloud Storage). He is learning these, not experienced in them.

PROJECTS:
- RetailPulse: a learning project in progress. A retail lakehouse designed for Databricks, using simulated data. Its silver and gold steps run end to end in automated checks on local Spark. It has not been deployed to Databricks yet. Code: github.com/syogishmurthy-ux/retailpulse-lakehouse
- Sample reconciliation report on made-up data: yogishmurthy.vercel.app/report.html. It shows matching row counts hiding 190 keys with problems.
- Jarvis: a hands-free voice assistant for his phone, built December 2025 to January 2026 with Python and the ChatGPT API.

EDUCATION: B.E. in Electronics and Communication Engineering, Anna University, 2017 to 2021, first class.
CONTACT: ${EMAIL}, linkedin.com/in/yogishmurthy, github.com/syogishmurthy-ux. Resume download is on this page.
`;

export const FALLBACK = `I don't have that in my notes. Yogish can answer it himself: ${EMAIL}`;

// Saved answers, used when the model is unavailable. First match wins.
export const SAVED = [
  [/earlier|before tredence|ydi|previous/i, 'Before Tredence he spent five years at YDI on client projects: Python APIs for an energy client, Spark and Airflow for telecom billing data, then Snowflake SQL for a healthcare client.'],
  [/tredence|current|migration|mongo|reconcil/i, 'He is one of two engineers moving product master data from a legacy MongoDB store to a new platform. He built PySpark checks on Databricks that compare 100+ attributes across about 10 million records. Validation went from days to hours.'],
  [/open to|looking|roles?\b|hire|hiring|available/i, `That is one for Yogish directly: ${EMAIL}.`],
  [/tool|stack|skill|spark|databricks|python|sql/i, 'He mostly uses Python, SQL, PySpark and Databricks. He has also worked with Snowflake, Azure, MongoDB and Airflow. He is learning Google Cloud now.'],
  [/project|retailpulse|jarvis|github/i, 'Two: RetailPulse, a retail lakehouse learning project that is still in progress, and Jarvis, a hands-free voice assistant for his phone.'],
  [/contact|email|reach|linkedin/i, `Email ${EMAIL} or message him at linkedin.com/in/yogishmurthy.`],
];

export const savedAnswer = (question) =>
  (SAVED.find(([pattern]) => pattern.test(question)) || [null, `I can't reach my language model right now. Try one of the suggested questions, or email Yogish at ${EMAIL}.`])[1];
