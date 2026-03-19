import { Section, Template, Spreadsheet, Service, ConsultingService, DatabaseService, DatabaseSolution } from '@/types/app'

export const sections: Section[] = [
  { value: 'generator', label: 'App Generator', icon: '⚙️' },
  { value: 'consulting', label: 'Consulting', icon: '💼' },
  { value: 'development', label: 'Development', icon: '💻' },
  { value: 'operations', label: 'Operations', icon: '📊' },
  { value: 'templates', label: 'Templates', icon: '📋' },
  { value: 'database', label: 'Database', icon: '🗄️' },
]

export const templates: Template[] = [
  {
    name: 'E-commerce Platform',
    category: 'Web',
    description: 'Complete online store with payment integration',
    icon: '🛍️',
  },
  {
    name: 'Task Management App',
    category: 'Productivity',
    description: 'Team collaboration and task tracking',
    icon: '📝',
  },
  {
    name: 'Analytics Dashboard',
    category: 'Data',
    description: 'Real-time data visualization and reporting',
    icon: '📈',
  },
  {
    name: 'CRM System',
    category: 'Business',
    description: 'Customer relationship management solution',
    icon: '👥',
  },
]

export const spreadsheets: Spreadsheet[] = [
  {
    name: 'Financial Analysis',
    category: 'Finance',
    description: 'Comprehensive financial modeling template',
    icon: '💰',
  },
  {
    name: 'Project Timeline',
    category: 'Project Management',
    description: 'Gantt chart and project tracking',
    icon: '📅',
  },
  {
    name: 'Inventory Management',
    category: 'Operations',
    description: 'Stock tracking and management system',
    icon: '📦',
  },
]

export const consultingServices: ConsultingService[] = [
  {
    title: 'Business Strategy',
    description: 'Strategic planning and business development',
    icon: '📈',
  },
  {
    title: 'Technology Consulting',
    description: 'Technology roadmap and architecture design',
    icon: '🔧',
  },
  {
    title: 'Digital Transformation',
    description: 'Modernization and process optimization',
    icon: '🚀',
  },
]

export const developmentServices: Service[] = [
  {
    title: 'Web Development',
    description: 'Custom websites and web applications',
    features: ['Responsive design', 'SEO optimization', 'CMS integration'],
  },
  {
    title: 'Mobile Development',
    description: 'Native and cross-platform mobile apps',
    features: ['iOS', 'Android', 'React Native', 'Flutter'],
  },
  {
    title: 'API Development',
    description: 'RESTful and GraphQL API services',
    features: ['API design', 'Documentation', 'Testing'],
  },
]

export const databaseServices: DatabaseService[] = [
  {
    title: 'Database Design',
    description: 'Schema design and optimization',
    icon: '🎨',
  },
  {
    title: 'Performance Tuning',
    description: 'Query optimization and indexing',
    icon: '⚡',
  },
  {
    title: 'Backup & Recovery',
    description: 'Data protection and disaster recovery',
    icon: '💾',
  },
  {
    title: 'Migration',
    description: 'Database migration and modernization',
    icon: '🚚',
  },
]

export const databaseSolutions: DatabaseSolution[] = [
  {
    name: 'Relational Databases',
    description: 'PostgreSQL, MySQL, SQL Server',
    icon: '🗄️',
  },
  {
    name: 'NoSQL Databases',
    description: 'MongoDB, Cassandra, Redis',
    icon: '📦',
  },
  {
    name: 'Cloud Databases',
    description: 'AWS RDS, Azure SQL, GCP Cloud SQL',
    icon: '☁️',
  },
  {
    name: 'Data Warehouses',
    description: 'Snowflake, BigQuery, Redshift',
    icon: '🏢',
  },
]
