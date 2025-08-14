import { z } from 'zod'

// Schema de autenticação
export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
})

export const registerSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
  role: z.enum(['ADMIN', 'MANAGER', 'DRIVER', 'MECHANIC', 'FINANCIAL']),
})

// Schema de veículo
export const vehicleSchema = z.object({
  plate: z.string().min(7, 'Placa deve ter pelo menos 7 caracteres'),
  brand: z.string().min(2, 'Marca deve ter pelo menos 2 caracteres'),
  model: z.string().min(2, 'Modelo deve ter pelo menos 2 caracteres'),
  year: z.number().min(1900).max(new Date().getFullYear() + 1),
  fuelType: z.enum(['GASOLINE', 'ETHANOL', 'DIESEL', 'FLEX', 'ELECTRIC']),
  capacity: z.number().min(1, 'Capacidade deve ser maior que 0'),
  currentOdometer: z.number().min(0, 'Odômetro deve ser maior ou igual a 0'),
  renavam: z.string().optional(),
  chassi: z.string().optional(),
})

// Schema de motorista
export const driverSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  documentId: z.string().min(11, 'CPF deve ter 11 dígitos'),
  cnhNumber: z.string().min(11, 'CNH deve ter pelo menos 11 dígitos'),
  cnhCategory: z.string().min(1, 'Categoria da CNH é obrigatória'),
  cnhExpiry: z.date(),
  phone: z.string().min(10, 'Telefone deve ter pelo menos 10 dígitos'),
  email: z.string().email('Email inválido'),
})

// Schema de manutenção
export const maintenanceSchema = z.object({
  vehicleId: z.string().min(1, 'Veículo é obrigatório'),
  type: z.enum(['PREVENTIVE', 'CORRECTIVE']),
  odometerAtService: z.number().min(0, 'Odômetro deve ser maior ou igual a 0'),
  costParts: z.number().min(0, 'Custo de peças deve ser maior ou igual a 0'),
  costLabor: z.number().min(0, 'Custo de mão de obra deve ser maior ou igual a 0'),
  notes: z.string().optional(),
})

// Schema de abastecimento
export const fuelLogSchema = z.object({
  vehicleId: z.string().min(1, 'Veículo é obrigatório'),
  driverId: z.string().optional(),
  date: z.date(),
  station: z.string().min(2, 'Posto deve ter pelo menos 2 caracteres'),
  liters: z.number().min(0.1, 'Litros deve ser maior que 0'),
  pricePerLiter: z.number().min(0.01, 'Preço por litro deve ser maior que 0'),
  odometer: z.number().min(0, 'Odômetro deve ser maior ou igual a 0'),
  filledToFull: z.boolean().default(false),
})

// Schema de leitura de odômetro
export const odometerSchema = z.object({
  vehicleId: z.string().min(1, 'Veículo é obrigatório'),
  date: z.date(),
  reading: z.number().min(0, 'Leitura deve ser maior ou igual a 0'),
})

// Schema de documento
export const documentSchema = z.object({
  vehicleId: z.string().min(1, 'Veículo é obrigatório'),
  type: z.enum(['LICENSING', 'INSURANCE', 'INSPECTION', 'OTHER']),
  number: z.string().min(1, 'Número do documento é obrigatório'),
  issueDate: z.date(),
  dueDate: z.date(),
  fileUrl: z.string().optional(),
})

// Schema de alocação
export const assignmentSchema = z.object({
  vehicleId: z.string().min(1, 'Veículo é obrigatório'),
  driverId: z.string().min(1, 'Motorista é obrigatório'),
  startAt: z.date(),
  endAt: z.date().optional(),
  notes: z.string().optional(),
})

// Tipos derivados dos schemas
export type LoginFormData = z.infer<typeof loginSchema>
export type RegisterFormData = z.infer<typeof registerSchema>
export type VehicleFormData = z.infer<typeof vehicleSchema>
export type DriverFormData = z.infer<typeof driverSchema>
export type MaintenanceFormData = z.infer<typeof maintenanceSchema>
export type FuelLogFormData = z.infer<typeof fuelLogSchema>
export type OdometerFormData = z.infer<typeof odometerSchema>
export type DocumentFormData = z.infer<typeof documentSchema>
export type AssignmentFormData = z.infer<typeof assignmentSchema>
