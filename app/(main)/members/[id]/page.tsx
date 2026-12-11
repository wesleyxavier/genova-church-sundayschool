"use client";

import { useState, useTransition, useEffect, Suspense } from "react";
import { useParams, useRouter } from "@/app/lib/navigation";
import { validateForm, FormErrors } from "@/app/lib/validators";
import { formatPhone, formatCPF, formatCEP } from "@/app/lib/masks";

const BRAZILIAN_STATES = [
  "AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG",
  "PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO",
];

// Mock member data for demonstration
const MOCK_MEMBERS: Record<string, any> = {
  "1": {
    id: "1",
    name: "Maria Silva",
    email: "maria.silva@email.com",
    phone: "(11) 99999-0001",
    cpf: "123.456.789-00",
    birthDate: "1985-03-15",
    gender: "Feminino",
    cep: "01001-000",
    street: "Rua Augusta",
    number: "1234",
    complement: "Apto 51",
    neighborhood: "Consolação",
    city: "São Paulo",
    state: "SP",
    joinDate: "2020-01-10",
    status: "Ativo",
    observations: "Membro ativa no departamento de louvor.",
  },
  "2": {
    id: "2",
    name: "João Santos",
    email: "joao.santos@email.com",
    phone: "(11) 98888-0002",
    cpf: "987.654.321-00",
    birthDate: "1990-07-22",
    gender: "Masculino",
    cep: "02002-000",
    street: "Rua Consolação",
    number: "567",
    complement: "",
    neighborhood: "Centro",
    city: "São Paulo",
    state: "SP",
    joinDate: "2021-06-15",
    status: "Ativo",
    observations: "",
  },
};

function MemberDetailContent() {
  const params = useParams();
  const router = useRouter();
  const memberId = params.id as string;
  const [isPending, startTransition] = useTransition();
  const [member, setMember] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cpf, setCpf] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState("");
  const [cep, setCep] = useState("");
  const [street, setStreet] = useState("");
  const [number, setNumber] = useState("");
  const [complement, setComplement] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [joinDate, setJoinDate] = useState("");
  const [status, setStatus] = useState("Ativo");
  const [observations, setObservations] = useState("");

  // Load member data
  useEffect(() => {
    const memberData = MOCK_MEMBERS[memberId];
    if (!memberData) {
      setLoading(false);
      return;
    }

    setMember(memberData);
    setName(memberData.name || "");
    setEmail(memberData.email || "");
    setPhone(memberData.phone || "");
    setCpf(memberData.cpf || "");
    setBirthDate(memberData.birthDate || "");
    setGender(memberData.gender || "");
    setCep(memberData.cep || "");
    setStreet(memberData.street || "");
    setNumber(memberData.number || "");
    setComplement(memberData.complement || "");
    setNeighborhood(memberData.neighborhood || "");
    setCity(memberData.city || "");
    setState(memberData.state || "");
    setJoinDate(memberData.joinDate || "");
    setStatus(memberData.status || "Ativo");
    setObservations(memberData.observations || "");
    setLoading(false);
  }, [memberId]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(formatPhone(e.target.value));
  };

  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCpf(formatCPF(e.target.value));
  };

  const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCep(formatCEP(e.target.value));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formErrors = validateForm({ name, email, phone, cpf });
    setErrors(formErrors);

    if (Object.keys(formErrors).length > 0) return;

    startTransition(() => {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    });
  };

  const handleDelete = () => {
    startTransition(() => {
      setShowDeleteConfirm(false);
      router.push("/members");
    });
  };

  const hasErrors = Object.keys(errors).length > 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="font-body text-body-md text-light-muted dark:text-dark-muted">
          Carregando...
        </p>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display text-headline-lg text-light-ink dark:text-dark-ink mb-2">
          Membro não encontrado
        </h1>
        <p className="font-body text-body-md text-light-muted dark:text-dark-muted mb-6">
          O membro que você procura não existe ou foi removido.
        </p>
        <button
          onClick={() => router.push("/members")}
          className="px-6 py-2.5 rounded-md bg-light-brand dark:bg-dark-brand text-light-on-brand dark:text-dark-on-brand font-body text-label-lg hover:opacity-90 transition-opacity"
        >
          Voltar à lista
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Page content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-4">
        <button
          onClick={() => router.push("/members")}
          className="flex items-center gap-1 text-light-brand dark:text-dark-accent hover:opacity-80 transition-opacity font-body text-label-lg"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          Voltar
        </button>
        <h1 className="font-display text-headline-lg text-light-ink dark:text-dark-ink">
          Editar Membro — {member.name}
        </h1>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
        {/* Personal Info Section */}
        <section className="mb-8">
          <h2 className="font-display text-title-md text-light-ink dark:text-dark-ink mb-4 pb-2 border-b border-light-line dark:border-dark-line">
            Informações Pessoais
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Nome */}
            <div className="sm:col-span-2">
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                Nome completo <span className="text-light-danger">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full px-3 py-2 rounded-md border bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus ${
                  errors.name ? "border-light-danger" : "border-light-line dark:border-dark-line"
                }`}
                placeholder="Digite o nome completo"
              />
              {errors.name && (
                <p className="mt-1 text-body-sm text-light-danger">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                Email <span className="text-light-danger">*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-3 py-2 rounded-md border bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus ${
                  errors.email ? "border-light-danger" : "border-light-line dark:border-dark-line"
                }`}
                placeholder="email@exemplo.com"
              />
              {errors.email && (
                <p className="mt-1 text-body-sm text-light-danger">{errors.email}</p>
              )}
            </div>

            {/* Telefone */}
            <div>
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                Telefone <span className="text-light-danger">*</span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={handlePhoneChange}
                className={`w-full px-3 py-2 rounded-md border bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus ${
                  errors.phone ? "border-light-danger" : "border-light-line dark:border-dark-line"
                }`}
                placeholder="(00) 00000-0000"
              />
              {errors.phone && (
                <p className="mt-1 text-body-sm text-light-danger">{errors.phone}</p>
              )}
            </div>

            {/* CPF */}
            <div>
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                CPF <span className="text-light-danger">*</span>
              </label>
              <input
                type="text"
                value={cpf}
                onChange={handleCpfChange}
                className={`w-full px-3 py-2 rounded-md border bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus ${
                  errors.cpf ? "border-light-danger" : "border-light-line dark:border-dark-line"
                }`}
                placeholder="000.000.000-00"
              />
              {errors.cpf && (
                <p className="mt-1 text-body-sm text-light-danger">{errors.cpf}</p>
              )}
            </div>

            {/* Data de Nascimento */}
            <div>
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                Data de nascimento
              </label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-light-line dark:border-dark-line bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus"
              />
            </div>

            {/* Gênero */}
            <div>
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                Gênero
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-light-line dark:border-dark-line bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus"
              >
                <option value="">Selecione</option>
                <option value="Masculino">Masculino</option>
                <option value="Feminino">Feminino</option>
                <option value="Outro">Outro</option>
              </select>
            </div>
          </div>
        </section>

        {/* Address Section */}
        <section className="mb-8">
          <h2 className="font-display text-title-md text-light-ink dark:text-dark-ink mb-4 pb-2 border-b border-light-line dark:border-dark-line">
            Endereço
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* CEP */}
            <div>
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                CEP
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={cep}
                  onChange={handleCepChange}
                  className="flex-1 px-3 py-2 rounded-md border border-light-line dark:border-dark-line bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus"
                  placeholder="00000-000"
                />
                <button
                  type="button"
                  className="px-3 py-2 rounded-md bg-light-brand dark:bg-dark-brand text-light-on-brand dark:text-dark-on-brand font-body text-label-sm hover:opacity-90 transition-opacity"
                >
                  Buscar
                </button>
              </div>
            </div>

            {/* Rua */}
            <div>
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                Rua
              </label>
              <input
                type="text"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-light-line dark:border-dark-line bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus"
                placeholder="Nome da rua"
              />
            </div>

            {/* Número */}
            <div>
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                Número
              </label>
              <input
                type="number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-light-line dark:border-dark-line bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus"
                placeholder="Nº"
              />
            </div>

            {/* Complemento */}
            <div>
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                Complemento
              </label>
              <input
                type="text"
                value={complement}
                onChange={(e) => setComplement(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-light-line dark:border-dark-line bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus"
                placeholder="Apto, Bloco, etc."
              />
            </div>

            {/* Bairro */}
            <div>
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                Bairro
              </label>
              <input
                type="text"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-light-line dark:border-dark-line bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus"
                placeholder="Bairro"
              />
            </div>

            {/* Cidade */}
            <div>
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                Cidade
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-light-line dark:border-dark-line bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus"
                placeholder="Cidade"
              />
            </div>

            {/* Estado */}
            <div>
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                Estado
              </label>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-light-line dark:border-dark-line bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus"
              >
                <option value="">Selecione</option>
                {BRAZILIAN_STATES.map((uf) => (
                  <option key={uf} value={uf}>
                    {uf}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Church Info Section */}
        <section className="mb-8">
          <h2 className="font-display text-title-md text-light-ink dark:text-dark-ink mb-4 pb-2 border-b border-light-line dark:border-dark-line">
            Informações da Igreja
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Data de Ingresso */}
            <div>
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                Data de ingresso
              </label>
              <input
                type="date"
                value={joinDate}
                onChange={(e) => setJoinDate(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-light-line dark:border-dark-line bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-light-line dark:border-dark-line bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus"
              >
                <option value="Ativo">Ativo</option>
                <option value="Inativo">Inativo</option>
                <option value="Ausente">Ausente</option>
              </select>
            </div>

            {/* Observações */}
            <div className="sm:col-span-2">
              <label className="block text-label-sm text-light-ink dark:text-dark-ink mb-1">
                Observações
              </label>
              <textarea
                value={observations}
                onChange={(e) => setObservations(e.target.value)}
                rows={4}
                className="w-full px-3 py-2 rounded-md border border-light-line dark:border-dark-line bg-light-surface dark:bg-dark-surface text-light-ink dark:text-dark-ink font-body text-body-md focus:outline-none focus:ring-2 focus:ring-light-focus dark:focus:ring-dark-focus resize-none"
                placeholder="Observações sobre o membro..."
              />
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center pt-4 border-t border-light-line dark:border-dark-line">
          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="px-4 py-2 rounded-md border border-light-danger dark:border-dark-danger text-light-danger dark:text-dark-danger font-body text-label-sm hover:bg-light-danger-bg dark:hover:bg-dark-danger-bg transition-colors"
          >
            Excluir Membro
          </button>
          <div className="flex flex-col-reverse sm:flex-row gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => router.push("/members")}
              className="px-6 py-2.5 rounded-md border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink font-body text-label-lg hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isPending || hasErrors}
              className="px-6 py-2.5 rounded-md bg-light-brand dark:bg-dark-brand text-light-on-brand dark:text-dark-on-brand font-body text-label-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Salvar Membro
            </button>
          </div>
        </div>
      </form>
    </>
  );
}

export default function EditMemberPage() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  return (
    <div className="min-h-screen bg-light-cream dark:bg-dark-cream">
      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-4 right-4 z-50 bg-light-success text-light-on-success px-6 py-3 rounded-lg shadow-lg font-body text-body-md">
          Membro atualizado com sucesso!
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-6 max-w-sm mx-4 shadow-xl">
            <h3 className="font-display text-title-md text-light-ink dark:text-dark-ink mb-2">
              Excluir Membro
            </h3>
            <p className="font-body text-body-md text-light-ink dark:text-dark-ink mb-6">
              Tem certeza que deseja excluir <strong>Membro</strong>? Esta ação não pode ser desfeita.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 rounded-md border border-light-line dark:border-dark-line text-light-ink dark:text-dark-ink font-body text-label-sm hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 rounded-md bg-light-danger dark:bg-dark-danger text-light-on-danger dark:text-dark-on-danger font-body text-label-sm hover:opacity-90 transition-opacity"
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Suspense boundary for useParams */}
      <Suspense fallback={
        <div className="flex items-center justify-center py-20">
          <p className="font-body text-body-md text-light-muted dark:text-dark-muted">
            Carregando...
          </p>
        </div>
      }>
        <MemberDetailContent />
      </Suspense>
    </div>
  );
}
