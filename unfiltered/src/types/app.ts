export interface Section {
  value: string
  label: string
  icon: string
}

export interface Template {
  name: string
  category: string
  description: string
  icon: string
}

export interface Spreadsheet {
  name: string
  category: string
  description: string
  icon: string
}

export interface Service {
  title: string
  description: string
  features: string[]
}

export interface ConsultingService {
  title: string
  description: string
  icon: string
}

export interface DatabaseService {
  title: string
  description: string
  icon: string
}

export interface DatabaseSolution {
  name: string
  description: string
  icon: string
}
