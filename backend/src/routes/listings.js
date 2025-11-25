const express = require('express');
const {
  getListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
} = require('../controllers/listingController');
const { authenticateToken } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/', getListings);
router.get('/:id', getListingById);
router.post('/', authenticateToken, createListing);
router.put('/:id', authenticateToken, updateListing);
router.delete('/:id', authenticateToken, deleteListing);

module.exports = router;
