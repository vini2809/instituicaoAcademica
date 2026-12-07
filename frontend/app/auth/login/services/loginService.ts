import apiClient from "../../../../lib/apiClient";

type LoginInput = {
  email: string;
  senha: string;
};

export async function loginUser(input: LoginInput) {
  const response = await apiClient.post<{ sucesso: boolean }>(
    "/auth/login",
    input,
    {
      validateStatus: (status) => status === 200 || status === 401,
    },
  );

  if (response.status === 401) {
    return null;
  }

  return response.data.sucesso;
}