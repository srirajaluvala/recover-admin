import { UseMutationOptions, UseQueryOptions } from "@tanstack/react-query";
import { deserialize, serialize } from "serializr";
import axiosInstance from "../../interceptor/axiosInstance";
import { ProductQueryKeys } from "./productQuery.keys";
export class Product{}

export const ProductService = () => {
    const fetchProductsQuery = (page?: number): UseQueryOptions<Product[], Error, Product[]> => ({
        queryKey: [ProductQueryKeys.PRODUCTS_LIST, page],
        queryFn: async() => {
            const response = await axiosInstance.get("https://dummyjson.com/products", {
                params: page
            });
            const data = deserialize(Product, response.data["products"] as unknown[]);
            return data;
        }
    })

    const updateProductQuery: UseMutationOptions<Product, Error, Product> = ({
        mutationFn: async(newProduct: Product) => {
            const response = await axiosInstance.put("https://dummyjson.com/product/"+newProduct, {
                newProduct
            });
            const data = deserialize(Product, response.data["product"]);
            return data;
        },
        mutationKey: [ProductQueryKeys.PRODUCTS_LIST]
    })
    
    const deleteProductQuery: UseMutationOptions<Product, Error, Product> = ({
        mutationFn: async(newProduct: Product) => await axiosInstance.delete("https://dummyjson.com/product/"+newProduct),
        mutationKey: [ProductQueryKeys.PRODUCTS_LIST]
    })

    const addProductQuery: UseMutationOptions<Product, Error, Product> = ({
        mutationFn: async(newProduct: Product) => {
            const product = serialize(Product, newProduct)
            const _newProduct = await axiosInstance.post("https://dummyjson.com/products/add", {
                product
            });
            return _newProduct;
        },
        mutationKey: [ProductQueryKeys.PRODUCTS_LIST],
    })

    return{
        fetchProductsQuery,
        updateProductQuery,
        addProductQuery,
        deleteProductQuery
    }
}



// USAGE:

// FETCH
// const { data: products, isFetching, isError } = useQuery(fetchProductsQuery(page))

// ADD
// const {mutate: addProduct} = useMutation(ProductService().addProductQuery);
// addProduct(new Product())

// UPDATE
// const {mutate: updateProduct} = useMutation(ProductService().updateProductQuery);
// updateProduct(new Product())

// DELETE
// const {mutate: deleteProduct} = useMutation(ProductService().deleteProductQuery);
// deleteProduct(new Product())