export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  thumbnail: string;
  images: string[];
  rating: number;
  stock: number;
  brand?: string;
  discountPercentage?: number;
}

export const API_BASE_URL = 'https://dummyjson.com';

export const fetchProducts = async (category?: string): Promise<Product[]> => {
  try {
    let url = `${API_BASE_URL}/products`;

    if (category && category !== 'all') {
      url = `${API_BASE_URL}/products/category/${category}`;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }

    const data = await response.json();
    const allProducts = data.products || [];

    // Filter to only include clothing-related categories
    const clothingCategories = [
      'mens-shirts',
      'mens-shoes',
      'mens-watches',
      'womens-dresses',
      'womens-shoes',
      'womens-watches',
      'womens-bags',
      'womens-jewellery',
      'tops',
      'sunglasses'
    ];

    return allProducts.filter((product: Product) =>
      clothingCategories.includes(product.category)
    );
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const fetchCategories = async (): Promise<string[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/products/categories`);
    if (!response.ok) {
      throw new Error('Failed to fetch categories');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching categories:', error);
    return ['smartphones', 'laptops', 'fragrances', 'skincare', 'groceries', 'home-decoration', 'furniture', 'tops', 'womens-dresses', 'mens-shirts', 'mens-shoes', 'mens-watches', 'womens-shoes', 'womens-watches', 'womens-bags', 'womens-jewellery', 'sunglasses'];
  }
};

export const fetchProductById = async (id: number): Promise<Product | null> => {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch product');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
};