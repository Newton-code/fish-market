const { Listing, User } = require('../models');
const multer = require('multer');
const path = require('path');

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
});

const getListings = async (req, res) => {
  try {
    const { fishType, status } = req.query;
    const where = {};
    if (fishType) where.fishType = fishType;
    if (status) where.status = status;
    else where.status = 'available'; // default to available

    const listings = await Listing.findAll({
      where,
      include: [{ model: User, as: 'seller', attributes: ['id', 'name'] }],
      order: [['createdAt', 'DESC']],
    });
    res.json({ listings });
  } catch (error) {
    res.status(500).json({ message: 'Failed to get listings', error: error.message });
  }
};

const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findByPk(req.params.id, {
      include: [{ model: User, as: 'seller', attributes: ['id', 'name', 'email'] }],
    });
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }
    res.json({ listing });
  } catch (error) {
    res.status(500).json({ message: 'Failed to get listing', error: error.message });
  }
};

const createListing = [
  upload.single('image'),
  async (req, res) => {
    try {
      const { title, description, price, fishType, weight, location } = req.body;
      const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

      const listing = await Listing.create({
        userId: req.user.id,
        title,
        description,
        price: parseFloat(price),
        fishType,
        weight: parseFloat(weight),
        imageUrl,
        location,
        status: 'available',
      });

      res.status(201).json({
        message: 'Listing created successfully',
        listing,
      });
    } catch (error) {
      res.status(500).json({ message: 'Failed to create listing', error: error.message });
    }
  },
];

const updateListing = [
  upload.single('image'),
  async (req, res) => {
    try {
      const listing = await Listing.findByPk(req.params.id);
      if (!listing) {
        return res.status(404).json({ message: 'Listing not found' });
      }
      if (listing.userId !== req.user.id) {
        return res.status(403).json({ message: 'Not authorized to update this listing' });
      }

      const { title, description, price, fishType, weight, status, location } = req.body;
      const imageUrl = req.file ? `/uploads/${req.file.filename}` : listing.imageUrl;

      listing.title = title || listing.title;
      listing.description = description || listing.description;
      listing.price = price ? parseFloat(price) : listing.price;
      listing.fishType = fishType || listing.fishType;
      listing.weight = weight ? parseFloat(weight) : listing.weight;
      listing.imageUrl = imageUrl;
      listing.location = location || listing.location;
      listing.status = status || listing.status;

      await listing.save();
      res.json({
        message: 'Listing updated successfully',
        listing,
      });
    } catch (error) {
      res.status(500).json({ message: 'Failed to update listing', error: error.message });
    }
  },
];

const deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findByPk(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }
    if (listing.userId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this listing' });
    }

    await listing.destroy();
    res.json({ message: 'Listing deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete listing', error: error.message });
  }
};

module.exports = {
  getListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
};
