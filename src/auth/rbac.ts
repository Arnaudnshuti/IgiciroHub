import { UserRole } from './AuthContext';

export const canAccessStack = (role: UserRole, stack: string): boolean => {
  const farmerStacks = ['AddCrop', 'MyCrops', 'DiseaseDetection'];
  const buyerStacks = ['Orders', 'SavedCrops'];
  const commonStacks = ['Settings', 'Notifications', 'VoiceAssistant', 'Chat', 'MessagePreview', 'PriceDetail', 'CropDetail'];

  if (commonStacks.includes(stack)) return true;
  if (role === 'farmer') return farmerStacks.includes(stack) || commonStacks.includes(stack);
  if (role === 'buyer') return buyerStacks.includes(stack) || commonStacks.includes(stack);
  return false; // guest
};

export const canPostMarketplaceListing = (role: UserRole) => role === 'farmer';
export const profileShowsListings = (role: UserRole) => role === 'farmer';
export const profileShowsOrders = (role: UserRole) => role === 'buyer';
export const profileShowsSaved = (role: UserRole) => role === 'buyer';
