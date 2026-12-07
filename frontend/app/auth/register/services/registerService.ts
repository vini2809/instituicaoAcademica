import apiClient from "../../../../lib/apiClient";

type RegisterInput = {
  nome: string;
  email: string;
  senha: string;
};

export async function registerUser(input: RegisterInput) {
  const response = await apiClient.post(
    "/auth/register",
    { ...input, permissao: "aluno" },
    {
      validateStatus: (status) =>
        status === 201 || status === 400 || status === 409,
    },
  );

  if (response.status === 400) {
    return "dados-invalidos";
  }

  if (response.status === 409) {
    return "email-em-uso";
  }

  return "successo";
}
