import { defineStore } from 'pinia'
import { ref, reactive } from 'vue'

const translations = {
  en: {
    lang: 'English',
    nav: {
      home: 'Home', browse: 'Browse', sell: 'Sell', wishlist: 'Wishlist', cart: 'Cart',
      signin: 'Sign In', signout: 'Sign Out', settings: 'Settings', dashboard: 'Dashboard',
      notifications: 'Notifications', allCategories: 'All Categories', becomeSeller: 'Become a Seller',
      sellOnKlikTrade: 'Sell on KlikTrade', postAd: 'Post an Ad',
    },
    auth: {
      login: 'Sign In', register: 'Create Account', email: 'Email', password: 'Password',
      name: 'Full Name', phone: 'Phone (MoMo)', nationalId: 'National ID Number',
      buyer: 'Buyer', seller: 'Seller', accountType: 'Account Type',
      welcomeBack: 'Welcome back!', joinKlikTrade: 'Join KlikTrade',
      loginSubtitle: 'Sign in to your KlikTrade account',
      registerSubtitle: 'Create your free account in seconds',
      alreadyMember: 'Already a member?', noAccount: "Don't have an account?",
      createAccount: 'Create my account', signIn: 'Sign In',
      nationalIdHint: 'Enter your 16-digit national ID',
      sellerNote: 'Seller accounts require admin approval before listing products.',
      buyerRole: 'I want to buy products', sellerRole: 'I want to sell products',
    },
    home: {
      heroTitle: 'Buy, Sell &', heroSpan: 'Trade in Rwanda',
      heroSub: 'Thousands of listings from individuals and professional sellers across Rwanda.',
      browseAds: 'Browse Listings', postAd: 'Post an Ad',
      browseByCategory: 'Shop by Category', findWhat: 'Explore our most popular departments',
      featured: 'Featured Listings', selectedForYou: 'Hand-picked for you',
      newListings: 'Latest Listings', freshlyPosted: 'Freshly posted',
      viewAll: 'View All', joinUs: 'Join KlikTrade Rwanda',
      joinDesc: 'Create a free account to save favorites, track orders and post your ads.',
      createAccount: 'Create Account',
      forSellers: 'For Sellers', startSelling: 'Start selling for free today',
      sellerDesc: 'Post your listings, reach thousands of buyers and grow your business across Rwanda.',
      forBuyers: 'For Buyers', startBuying: 'Find the best deals in Rwanda',
      buyerDesc: 'Browse thousands of verified listings, compare prices and buy securely with MTN MoMo.',
    },
    product: {
      addToCart: 'Add to Cart', buyNow: 'Buy Now', price: 'Price', condition: 'Condition',
      location: 'Location', category: 'Category', stock: 'In Stock', seller: 'Seller',
      description: 'Description', reviews: 'Reviews', writeReview: 'Write a Review',
      viewAll: 'View All Products', filter: 'Filters', sortBy: 'Sort by',
      newest: 'Newest', priceAsc: 'Price: Low to High', priceDesc: 'Price: High to Low',
      topRated: 'Top Rated', search: 'Search', featured: 'Featured only',
      noProducts: 'No products found', resetFilters: 'Reset Filters',
    },
    settings: {
      title: 'Settings', profile: 'Profile', security: 'Security',
      notifications: 'Notifications', account: 'Account',
      appearance: 'Appearance', language: 'Language',
      darkMode: 'Dark Mode', lightMode: 'Light Mode',
      languageSelect: 'Select Language', saveChanges: 'Save Changes',
      dangerZone: 'Danger Zone', signOut: 'Sign Out',
    },
    dashboard: {
      sellerDashboard: 'Seller Dashboard', buyerDashboard: 'Buyer Dashboard',
      myListings: 'My Listings', myOrders: 'My Orders', myFavorites: 'My Favorites',
      pendingApproval: 'Pending Admin Approval', requestSeller: 'Request Seller Access',
      sellerPending: 'Your seller request is pending admin approval.',
      totalSales: 'Total Sales', activeListings: 'Active Listings',
      addProduct: 'Add Product', requestDelete: 'Request Deletion',
      requestPriceChange: 'Request Price Change', priceChangePending: 'Price change pending',
    },
    admin: {
      dashboard: 'Dashboard', products: 'Products', orders: 'Orders',
      categories: 'Categories', users: 'Users', activities: 'Activities',
      sellerRequests: 'Seller Requests', priceRequests: 'Price Change Requests',
      deleteRequests: 'Delete Requests', approve: 'Approve', reject: 'Reject',
      pending: 'Pending', approved: 'Approved', rejected: 'Rejected',
    },
    general: {
      back: 'Back', submit: 'Submit', cancel: 'Cancel', save: 'Save',
      edit: 'Edit', delete: 'Delete', confirm: 'Confirm', close: 'Close',
      loading: 'Loading...', error: 'An error occurred', success: 'Success',
      currency: 'RWF', search: 'Search products...', filter: 'Filter', sortBy: 'Sort by',
      all: 'All', new: 'New', used: 'Used',
    },
    footer: {
      tagline: "Rwanda's #1 Marketplace", about: 'About', contact: 'Contact',
      terms: 'Terms of Use', privacy: 'Privacy Policy', help: 'Help Center',
      rights: 'All rights reserved.',
    },
  },
}


function deepAssign(target, source) {
  Object.keys(source).forEach(key => {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      if (!target[key] || typeof target[key] !== 'object') target[key] = {}
      deepAssign(target[key], source[key])
    } else {
      target[key] = source[key]
    }
  })
}

export const useI18nStore = defineStore('i18n', () => {
  const lang = ref('en')

  // t is reactive — components can safely destructure it and reactivity is preserved
  const t = reactive({})
  deepAssign(t, translations[lang.value] || translations.en)

function setLang(l) {
  if (translations[l]) {
    lang.value = l
    localStorage.setItem('kt_lang', 'en')
    // Clear existing keys first, then assign
    Object.keys(t).forEach(key => delete t[key])
    deepAssign(t, translations[l])
  }
}

  const availableLanguages = [{ code: 'en', name: 'English', flag: '🇬🇧' }]

  return { lang, t, setLang, availableLanguages }
})
