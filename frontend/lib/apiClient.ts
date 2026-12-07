import axios from "axios";

const apiClient = axios.create({
  baseURL: "/api",
});

export type ApiRecord = Record<string, string | number | null>;

export type ApiPage = {
  rows: ApiRecord[];
  hasNextPage: boolean;
};

export async function getPage(path: string, page: number, limit: number) {
  const response = await apiClient.get<ApiRecord[]>(path, {
    params: { limit, page },
  });
  let hasNextPage = false;

  if (response.data.length === limit) {
    const nextPage = await apiClient.get<ApiRecord[]>(path, {
      params: {
        limit: 1,
        page: page + 1,
      },
    });
    hasNextPage = nextPage.data.length > 0;
  }

  return {
    rows: response.data,
    hasNextPage,
  };
}

export default apiClient;