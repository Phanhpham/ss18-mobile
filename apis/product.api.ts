import axiosInstance from "@/utils/axiosInstance";

export const getAllProducts = async () => {
  const response = await axiosInstance.get("products/all");
  console.log(response.data.data);
  
  return response.data.data;
};

export const deleteProductById = async (id: number) => {
  return await axiosInstance.delete(`products/${id}`);
};
//  Lấy chi tiết sản phẩm theo ID
export const getProductById = async (id: string | number) => {
    const response = await axiosInstance.get(`products/${id}`);
    console.log(" Chi tiết sản phẩm:", response.data.data);
    return response.data.data;
  };

export const toggleProductStatus = async (id: number) => {
  return await axiosInstance.patch(`products/${id}/toggle-status`);
};
