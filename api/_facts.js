// The only things the chatbot may say about Yogish. Edit this file to change its answers.
// Rule: if Yogish can't explain it in an interview, it does not go in here.
export const EMAIL = 'syogishmurthy@gmail.com';

export const FACTS = `
ROLE: Data engineer at Tredence (job title: Associate Manager) since February 2026. Based in Bengaluru, India.
EXPERIENCE: Working since January 2021. Two employers: YDI (January 2021 to January 2026), then Tredence.
LOOKING FOR: Data engineer roles on large-scale data platforms at product companies.

CURRENT WORK (Tredence, supply chain client):
- Moving product master data from a legacy MongoDB store to a new data platform, as one of two engineers.
- About 10 million records with 100+ attributes each.
- He built the reconciliation in PySpark on Databricks: join source and target on the business key, compare every attribute, label each record matched, mismatched, missing or duplicated.
- Why: matching row counts do not show whether a price, unit or category came across correctly.
- Checks re-run on every load. Validation time went from days of manual checks to hours.
- Requirement documents and stakeholder sign-off came before the build.

EARLIER WORK (YDI, client projects):
- 2024 to January 2026, healthcare client: layered SQL in Snowflake on Azure, with masking and role-based access for sensitive fields.
- 2023 to 2024, telecom client: Spark pipelines bringing billing data into Azure, scheduled with Airflow.
- 2021 to April 2023, energy client: Python APIs and Pandas automation for logistics data.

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
  [/open to|looking|roles?\b|hire|hiring|available/i, `Yes. He is looking for data engineer roles on large-scale data platforms at product companies. Email him at ${EMAIL}.`],
  [/tool|stack|skill|spark|databricks|python|sql/i, 'He mostly uses Python, SQL, PySpark and Databricks. He has also worked with Snowflake, Azure, MongoDB and Airflow. He is learning Google Cloud now.'],
  [/project|retailpulse|jarvis|github/i, 'Two: RetailPulse, a retail lakehouse learning project that is still in progress, and Jarvis, a hands-free voice assistant for his phone.'],
  [/contact|email|reach|linkedin/i, `Email ${EMAIL} or message him at linkedin.com/in/yogishmurthy.`],
];

export const savedAnswer = (question) =>
  (SAVED.find(([pattern]) => pattern.test(question)) || [null, `I can't reach my language model right now. Try one of the suggested questions, or email Yogish at ${EMAIL}.`])[1];
