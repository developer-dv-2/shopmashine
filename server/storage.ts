import { type Category, type Product, type Inquiry, type User, type InsertCategory, type InsertProduct, type InsertInquiry, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Categories
  getCategories(): Promise<Category[]>;
  getCategoryById(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<boolean>;

  // Products
  getProducts(filters?: { categoryId?: string; search?: string; brand?: string; minPrice?: number; maxPrice?: number }): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;

  // Inquiries
  getInquiries(): Promise<Inquiry[]>;
  getInquiryById(id: string): Promise<Inquiry | undefined>;
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  updateInquiry(id: string, inquiry: Partial<InsertInquiry>): Promise<Inquiry | undefined>;

  // Users
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
}

export class MemStorage implements IStorage {
  private categories: Map<string, Category> = new Map();
  private products: Map<string, Product> = new Map();
  private inquiries: Map<string, Inquiry> = new Map();
  private users: Map<string, User> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed categories
    const categories: Category[] = [
      {
        id: "1",
        name_ru: "Деревообрабатывающие станки",
        name_uz: "Yog'och ishlov berish dastgohlari",
        description_ru: "Форматно-раскроечные станки, фрезерные станки, кромкооблицовочные",
        description_uz: "Format-kesish dastgohlari, freza dastgohlari, qirralarni qoplash",
        image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        productCount: 15,
        parentId: null,
      },
      {
        id: "2",
        name_ru: "Металлообрабатывающее оборудование",
        name_uz: "Metall ishlov berish uskunalari",
        description_ru: "Токарные станки, фрезерные, гильотины, листогибы",
        description_uz: "Tokar dastgohlari, freza, gilotinlar, list bukilish",
        image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        productCount: 22,
        parentId: null,
      },
      {
        id: "3",
        name_ru: "Оборудование для пенопластового декора",
        name_uz: "Penoплast dekor uskunalari",
        description_ru: "Станки для резки, формовки и обработки пенопласта",
        description_uz: "Penoplastni kesish, shakllantirish va ishlash dastgohlari",
        image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        productCount: 5,
        parentId: null,
      },
    ];

    const products: Product[] = [
      {
        id: "1",
        name_ru: "Фрезерный станок с ЧПУ WoodCraft Pro 1325",
        name_uz: "ChPU freza dastgoh WoodCraft Pro 1325",
        description_ru: "Профессиональный фрезерный станок с ЧПУ для обработки дерева, пластика и алюминия",
        description_uz: "Yog'och, plastik va alyuminiy ishlash uchun professional ChPU freza dastgoh",
        price: 185000000,
        discountPrice: 165000000,
        brand: "LIGA Machinery",
        status: "in_stock",
        images: [
          "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
          "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
        ],
        specifications: JSON.stringify({
          "Ish maydoni": "1300×2500×200 mm",
          "Shpindel quvvati": "4.5 kVt",
          "Maksimal tezlik": "24000 ayl/daq",
          "Aniqligi": "±0.02 mm",
          "Boshqaruv tizimi": "Syntec 60W-E",
          "O'lchamlari": "1800×3200×1800 mm",
          "Og'irligi": "1800 kg"
        }),
        categoryId: "1",
        createdAt: new Date(),
      },
      {
        id: "2",
        name_ru: "Оптоволоконный лазер FiberCut 1530",
        name_uz: "Optik tolali lazer FiberCut 1530",
        description_ru: "Высокоточный оптоволоконный лазер для резки металлов различной толщины",
        description_uz: "Turli qalinlikdagi metalllarni kesish uchun yuqori aniqlikdagi optik tolali lazer",
        price: 420000000,
        brand: "TrumpfLaser",
        status: "on_order",
        images: [
          "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
        ],
        specifications: JSON.stringify({
          "Quvvat": "3000 Vt",
          "Ish maydoni": "1500×3000 mm",
          "Maksimal kesish qalinligi": "20 mm (po'lat), 12 mm (zanglamaydigan)",
          "Aniqligi": "±0.05 mm",
          "Kesish tezligi": "35 m/daq gacha",
          "O'lchamlari": "3200×2100×1800 mm",
          "Og'irligi": "3200 kg"
        }),
        categoryId: "2",
        createdAt: new Date(),
      },
      {
        id: "3",
        name_ru: "Токарный станок MetalMaster T-320",
        name_uz: "Tokar dastgoh MetalMaster T-320",
        description_ru: "Универсальный токарный станок для обработки различных металлических деталей",
        description_uz: "Turli metall qismlarini ishlash uchun universal tokar dastgoh",
        price: 89000000,
        discountPrice: 79000000,
        brand: "MetalCraft",
        status: "in_stock",
        images: [
          "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
        ],
        specifications: JSON.stringify({
          "Maksimal diametr": "320 mm",
          "Maksimal uzunlik": "1000 mm",
          "Shpindel tezligi": "45-2000 ayl/daq",
          "Motor quvvati": "3 kVt",
          "Aniqligi": "0.01 mm",
          "O'lchamlari": "2100×1200×1400 mm",
          "Og'irligi": "1200 kg"
        }),
        categoryId: "2",
        createdAt: new Date(),
      },
    ];

    const admin: User = {
      id: "admin",
      username: "stankuz_admin",
      password: "StankUz2024!",
      role: "admin",
    };

    categories.forEach(category => this.categories.set(category.id, category));
    products.forEach(product => this.products.set(product.id, product));
    this.users.set(admin.id, admin);
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryById(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const newCategory: Category = {
      ...category,
      id,
      productCount: 0,
    };
    this.categories.set(id, newCategory);
    return newCategory;
  }

  async updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined> {
    const existing = this.categories.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...category };
    this.categories.set(id, updated);
    return updated;
  }

  async deleteCategory(id: string): Promise<boolean> {
    return this.categories.delete(id);
  }

  // Products
  async getProducts(filters?: { categoryId?: string; search?: string; brand?: string; minPrice?: number; maxPrice?: number }): Promise<Product[]> {
    let products = Array.from(this.products.values());

    if (filters?.categoryId) {
      products = products.filter(p => p.categoryId === filters.categoryId);
    }

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      products = products.filter(p => 
        p.name_ru.toLowerCase().includes(search) || 
        p.name_uz.toLowerCase().includes(search) ||
        p.description_ru?.toLowerCase().includes(search) ||
        p.description_uz?.toLowerCase().includes(search) ||
        p.brand?.toLowerCase().includes(search)
      );
    }

    if (filters?.brand) {
      products = products.filter(p => p.brand === filters.brand);
    }

    if (filters?.minPrice) {
      products = products.filter(p => p.price >= filters.minPrice!);
    }

    if (filters?.maxPrice) {
      products = products.filter(p => p.price <= filters.maxPrice!);
    }

    return products;
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const newProduct: Product = {
      ...product,
      id,
      createdAt: new Date(),
    };
    this.products.set(id, newProduct);
    return newProduct;
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...product };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  // Inquiries
  async getInquiries(): Promise<Inquiry[]> {
    return Array.from(this.inquiries.values());
  }

  async getInquiryById(id: string): Promise<Inquiry | undefined> {
    return this.inquiries.get(id);
  }

  async createInquiry(inquiry: InsertInquiry): Promise<Inquiry> {
    const id = randomUUID();
    const newInquiry: Inquiry = {
      ...inquiry,
      id,
      status: "new",
      createdAt: new Date(),
    };
    this.inquiries.set(id, newInquiry);
    return newInquiry;
  }

  async updateInquiry(id: string, inquiry: Partial<InsertInquiry>): Promise<Inquiry | undefined> {
    const existing = this.inquiries.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...inquiry };
    this.inquiries.set(id, updated);
    return updated;
  }

  // Users
  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(user: InsertUser): Promise<User> {
    const id = randomUUID();
    const newUser: User = {
      ...user,
      id,
      role: "user",
    };
    this.users.set(id, newUser);
    return newUser;
  }
}

export const storage = new MemStorage();
