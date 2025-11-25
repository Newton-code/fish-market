# TODO: Add Location to Listings

## Backend Changes
- [x] Update `backend/src/models/userModel.js` to add `location` field (string, allowNull: true)
- [x] Update `backend/src/models/listingModel.js` to add `location` field (string, allowNull: true)
- [x] Update `backend/src/controllers/listingController.js` to handle `location` in createListing and updateListing
- [x] Update `backend/src/migrations/001_init.sql` to add location columns to users and listings tables

## Frontend Changes
- [x] Update `src/components/FishCard.js` to display location in the card
- [x] Update `src/screens/SellerHomeScreen.js` to display location in seller's listings
- [x] Update `src/screens/BuyerHomeScreen.js` mock data to include location for testing

## Testing
- [ ] Test creating a listing with location
- [ ] Test displaying location in buyer and seller screens
