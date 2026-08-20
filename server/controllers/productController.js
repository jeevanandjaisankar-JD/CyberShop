import asyncHandler from 'express-async-handler';
import mongoose from 'mongoose';
import Product from '../models/Product.js';

/**
 * @desc    Fetch all products with Search, Category Filter, Sorting & Pagination
 * @route   GET /api/products
 * @access  Public
 */
export const getProducts = asyncHandler(async (req, res) => {
  const pageSize = Number(req.query.limit) || 12;
  const page = Number(req.query.page) || 1;

  // Search keyword (matches title, description, or brand)
  const keyword = req.query.keyword
    ? {
        $or: [
          { title: { $regex: req.query.keyword, $options: 'i' } },
          { description: { $regex: req.query.keyword, $options: 'i' } },
          { brand: { $regex: req.query.keyword, $options: 'i' } },
        ],
      }
    : {};

  // Category filter
  const categoryFilter = req.query.category && req.query.category !== 'all'
    ? { category: { $regex: new RegExp(`^${req.query.category}$`, 'i') } }
    : {};

  // Brand filter
  const brandFilter = req.query.brand && req.query.brand !== 'all'
    ? { brand: { $regex: new RegExp(`^${req.query.brand}$`, 'i') } }
    : {};

  // Price range filter
  const priceFilter = {};
  if (req.query.minPrice || req.query.maxPrice) {
    priceFilter.price = {};
    if (req.query.minPrice) priceFilter.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) priceFilter.price.$lte = Number(req.query.maxPrice);
  }

  // Combine query filters
  const query = {
    ...keyword,
    ...categoryFilter,
    ...brandFilter,
    ...priceFilter,
  };

  // Sorting
  let sortOption = { createdAt: -1 }; // default newest
  if (req.query.sort === 'price-asc') sortOption = { price: 1 };
  if (req.query.sort === 'price-desc') sortOption = { price: -1 };
  if (req.query.sort === 'top-rated') sortOption = { rating: -1 };
  if (req.query.sort === 'name-asc') sortOption = { title: 1 };

  const count = await Product.countDocuments(query);
  const products = await Product.find(query)
    .sort(sortOption)
    .limit(pageSize)
    .skip(pageSize * (page - 1));

  res.json({
    success: true,
    data: products,
    page,
    pages: Math.ceil(count / pageSize),
    totalProducts: count,
  });
});

/**
 * @desc    Get top featured products
 * @route   GET /api/products/featured
 * @access  Public
 */
export const getFeaturedProducts = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 6;
  const products = await Product.find({
    $or: [{ isFeatured: true }, { rating: { $gte: 4.5 } }],
  })
    .sort({ rating: -1 })
    .limit(limit);

  res.json({
    success: true,
    data: products,
  });
});

/**
 * @desc    Get distinct list of product categories
 * @route   GET /api/products/categories
 * @access  Public
 */
export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Product.find().distinct('category');
  res.json({
    success: true,
    data: categories,
  });
});

/**
 * @desc    Fetch single product by ID or slug
 * @route   GET /api/products/:id
 * @access  Public
 */
export const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  let product;
  if (mongoose.Types.ObjectId.isValid(id)) {
    product = await Product.findById(id);
  } else {
    product = await Product.findOne({ slug: id });
  }

  if (product) {
    res.json({
      success: true,
      data: product,
    });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

/**
 * @desc    Create a product
 * @route   POST /api/products
 * @access  Private/Admin
 */
export const createProduct = asyncHandler(async (req, res) => {
  const {
    title,
    price,
    discountPrice,
    description,
    images,
    brand,
    category,
    countInStock,
    specs,
    isFeatured,
  } = req.body;

  if (!title || price === undefined || !description || !category || !brand) {
    res.status(400);
    throw new Error('Please provide all required fields: title, price, description, category, brand');
  }

  const product = new Product({
    user: req.user._id,
    title,
    price,
    discountPrice: discountPrice || 0,
    description,
    images: images && images.length > 0 ? images : ['https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80'],
    brand,
    category,
    countInStock: countInStock || 0,
    specs: specs || [],
    isFeatured: isFeatured || false,
    rating: 0,
    numReviews: 0,
  });

  const createdProduct = await product.save();
  res.status(201).json({
    success: true,
    data: createdProduct,
  });
});

/**
 * @desc    Update a product
 * @route   PUT /api/products/:id
 * @access  Private/Admin
 */
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    product.title = req.body.title || product.title;
    product.price = req.body.price !== undefined ? req.body.price : product.price;
    product.discountPrice = req.body.discountPrice !== undefined ? req.body.discountPrice : product.discountPrice;
    product.description = req.body.description || product.description;
    product.images = req.body.images || product.images;
    product.brand = req.body.brand || product.brand;
    product.category = req.body.category || product.category;
    product.countInStock = req.body.countInStock !== undefined ? req.body.countInStock : product.countInStock;
    product.specs = req.body.specs || product.specs;
    product.isFeatured = req.body.isFeatured !== undefined ? req.body.isFeatured : product.isFeatured;

    const updatedProduct = await product.save();
    res.json({
      success: true,
      data: updatedProduct,
    });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

/**
 * @desc    Delete a product
 * @route   DELETE /api/products/:id
 * @access  Private/Admin
 */
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await product.deleteOne();
    res.json({ success: true, message: 'Product removed successfully' });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

/**
 * @desc    Create new product review
 * @route   POST /api/products/:id/reviews
 * @access  Private
 */
export const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;

  if (!rating || !comment) {
    res.status(400);
    throw new Error('Please provide rating and comment');
  }

  const product = await Product.findById(req.params.id);

  if (product) {
    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user._id.toString()
    );

    if (alreadyReviewed) {
      res.status(400);
      throw new Error('You have already reviewed this product');
    }

    const review = {
      user: req.user._id,
      name: req.user.name,
      rating: Number(rating),
      comment,
    };

    product.reviews.push(review);
    product.numReviews = product.reviews.length;
    product.rating =
      product.reviews.reduce((acc, item) => item.rating + acc, 0) /
      product.reviews.length;

    await product.save();
    res.status(201).json({ success: true, message: 'Review added successfully' });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});
