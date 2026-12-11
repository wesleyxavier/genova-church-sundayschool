export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateCPF(cpf: string): boolean {
  const cleaned = cpf.replace(/\D/g, '');
  return cleaned.length === 11;
}

export function validatePhone(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length >= 10 && cleaned.length <= 11;
}

export function validateCEP(cep: string): boolean {
  const cleaned = cep.replace(/\D/g, '');
  return cleaned.length === 8;
}

export interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  cpf?: string;
  birthDate?: string;
}

export function validateForm(data: Record<string, string>): FormErrors {
  const errors: FormErrors = {};
  if (!data.name?.trim()) errors.name = 'Nome é obrigatório';
  if (!validateEmail(data.email || '')) errors.email = 'Email inválido';
  if (!validatePhone(data.phone || '')) errors.phone = 'Telefone inválido';
  if (!validateCPF(data.cpf || '')) errors.cpf = 'CPF inválido';
  return errors;
}
