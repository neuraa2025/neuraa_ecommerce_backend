import { PrismaClient, Gender, ClothingType } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seeding...");

  // Clean existing data (optional - remove if you want to keep existing data)
  await prisma.wishlistItem.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.tryOnTask.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.review.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.subcategory.deleteMany();
  await prisma.category.deleteMany();
  await prisma.brand.deleteMany();
  await prisma.address.deleteMany();
  await prisma.user.deleteMany();

  // Create Brands
  const brands = await Promise.all([
    prisma.brand.create({
      data: {
        brandId: "nike-001",
        name: "Nike",
        logo: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop",
      },
    }),
    prisma.brand.create({
      data: {
        brandId: "adidas-001",
        name: "Adidas",
        logo: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=200&h=200&fit=crop",
      },
    }),
    prisma.brand.create({
      data: {
        brandId: "zara-001",
        name: "Zara",
        logo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&h=200&fit=crop",
      },
    }),
    prisma.brand.create({
      data: {
        brandId: "hm-001",
        name: "H&M",
        logo: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=200&h=200&fit=crop",
      },
    }),
  ]);

  // Create Categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: "Clothing",
      },
    }),
    prisma.category.create({
      data: {
        name: "Footwear",
      },
    }),
    prisma.category.create({
      data: {
        name: "Accessories",
      },
    }),
  ]);

  // Create Subcategories
  const subcategories = await Promise.all([
    prisma.subcategory.create({
      data: {
        name: "T-Shirts",
        categoryId: categories[0].id,
      },
    }),
    prisma.subcategory.create({
      data: {
        name: "Jeans",
        categoryId: categories[0].id,
      },
    }),
    prisma.subcategory.create({
      data: {
        name: "Dresses",
        categoryId: categories[0].id,
      },
    }),
    prisma.subcategory.create({
      data: {
        name: "Sneakers",
        categoryId: categories[1].id,
      },
    }),
    prisma.subcategory.create({
      data: {
        name: "Boots",
        categoryId: categories[1].id,
      },
    }),
  ]);

  // Create Users
  const users = await Promise.all([
    prisma.user.create({
      data: {
        userId: "user-001",
        name: "John Doe",
        email: "john.doe@example.com",
        role: "user",
      },
    }),
    prisma.user.create({
      data: {
        userId: "user-002",
        name: "Jane Smith",
        email: "jane.smith@example.com",
        role: "user",
      },
    }),
    prisma.user.create({
      data: {
        userId: "admin-001",
        name: "Admin User",
        email: "admin@example.com",
        role: "admin",
      },
    }),
    prisma.user.create({
      data: {
        userId: "user-003",
        name: "Alice Johnson",
        email: "alice.johnson@example.com",
        role: "user",
      },
    }),
  ]);

  // Create Addresses
  const addresses = await Promise.all([
    prisma.address.create({
      data: {
        userId: users[0].id,
        phone: "+1234567890",
        addressLine1: "123 Main Street",
        addressLine2: "Apt 4B",
        pincode: "10001",
        state: "New York",
        country: "USA",
        addressType: "BILLING",
        isDefault: true,
      },
    }),
    prisma.address.create({
      data: {
        userId: users[0].id,
        phone: "+1234567890",
        addressLine1: "456 Oak Avenue",
        pincode: "10002",
        state: "New York",
        country: "USA",
        addressType: "SHIPPING",
        isDefault: false,
      },
    }),
    prisma.address.create({
      data: {
        userId: users[1].id,
        phone: "+0987654321",
        addressLine1: "789 Pine Road",
        pincode: "90210",
        state: "California",
        country: "USA",
        addressType: "BILLING",
        isDefault: true,
      },
    }),
  ]);

  // Create Products
  const products = await Promise.all([
    prisma.product.create({
      data: {
        productId: "prod-001",
        name: "Classic White T-Shirt",
        description: "Comfortable cotton t-shirt perfect for everyday wear",
        price: 29.99,
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
        color: "White",
        discount: 10,
        brandId: brands[0].id,
        categoryId: categories[0].id,
        subcategoryId: subcategories[0].id,
        gender: Gender.UNISEX,
        clothingType: ClothingType.UPPER,
        stock: 100,
      },
    }),
    prisma.product.create({
      data: {
        productId: "prod-002",
        name: "Blue Denim Jeans",
        description: "Classic blue jeans with a comfortable fit",
        price: 79.99,
        image:
          "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop",
        color: "Blue",
        discount: 15,
        brandId: brands[2].id,
        categoryId: categories[0].id,
        subcategoryId: subcategories[1].id,
        gender: Gender.UNISEX,
        clothingType: ClothingType.LOWER,
        stock: 75,
      },
    }),
    prisma.product.create({
      data: {
        productId: "prod-003",
        name: "Summer Floral Dress",
        description: "Beautiful floral dress perfect for summer occasions",
        price: 89.99,
        image:
          "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop",
        color: "Floral",
        discount: 20,
        brandId: brands[3].id,
        categoryId: categories[0].id,
        subcategoryId: subcategories[2].id,
        gender: Gender.FEMALE,
        clothingType: ClothingType.FULL_BODY,
        stock: 50,
      },
    }),
    prisma.product.create({
      data: {
        productId: "prod-004",
        name: "Running Sneakers",
        description: "High-performance running shoes with excellent cushioning",
        price: 129.99,
        image:
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop",
        color: "Black/White",
        discount: 25,
        brandId: brands[0].id,
        categoryId: categories[1].id,
        subcategoryId: subcategories[3].id,
        gender: Gender.UNISEX,
        clothingType: ClothingType.LOWER,
        stock: 60,
      },
    }),
    prisma.product.create({
      data: {
        productId: "prod-005",
        name: "Leather Boots",
        description: "Stylish leather boots for all seasons",
        price: 159.99,
        image:
          "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500&h=500&fit=crop",
        color: "Brown",
        brandId: brands[1].id,
        categoryId: categories[1].id,
        subcategoryId: subcategories[4].id,
        gender: Gender.UNISEX,
        clothingType: ClothingType.LOWER,
        stock: 40,
      },
    }),
    prisma.product.create({
      data: {
        productId: "prod-006",
        name: "Black Hoodie",
        description: "Comfortable black hoodie with front pocket",
        price: 59.99,
        image:
          "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop",
        color: "Black",
        discount: 5,
        brandId: brands[1].id,
        categoryId: categories[0].id,
        subcategoryId: subcategories[0].id,
        gender: Gender.UNISEX,
        clothingType: ClothingType.UPPER,
        stock: 80,
      },
    }),
  ]);

  // Create Carts
  const carts = await Promise.all([
    prisma.cart.create({
      data: {
        userId: users[0].id,
      },
    }),
    prisma.cart.create({
      data: {
        userId: users[1].id,
      },
    }),
  ]);

  // Create Cart Items
  await Promise.all([
    prisma.cartItem.create({
      data: {
        cartId: carts[0].id,
        productId: products[0].id,
        quantity: 2,
      },
    }),
    prisma.cartItem.create({
      data: {
        cartId: carts[0].id,
        productId: products[3].id,
        quantity: 1,
      },
    }),
    prisma.cartItem.create({
      data: {
        cartId: carts[1].id,
        productId: products[2].id,
        quantity: 1,
      },
    }),
  ]);

  // Create Wishlists
  const wishlists = await Promise.all([
    prisma.wishlist.create({
      data: {
        userId: users[0].id,
      },
    }),
    prisma.wishlist.create({
      data: {
        userId: users[1].id,
      },
    }),
  ]);

  // Create Wishlist Items
  await Promise.all([
    prisma.wishlistItem.create({
      data: {
        wishlistId: wishlists[0].id,
        productId: products[4].id,
      },
    }),
    prisma.wishlistItem.create({
      data: {
        wishlistId: wishlists[1].id,
        productId: products[1].id,
      },
    }),
    prisma.wishlistItem.create({
      data: {
        wishlistId: wishlists[1].id,
        productId: products[5].id,
      },
    }),
  ]);

  // Create Orders
  const orders = await Promise.all([
    prisma.order.create({
      data: {
        orderId: "ORD-001",
        userId: users[0].id,
        status: "DELIVERED",
        total: 159.97,
        shippingAddressId: addresses[1].id,
        billingAddressId: addresses[0].id,
        shippingMethod: "Standard",
        shippingCost: 9.99,
        trackingNumber: "TRK123456789",
        shippedAt: new Date("2024-01-15"),
        deliveredAt: new Date("2024-01-20"),
      },
    }),
    prisma.order.create({
      data: {
        orderId: "ORD-002",
        userId: users[1].id,
        status: "SHIPPED",
        total: 89.99,
        shippingAddressId: addresses[2].id,
        billingAddressId: addresses[2].id,
        shippingMethod: "Express",
        shippingCost: 15.99,
        trackingNumber: "TRK987654321",
        shippedAt: new Date("2024-01-18"),
      },
    }),
  ]);

  // Create Order Items
  await Promise.all([
    prisma.orderItem.create({
      data: {
        orderId: orders[0].id,
        productId: products[0].id,
        quantity: 2,
        price: 29.99,
        discount: 10,
        subtotal: 53.98,
        status: "DELIVERED",
      },
    }),
    prisma.orderItem.create({
      data: {
        orderId: orders[0].id,
        productId: products[3].id,
        quantity: 1,
        price: 129.99,
        discount: 25,
        subtotal: 97.49,
        status: "DELIVERED",
      },
    }),
    prisma.orderItem.create({
      data: {
        orderId: orders[1].id,
        productId: products[2].id,
        quantity: 1,
        price: 89.99,
        discount: 20,
        subtotal: 71.99,
        status: "SHIPPED",
      },
    }),
  ]);

  // Create Reviews
  await Promise.all([
    prisma.review.create({
      data: {
        productId: products[0].id,
        userId: users[0].id,
        rating: 5,
        comment: "Great quality t-shirt! Very comfortable and fits perfectly.",
      },
    }),
    prisma.review.create({
      data: {
        productId: products[0].id,
        userId: users[1].id,
        rating: 4,
        comment: "Good quality, but runs a bit small. Order one size up.",
      },
    }),
    prisma.review.create({
      data: {
        productId: products[1].id,
        userId: users[0].id,
        rating: 5,
        comment: "Perfect fit jeans! Love the color and quality.",
      },
    }),
    prisma.review.create({
      data: {
        productId: products[2].id,
        userId: users[1].id,
        rating: 4,
        comment: "Beautiful dress, perfect for summer events.",
      },
    }),
    prisma.review.create({
      data: {
        productId: products[3].id,
        userId: users[0].id,
        rating: 5,
        comment: "Excellent running shoes! Very comfortable for long runs.",
      },
    }),
    prisma.review.create({
      data: {
        productId: products[4].id,
        userId: users[1].id,
        rating: 4,
        comment: "Stylish boots, good quality leather.",
      },
    }),
  ]);

  // Create Blog Posts
  await Promise.all([
    prisma.blogPost.create({
      data: {
        title: "Summer Fashion Trends 2024",
        content:
          "Discover the hottest fashion trends for summer 2024. From vibrant colors to sustainable fabrics, this season is all about making a statement while being environmentally conscious. Floral patterns are making a huge comeback, and we're seeing a lot of lightweight, breathable fabrics that are perfect for the warmer months.",
        authorId: users[2].id,
      },
    }),
    prisma.blogPost.create({
      data: {
        title: "How to Style Your Denim",
        content:
          "Denim is a timeless classic that never goes out of style. Whether you prefer skinny jeans, straight-leg, or wide-leg styles, there are countless ways to incorporate denim into your wardrobe. From casual weekend looks to dressed-up evening outfits, denim can be your go-to choice for any occasion.",
        authorId: users[2].id,
      },
    }),
    prisma.blogPost.create({
      data: {
        title: "Sustainable Fashion: Making Better Choices",
        content:
          "In today's world, sustainable fashion is more important than ever. Learn how to make environmentally conscious choices when shopping for clothes. From choosing quality over quantity to supporting brands that prioritize ethical manufacturing, every small step counts towards a more sustainable future.",
        authorId: users[0].id,
      },
    }),
    prisma.blogPost.create({
      data: {
        title: "The Perfect Sneaker Guide",
        content:
          "Finding the perfect pair of sneakers can be challenging with so many options available. Whether you're looking for running shoes, casual sneakers, or athletic footwear, this guide will help you make the right choice based on your needs, foot type, and personal style preferences.",
        authorId: users[1].id,
      },
    }),
  ]);

  // Create Try-On Tasks
  await Promise.all([
    prisma.tryOnTask.create({
      data: {
        userId: users[0].id,
        modelImage:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
        clothImage: products[0].image,
        clothType: ClothingType.UPPER,
        taskId: "task-001",
        status: "COMPLETED",
        progress: 100,
        downloadUrl:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=600&fit=crop",
        startedAt: new Date("2024-01-10T10:00:00Z"),
        completedAt: new Date("2024-01-10T10:05:00Z"),
      },
    }),
    prisma.tryOnTask.create({
      data: {
        userId: users[1].id,
        modelImage:
          "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=600&fit=crop",
        clothImage: products[2].image,
        clothType: ClothingType.FULL_BODY,
        taskId: "task-002",
        status: "COMPLETED",
        progress: 100,
        downloadUrl:
          "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=600&fit=crop",
        startedAt: new Date("2024-01-12T14:00:00Z"),
        completedAt: new Date("2024-01-12T14:08:00Z"),
      },
    }),
    prisma.tryOnTask.create({
      data: {
        userId: users[0].id,
        modelImage:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
        clothImage: products[5].image,
        clothType: ClothingType.UPPER,
        taskId: "task-003",
        status: "IN_PROGRESS",
        progress: 75,
        startedAt: new Date("2024-01-20T09:00:00Z"),
      },
    }),
    prisma.tryOnTask.create({
      data: {
        userId: users[1].id,
        modelImage:
          "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=600&fit=crop",
        clothImage: products[1].image,
        clothType: ClothingType.LOWER,
        taskId: "task-004",
        status: "FAILED",
        progress: 0,
        error: "Image processing failed due to invalid format",
        startedAt: new Date("2024-01-18T16:00:00Z"),
        completedAt: new Date("2024-01-18T16:02:00Z"),
      },
    }),
    prisma.tryOnTask.create({
      data: {
        userId: users[3].id,
        modelImage:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop",
        clothImage: products[3].image,
        clothType: ClothingType.LOWER,
        taskId: "task-005",
        status: "CREATED",
        progress: 0,
      },
    }),
  ]);

  console.log("✅ Database seeding completed successfully!");
  console.log(`
📊 Seeded data summary:
- ${brands.length} Brands
- ${categories.length} Categories  
- ${subcategories.length} Subcategories
- ${users.length} Users
- ${addresses.length} Addresses
- ${products.length} Products
- ${carts.length} Carts with cart items
- ${wishlists.length} Wishlists with wishlist items
- ${orders.length} Orders with order items
- 6 Reviews
- 4 Blog Posts
- 5 Try-On Tasks
  `);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Error during seeding:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
