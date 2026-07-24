import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { VideoSection } from './components/VideoSection';
import { CateringWizard } from './components/CateringWizard';
import { AboutSection } from './components/AboutSection';
import { LocationsSection } from './components/LocationsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { BlogSection } from './components/BlogSection';
import { GiftCardsSection } from './components/GiftCardsSection';
import { FaqSection } from './components/FaqSection';
import { ItemCustomizeModal } from './components/ItemCustomizeModal';
import { TableBookingModal } from './components/TableBookingModal';
import { CartDrawer } from './components/CartDrawer';
import { CmsManagerModal } from './components/CmsManagerModal';

import {
  INITIAL_MENU_ITEMS,
  REVIEWS as INITIAL_REVIEWS,
  BLOG_POSTS,
  FAQS,
  INITIAL_ANNOUNCEMENTS
} from './data/joeyZazasData';
import { MenuItem, Review, StoreAnnouncement } from './types';

function MainAppContent() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [announcements, setAnnouncements] = useState<StoreAnnouncement[]>(INITIAL_ANNOUNCEMENTS);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals state
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isCmsOpen, setIsCmsOpen] = useState(false);

  const handleUpdateMenuItem = (updatedItem: MenuItem) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    );
  };

  const handleToggleAnnouncement = (id: string) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a))
    );
  };

  const handleAddReview = (newReview: Review) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  const navigateToMenu = (category = 'all') => {
    setActiveCategory(category);
    setActiveTab('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCatering = () => {
    setActiveTab('catering');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeroSearch = (query: string) => {
    setSearchQuery(query);
    setActiveTab('menu');
    const menuEl = document.getElementById('menu');
    if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-stone-900 font-sans">
      
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenCms={() => setIsCmsOpen(true)}
        announcements={announcements}
      />

      {/* Dynamic View Routing */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            {/* Hero Section styled with dark backdrop, search bar & circular showcase image */}
            <Hero
              onOrderNow={() => navigateToMenu('all')}
              onExploreCatering={navigateToCatering}
              onSearchSubmit={handleHeroSearch}
            />

            {/* Menu Section with Circular Categories Grid & Featured Popular Orders */}
            <MenuSection
              menuItems={menuItems}
              onSelectItem={(item) => setCustomizingItem(item)}
              externalCategory={activeCategory}
              onSelectCategory={(catId) => {
                if (catId === 'catering') {
                  navigateToCatering();
                } else {
                  setActiveCategory(catId);
                }
              }}
              externalSearch={searchQuery}
            />

            <VideoSection />
            <AboutSection />
            <CateringWizard />
            <ReviewsSection reviews={reviews} onAddReview={handleAddReview} />
            <LocationsSection />
          </>
        )}

        {activeTab === 'menu' && (
          <MenuSection
            menuItems={menuItems}
            onSelectItem={(item) => setCustomizingItem(item)}
            externalCategory={activeCategory}
            onSelectCategory={(catId) => {
              if (catId === 'catering') {
                navigateToCatering();
              } else {
                setActiveCategory(catId);
              }
            }}
            externalSearch={searchQuery}
          />
        )}

        {activeTab === 'videos' && <VideoSection />}

        {activeTab === 'catering' && <CateringWizard />}

        {activeTab === 'about' && <AboutSection />}

        {activeTab === 'locations' && <LocationsSection />}

        {activeTab === 'gift-cards' && <GiftCardsSection />}

        {activeTab === 'blog' && <BlogSection posts={BLOG_POSTS} />}

        {activeTab === 'faqs' && <FaqSection faqs={FAQS} />}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenCms={() => setIsCmsOpen(true)}
      />

      {/* Global Modals & Drawers */}
      <ItemCustomizeModal
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
      />

      <TableBookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

      <CartDrawer />

      <CmsManagerModal
        isOpen={isCmsOpen}
        onClose={() => setIsCmsOpen(false)}
        menuItems={menuItems}
        onUpdateMenuItem={handleUpdateMenuItem}
        announcements={announcements}
        onToggleAnnouncement={handleToggleAnnouncement}
      />

    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <MainAppContent />
    </CartProvider>
  );
}
