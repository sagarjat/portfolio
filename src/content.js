import { Cloud, GitPullRequest, Boxes, Bot, Printer, ShoppingBag, AudioLines, Radio } from 'lucide-react'

export const email = 'contact@example.invalid'

export const services = [
  {
    title: 'Cloud architecture',
    icon: Cloud,
    description: 'Moving to the cloud or spending too much there? I review resource usage, design access controls, and build infrastructure your team can recreate from code.',
    tools: ['AWS', 'Azure', 'GCP', 'Terraform'],
  },
  {
    title: 'CI/CD automation',
    icon: GitPullRequest,
    description: 'I turn manual releases into repeatable pipelines that build, test, and deploy each change, with a clear path back if a release goes wrong.',
    tools: ['GitHub Actions', 'Jenkins', 'Argo CD'],
  },
  {
    title: 'Kubernetes & edge AI',
    icon: Boxes,
    description: 'I package applications and vision models in containers and automate cluster setup so your team can roll out the same system across multiple sites.',
    tools: ['Docker', 'Kubernetes', 'Helm', 'K3s'],
  },
]

export const projects = [
  {
    client: 'BARNS · QSS AI and Robotics',
    title: 'One-click setup for robotic cafés',
    icon: Bot,
    category: 'Edge AI',
    problem: 'Each robotic coffee station needed its own Kubernetes cluster and fast, local cup detection. Repeating a manual install at every site would slow down expansion.',
    work: 'I automated cluster setup, packaged the cup detection model in a container, and used Argo CD to roll out changes across sites. Kafka carried real-time telemetry from the robots.',
    outcome: 'A single action sets up a cluster. Cup detection runs on site, and software updates can roll out without stopping service.',
    tools: ['Kubernetes', 'Argo CD', 'Helm', 'Kafka'],
  },
  {
    client: 'Hewlett-Packard · PrintOS',
    title: 'From raw press data to searchable records',
    icon: Printer,
    category: 'Data engineering',
    problem: 'High volumes of printing press data needed to reach analysts in a format they could query efficiently.',
    work: 'I built an event-driven workflow with SNS, SQS, Lambda, and Step Functions to convert incoming data into Parquet. I connected AWS Glue and Athena to the data and automated infrastructure provisioning with Terraform.',
    outcome: 'New records trigger processing automatically. Analysts can query the transformed data with SQL, and engineers can reproduce the infrastructure from code.',
    tools: ['AWS Lambda', 'Step Functions', 'Athena', 'Terraform'],
  },
  {
    client: 'Balsam Brands',
    title: 'Managing Kubernetes across AWS and Azure',
    icon: ShoppingBag,
    category: 'Cloud architecture',
    problem: 'The team needed consistent deployments across two clouds and better control over cost, access, and reliability.',
    work: 'I managed EKS and AKS deployments with Helm and Argo CD, tuned AWS scaling and load balancing, and configured multi-account access. I added monitoring with CloudWatch, Grafana, and New Relic.',
    outcome: 'AWS optimizations and infrastructure automation reduced cloud costs. Autoscaling helped services handle changes in demand, and dashboards gave the team a clearer view of system health.',
    tools: ['EKS', 'AKS', 'Argo CD', 'Grafana'],
  },
  {
    client: 'Qiddiya · QSS AI and Robotics',
    title: 'Automated releases for the Wizo robot dashboard',
    icon: AudioLines,
    category: 'CI/CD',
    problem: 'The Wizo team needed a scalable dashboard and a secure way to deploy updates as the robot gained voice capabilities.',
    work: 'I deployed the dashboard to Cloud Run, built a Cloud Build pipeline, and separated environment access with IAM and service accounts. I also helped connect the Android robot’s voice features to its backend.',
    outcome: 'The team gained an automated path from a code change to a production deployment, with a serverless dashboard that scales with usage.',
    tools: ['Google Cloud', 'Cloud Run', 'Cloud Build', 'IAM'],
  },
  {
    client: 'Dubai Future Foundation',
    title: 'Live telemetry for robots at the edge',
    icon: Radio,
    category: 'Data engineering',
    problem: 'Robots generated continuous streams of events that needed real-time analysis and reliable storage at the edge.',
    work: 'I connected RabbitMQ, Kafka, and Flink for stream processing. I deployed K3s clusters with Rancher, configured replicated storage with Longhorn, and set up MinIO for objects and QuestDB for time-series data.',
    outcome: 'Teams can analyze events as they happen and access historical readings later. Helm-based releases make updates repeatable across edge clusters.',
    tools: ['K3s', 'Flink', 'Kafka', 'QuestDB', 'Longhorn'],
  },
]

export const credentials = [
  ['HashiCorp', 'Terraform Associate', '2025'],
  ['The Linux Foundation', 'Certified Kubernetes Administrator', '2024'],
  ['AWS', 'Solutions Architect – Associate', '2023'],
]
