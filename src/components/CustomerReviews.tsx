import React, { useState } from 'react';
import { REVIEWS } from '../data/restaurantData';
import { Review } from '../types';
import { Star, MessageSquareQuote, ChevronLeft, ChevronRight, CheckCircle2, Plus, X } from 'lucide-react';

interface CustomerReviewsProps {
  darkMode: boolean;
}

export const CustomerReviews: React.FC<CustomerReviewsProps> = ({ darkMode }) => {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  // New review form state
  const [newAuthor, setNewAuthor] = useState('');
  const [newLocation, setNewLocation] = useState('Multan');
  const [newRating, setNewRating] = useState(5);
  const [newDish, setNewDish] = useState('');
  const [newComment, setNewComment] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviewsList.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviewsList.length) % reviewsList.length);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newComment) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author: newAuthor,
      location: newLocation,
      rating: newRating,
      date: 'Just Now',
      comment: newComment,
      avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 100)}?auto=format&fit=crop&w=200&q=80`,
      favoriteDish: newDish || 'Desi Karahi',
      verifiedDiner: true,
    };

    setReviewsList([newReview, ...reviewsList]);
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setModalOpen(false);
      setNewAuthor('');
      setNewComment('');
      setNewDish('');
    }, 1500);
  };

  return (
    <section id="reviews" className={`py-20 relative transition-colors ${
      darkMode ? 'bg-stone-950 text-stone-100' : 'bg-amber-50/50 text-stone-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 mb-3">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Verified Guest Experiences</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Loved by <span className="text-amber-600 dark:text-amber-400">Diners & Families</span>
          </h2>
          <p className={`mt-3 text-sm sm:text-base ${
            darkMode ? 'text-stone-400' : 'text-stone-600'
          }`}>
            Read genuine feedback from guests who experienced our authentic Pakistani Karahi, Dum Biryani, and warm Multani hospitality.
          </p>

          <button
            onClick={() => setModalOpen(true)}
            className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold px-5 py-2.5 rounded-full text-xs shadow-md hover:shadow-lg transition-all cursor-pointer"
            id="write-review-btn"
          >
            <Plus className="w-4 h-4" />
            <span>Share Your Experience</span>
          </button>
        </div>

        {/* Featured Testimonial Slider Card */}
        <div className="max-w-4xl mx-auto relative">
          {reviewsList[currentIndex] && (
            <div className={`p-8 sm:p-12 rounded-3xl border shadow-2xl relative overflow-hidden transition-all ${
              darkMode
                ? 'bg-stone-900 border-amber-500/30'
                : 'bg-white border-amber-900/10 shadow-amber-900/5'
            }`}>
              {/* Giant Background Quote Icon */}
              <MessageSquareQuote className="w-32 h-32 absolute -right-6 -bottom-6 text-amber-500/10 pointer-events-none" />

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 relative z-10">
                <img
                  src={reviewsList[currentIndex].avatar}
                  alt={reviewsList[currentIndex].author}
                  className="w-20 h-20 rounded-full object-cover border-2 border-amber-400 shadow-md shrink-0"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-grow">
                  {/* Star Rating Row */}
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < reviewsList[currentIndex].rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-stone-300 dark:text-stone-700'
                        }`}
                      />
                    ))}
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400 ml-2">
                      5.0 Exceptional
                    </span>
                  </div>

                  <p className={`text-base sm:text-xl font-serif italic leading-relaxed ${
                    darkMode ? 'text-stone-200' : 'text-stone-800'
                  }`}>
                    "{reviewsList[currentIndex].comment}"
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-stone-200 dark:border-stone-800">
                    <div>
                      <h4 className="font-serif font-bold text-base flex items-center gap-2">
                        <span>{reviewsList[currentIndex].author}</span>
                        {reviewsList[currentIndex].verifiedDiner && (
                          <span className="text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Verified Diner
                          </span>
                        )}
                      </h4>
                      <p className="text-xs text-stone-400">
                        {reviewsList[currentIndex].location} • {reviewsList[currentIndex].date}
                      </p>
                    </div>

                    {reviewsList[currentIndex].favoriteDish && (
                      <div className="bg-amber-500/10 px-3 py-1 rounded-xl text-xs font-semibold text-amber-600 dark:text-amber-400 border border-amber-500/20">
                        Favorite: {reviewsList[currentIndex].favoriteDish}
                      </div>
                    )}
                  </div>

                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center justify-between mt-8 pt-4 border-t border-stone-200 dark:border-stone-800">
                <span className="text-xs font-semibold text-stone-400">
                  Review {currentIndex + 1} of {reviewsList.length}
                </span>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePrev}
                    className="p-2.5 rounded-full bg-stone-800 text-amber-400 hover:bg-amber-500 hover:text-stone-950 transition-colors shadow-md cursor-pointer"
                    title="Previous Review"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2.5 rounded-full bg-stone-800 text-amber-400 hover:bg-amber-500 hover:text-stone-950 transition-colors shadow-md cursor-pointer"
                    title="Next Review"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

            </div>
          )}
        </div>

      </div>

      {/* Review Submission Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-lg p-6 sm:p-8 rounded-3xl border shadow-2xl relative ${
            darkMode ? 'bg-stone-900 border-stone-800 text-white' : 'bg-white border-amber-900/10 text-stone-900'
          }`}>
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-stone-800 text-stone-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif font-bold text-2xl text-amber-500 mb-1">
              Write a Review
            </h3>
            <p className="text-xs text-stone-400 mb-6">
              Share your dining experience at Wasaib Mela Restaurant.
            </p>

            {submitSuccess ? (
              <div className="text-center py-8">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-3" />
                <h4 className="font-serif font-bold text-xl">Thank You!</h4>
                <p className="text-xs text-stone-400 mt-1">Your review has been published successfully.</p>
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="e.g. Shahbaz Ahmed"
                    className="w-full px-4 py-2.5 rounded-xl border text-xs sm:text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-amber-500 border-stone-700"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">City / Location</label>
                    <input
                      type="text"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      placeholder="Multan"
                      className="w-full px-4 py-2.5 rounded-xl border text-xs sm:text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-amber-500 border-stone-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Rating</label>
                    <select
                      value={newRating}
                      onChange={(e) => setNewRating(Number(e.target.value))}
                      className="w-full px-4 py-2.5 rounded-xl border text-xs sm:text-sm bg-stone-800 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 border-stone-700"
                    >
                      <option value={5}>⭐⭐⭐⭐⭐ (5/5)</option>
                      <option value={4}>⭐⭐⭐⭐ (4/5)</option>
                      <option value={3}>⭐⭐⭐ (3/5)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Favorite Dish Tried</label>
                  <input
                    type="text"
                    value={newDish}
                    onChange={(e) => setNewDish(e.target.value)}
                    placeholder="e.g. Royal Mutton Karahi"
                    className="w-full px-4 py-2.5 rounded-xl border text-xs sm:text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-amber-500 border-stone-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Your Feedback *</label>
                  <textarea
                    required
                    rows={4}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Tell us about the food quality, service, and atmosphere..."
                    className="w-full px-4 py-2.5 rounded-xl border text-xs sm:text-sm bg-transparent focus:outline-none focus:ring-2 focus:ring-amber-500 border-stone-700"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold py-3 rounded-xl shadow-lg hover:from-amber-400 hover:to-amber-500 transition-all text-xs sm:text-sm cursor-pointer"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
