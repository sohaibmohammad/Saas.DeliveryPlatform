import axiosInstance from "../api/axiosInstance";

export interface CategoryResponse {
  id: string;
  businessId: string;
  name: string;
}

export interface PagedCategoryResponse {
  items: CategoryResponse[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
}

export interface CreateCategoryRequest {
  name: string;
}

export interface UpdateCategoryRequest {
  name: string;
}

export interface CategoryIdResponse {
  id: string;
}

const categoryService = {
  async getCategories(
    businessId: string,
    pageNumber = 1,
    pageSize = 10
  ): Promise<PagedCategoryResponse> {
    const response = await axiosInstance.get<PagedCategoryResponse>(
      `/businesses/${businessId}/categories`,
      { params: { pageNumber, pageSize } }
    );
    return response.data;
  },

  async createCategory(
    businessId: string,
    data: CreateCategoryRequest
  ): Promise<CategoryIdResponse> {
    const response = await axiosInstance.post<CategoryIdResponse>(
      `/businesses/${businessId}/categories`,
      data
    );
    return response.data;
  },

  async updateCategory(
    businessId: string,
    categoryId: string,
    data: UpdateCategoryRequest
  ): Promise<CategoryIdResponse> {
    const response = await axiosInstance.put<CategoryIdResponse>(
      `/businesses/${businessId}/categories/${categoryId}`,
      data
    );
    return response.data;
  },
};

export default categoryService;
