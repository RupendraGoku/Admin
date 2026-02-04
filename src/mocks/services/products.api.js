import { delay } from "../latency";
import { PRODUCTS } from "../db/products.db";
import { hasPermission } from "../../permissions/ability";

// Enhanced products API with comprehensive functionality
export const productsApi = {
  // Get all products with filtering and pagination
  async getProducts(params = {}, userPermissions = []) {
    await delay();
    
    if (Math.random() < 0.05) {
      throw new Error("Failed to fetch products");
    }

    // Check permission
    if (!userPermissions.includes("*") && !userPermissions.includes("product.read")) {
      throw new Error("Insufficient permissions to view products");
    }

    let filteredProducts = PRODUCTS.filter(p => p.tenantId === params.tenantId);
    
    // Apply filters
    if (params.category) {
      filteredProducts = filteredProducts.filter(p => 
        p.category.toLowerCase().includes(params.category.toLowerCase())
      );
    }
    
    if (params.status) {
      filteredProducts = filteredProducts.filter(p => p.status === params.status);
    }
    
    if (params.type) {
      filteredProducts = filteredProducts.filter(p => p.type === params.type);
    }
    
    if (params.search) {
      const searchTerm = params.search.toLowerCase();
      filteredProducts = filteredProducts.filter(p => 
        p.name.toLowerCase().includes(searchTerm) ||
        p.sku.toLowerCase().includes(searchTerm) ||
        (p.description && p.description.toLowerCase().includes(searchTerm))
      );
    }
    
    // Apply pagination
    const page = params.page || 1;
    const limit = params.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
    
    return {
      data: paginatedProducts,
      pagination: {
        page,
        limit,
        total: filteredProducts.length,
        totalPages: Math.ceil(filteredProducts.length / limit)
      }
    };
  },

  // Get product by ID
  async getProductById(id, userPermissions = []) {
    await delay();
    
    if (!userPermissions.includes("*") && !userPermissions.includes("product.read")) {
      throw new Error("Insufficient permissions to view product");
    }

    const product = PRODUCTS.find(p => p.id === id);
    if (!product) {
      throw new Error("Product not found");
    }
    
    return product;
  },

  // Create new product
  async createProduct(productData, userPermissions = []) {
    await delay();
    
    if (Math.random() < 0.1) {
      throw new Error("Failed to create product");
    }

    if (!userPermissions.includes("*") && !userPermissions.includes("product.create")) {
      throw new Error("Insufficient permissions to create product");
    }

    const newProduct = {
      id: `prod_${Date.now()}`,
      ...productData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    PRODUCTS.push(newProduct);
    return newProduct;
  },

  // Update product
  async updateProduct(id, updates, userPermissions = []) {
    await delay();
    
    if (Math.random() < 0.1) {
      throw new Error("Failed to update product");
    }

    if (!userPermissions.includes("*") && !userPermissions.includes("product.update")) {
      throw new Error("Insufficient permissions to update product");
    }

    const productIndex = PRODUCTS.findIndex(p => p.id === id);
    if (productIndex === -1) {
      throw new Error("Product not found");
    }

    PRODUCTS[productIndex] = {
      ...PRODUCTS[productIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    return PRODUCTS[productIndex];
  },

  // Delete product
  async deleteProduct(id, userPermissions = []) {
    await delay();
    
    if (Math.random() < 0.1) {
      throw new Error("Failed to delete product");
    }

    if (!userPermissions.includes("*") && !userPermissions.includes("product.delete")) {
      throw new Error("Insufficient permissions to delete product");
    }

    const productIndex = PRODUCTS.findIndex(p => p.id === id);
    if (productIndex === -1) {
      throw new Error("Product not found");
    }

    PRODUCTS.splice(productIndex, 1);
    return { success: true };
  }
};

// Legacy function for backward compatibility
export async function fetchProducts({
  permissions,
  tenantId,
  filters = {},
}) {
  return productsApi.getProducts({ tenantId, ...filters }, permissions);
}
