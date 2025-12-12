import React, { useState } from 'react';
import { Heart, Sparkles, DollarSign, Gift, Play, ArrowRight, ShoppingBag, Church, Palette, Award, Coins, Video, CreditCard, Users, Calendar, Star, Crown, Gem } from 'lucide-react';

const DreamDayDesigner = () => {
  const [points, setPoints] = useState(1500);
  const [level, setLevel] = useState(1);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentWedding, setCurrentWedding] = useState(null);
  const [completedWeddings, setCompletedWeddings] = useState(0);
  const [minigameActive, setMinigameActive] = useState(false);
  const [matchingGame, setMatchingGame] = useState({ cards: [], flipped: [], matched: [] });

  const venues = [
    { id: 1, name: 'Garden Paradise', cost: 500, rating: 4, image: '🏡' },
    { id: 2, name: 'Grand Cathedral', cost: 1200, rating: 5, image: '⛪' },
    { id: 3, name: 'Beach Sunset', cost: 800, rating: 4, image: '🏖️' },
    { id: 4, name: 'Rustic Barn', cost: 600, rating: 3, image: '🌾' }
  ];

  const gowns = [
    { id: 1, name: 'Classic Elegance', cost: 300, style: 'Traditional', image: '👗' },
    { id: 2, name: 'Modern Minimalist', cost: 450, style: 'Contemporary', image: '👰' },
    { id: 3, name: 'Vintage Romance', cost: 400, style: 'Vintage', image: '💃' }
  ];

  const suits = [
    { id: 1, name: 'Classic Tuxedo', cost: 200, style: 'Formal', image: '🤵' },
    { id: 2, name: 'Navy Slim Fit', cost: 250, style: 'Modern', image: '🕴️' },
    { id: 3, name: 'Vintage Three-Piece', cost: 280, style: 'Vintage', image: '👔' }
  ];

  const cakes = [
    { id: 1, name: 'Classic Tiered', cost: 200, flavor: 'Vanilla', image: '🎂' },
    { id: 2, name: 'Chocolate Dream', cost: 220, flavor: 'Chocolate', image: '🍰' },
    { id: 3, name: 'Floral Fantasy', cost: 250, flavor: 'Red Velvet', image: '🧁' }
  ];

  const catering = [
    { id: 1, name: 'Italian Feast', cost: 300, cuisine: 'Italian', image: '🍝' },
    { id: 2, name: 'BBQ Buffet', cost: 280, cuisine: 'American', image: '🍖' },
    { id: 3, name: 'Seafood Deluxe', cost: 350, cuisine: 'Seafood', image: '🦞' }
  ];

  const photography = [
    { id: 1, name: 'Standard Package', cost: 180, hours: 6, image: '📷' },
    { id: 2, name: 'Premium Coverage', cost: 280, hours: 10, image: '📸' },
    { id: 3, name: 'Cinematic Film', cost: 350, hours: 12, image: '🎥' }
  ];

  const music = [
    { id: 1, name: 'DJ Party Mix', cost: 150, style: 'Modern', image: '🎧' },
    { id: 2, name: 'Live Jazz Band', cost: 250, style: 'Classic', image: '🎺' },
    { id: 3, name: 'String Quartet', cost: 220, style: 'Elegant', image: '🎻' }
  ];

  const flowers = [
    { id: 1, name: 'Rose Bouquet', cost: 90, type: 'Classic', image: '💐' },
    { id: 2, name: 'Wildflower Mix', cost: 70, type: 'Rustic', image: '🌻' },
    { id: 3, name: 'Orchid Elegance', cost: 120, type: 'Luxury', image: '🌸' }
  ];

  const invitations = [
    { id: 1, name: 'Classic Embossed', cost: 50, style: 'Traditional', image: '💌' },
    { id: 2, name: 'Modern Minimalist', cost: 60, style: 'Contemporary', image: '✉️' },
    { id: 3, name: 'Vintage Lace', cost: 70, style: 'Vintage', image: '📜' }
  ];

  const jewelry = [
    { id: 1, name: 'Diamond Necklace', cost: 150, type: 'Luxury', image: '💎' },
    { id: 2, name: 'Pearl Earrings', cost: 100, type: 'Classic', image: '📿' },
    { id: 3, name: 'Vintage Brooch', cost: 80, type: 'Vintage', image: '💍' },
    { id: 4, name: 'Royal Tiara', cost: 120, type: 'Royal', image: '👑' }
  ];

  const beauty = [
    { id: 1, name: 'Natural Glam', cost: 90, style: 'Natural', image: '💄' },
    { id: 2, name: 'Bold & Dramatic', cost: 120, style: 'Glamorous', image: '💋' },
    { id: 3, name: 'Vintage Waves', cost: 100, style: 'Vintage', image: '💇' }
  ];

  const bridalParty = [
    { id: 1, name: 'Bridesmaid Dresses', cost: 200, count: 4, image: '👗' },
    { id: 2, name: 'Groomsmen Suits', cost: 180, count: 4, image: '🕴️' },
    { id: 3, name: 'Flower Girl Dress', cost: 60, count: 1, image: '👧' }
  ];

  const transportation = [
    { id: 1, name: 'Luxury Limousine', cost: 150, capacity: 8, image: '🚗' },
    { id: 2, name: 'Vintage Car', cost: 180, capacity: 4, image: '🚙' },
    { id: 3, name: 'Horse Carriage', cost: 200, capacity: 2, image: '🐴' }
  ];

  const favors = [
    { id: 1, name: 'Personalized Candles', cost: 40, quantity: 50, image: '🕯️' },
    { id: 2, name: 'Mini Champagne', cost: 80, quantity: 50, image: '🍾' },
    { id: 3, name: 'Custom Cookies', cost: 60, quantity: 50, image: '🍪' }
  ];

  const ceremony = [
    { id: 1, name: 'Unity Candle', cost: 40, type: 'Traditional', image: '🕯️' },
    { id: 2, name: 'Sand Ceremony', cost: 35, type: 'Modern', image: '⏳' },
    { id: 3, name: 'Wine Box', cost: 50, type: 'Romantic', image: '🍷' }
  ];

  const entertainment = [
    { id: 1, name: 'Photo Booth', cost: 120, hours: 4, image: '📸' },
    { id: 2, name: 'Magician', cost: 150, hours: 2, image: '🎩' },
    { id: 3, name: 'Fireworks Display', cost: 300, duration: 15, image: '🎆' }
  ];

  const decor = [
    { id: 1, name: 'Floral Wonderland', cost: 150, theme: 'Romantic', image: '💐' },
    { id: 2, name: 'Fairy Lights', cost: 100, theme: 'Whimsical', image: '✨' },
    { id: 3, name: 'Elegant Candles', cost: 120, theme: 'Classic', image: '🕯️' }
  ];

  const clients = [
    { name: 'Emma & James', budget: 3000, theme: 'Romantic', deadline: 3 },
    { name: 'Sofia & Michael', budget: 4500, theme: 'Modern', deadline: 5 },
    { name: 'Olivia & William', budget: 3800, theme: 'Vintage', deadline: 4 }
  ];

  const startNewWedding = (client) => {
    setCurrentWedding({
      ...client,
      venue: null,
      gown: null,
      suit: null,
      cake: null,
      catering: null,
      photography: null,
      music: null,
      flowers: null,
      invitations: null,
      jewelry: null,
      beauty: null,
      bridalParty: null,
      transportation: null,
      favors: null,
      ceremony: null,
      entertainment: null,
      decor: [],
      progress: 0
    });
    setActiveTab('planning');
  };

  const getCategoryItems = (category) => {
    const categories = {
      venues, gowns, suits, cakes, catering, photography,
      music, flowers, invitations, jewelry, beauty,
      bridalParty, transportation, favors, ceremony, entertainment, decor
    };
    return categories[category] || [];
  };

  const addToWedding = (category, item) => {
    if (!currentWedding) return;
    if (points < item.cost) {
      alert('Not enough points! Play mini-games or watch ads to earn more.');
      return;
    }

    setPoints(prev => prev - item.cost);
    setCurrentWedding(prev => {
      const updated = { ...prev };
      if (category === 'decor') {
        updated.decor = [...prev.decor, item];
      } else {
        updated[category] = item;
      }
      updated.progress = calculateProgress({ ...updated });
      return updated;
    });
  };

  const calculateProgress = (wedding) => {
    let progress = 0;
    if (wedding.venue) progress += 10;
    if (wedding.gown) progress += 8;
    if (wedding.suit) progress += 8;
    if (wedding.catering) progress += 8;
    if (wedding.photography) progress += 8;
    if (wedding.cake) progress += 8;
    if (wedding.music) progress += 6;
    if (wedding.flowers) progress += 6;
    if (wedding.invitations) progress += 4;
    if (wedding.beauty) progress += 5;
    if (wedding.jewelry) progress += 5;
    if (wedding.ceremony) progress += 4;
    if (wedding.bridalParty) progress += 5;
    if (wedding.transportation) progress += 4;
    if (wedding.entertainment) progress += 4;
    if (wedding.favors) progress += 3;
    if (wedding.decor.length > 0) progress += 4;
    return progress;
  };

  const completeWedding = () => {
    if (currentWedding.progress >= 80) {
      const bonus = Math.floor(currentWedding.budget * 0.4);
      setPoints(prev => prev + bonus);
      setCompletedWeddings(prev => prev + 1);
      setLevel(Math.floor((completedWeddings + 1) / 3) + 1);
      alert(`🎉 Wedding Complete! Client is thrilled! Earned ${bonus} bonus points!`);
      setCurrentWedding(null);
      setActiveTab('dashboard');
    } else {
      alert(`Wedding is only ${currentWedding.progress}% complete. Need at least 80% to finish!`);
    }
  };

  const watchAd = () => {
    alert('📺 Watching ad... (In real app, video ad plays here)');
    setTimeout(() => {
      setPoints(prev => prev + 200);
      alert('🎁 Earned 200 bonus points!');
    }, 1000);
  };

  const purchasePoints = (amount, cost) => {
    alert(`💳 Processing payment of $${cost}... (In real app, connects to payment gateway)`);
    setTimeout(() => {
      setPoints(prev => prev + amount);
      alert(`✅ Purchase successful! Added ${amount} points!`);
    }, 500);
  };

  const startMatchingGame = () => {
    const symbols = ['💐', '💍', '🎂', '🥂', '👰', '🤵', '💒', '🎵'];
    const gameCards = [...symbols, ...symbols]
      .sort(() => Math.random() - 0.5)
      .map((symbol, idx) => ({ id: idx, symbol }));
    
    setMatchingGame({ cards: gameCards, flipped: [], matched: [] });
    setMinigameActive(true);
  };

  const flipCard = (id) => {
    if (matchingGame.flipped.length === 2 || matchingGame.matched.includes(id)) return;
    
    const newFlipped = [...matchingGame.flipped, id];
    setMatchingGame(prev => ({ ...prev, flipped: newFlipped }));

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      const firstCard = matchingGame.cards.find(c => c.id === first);
      const secondCard = matchingGame.cards.find(c => c.id === second);

      setTimeout(() => {
        if (firstCard.symbol === secondCard.symbol) {
          setMatchingGame(prev => ({
            ...prev,
            matched: [...prev.matched, first, second],
            flipped: []
          }));
          setPoints(p => p + 50);
          
          if (matchingGame.matched.length + 2 === matchingGame.cards.length) {
            setTimeout(() => {
              alert('🎉 Game Complete! Earned 200 bonus points!');
              setPoints(p => p + 150);
              setMinigameActive(false);
            }, 500);
          }
        } else {
          setMatchingGame(prev => ({ ...prev, flipped: [] }));
        }
      }, 800);
    }
  };

  const CategoryCard = ({ title, icon, item, category, colorClass }) => {
    const items = getCategoryItems(category);
    
    return (
      <div className="border-2 border-gray-200 rounded-xl p-4">
        <h3 className="font-bold mb-3 flex items-center gap-2">
          {icon} {title} {item && '✓'}
        </h3>
        {item ? (
          <div className="bg-green-50 p-3 rounded-lg">
            <p className="text-2xl mb-1">{item.image}</p>
            <p className="font-semibold">{item.name}</p>
          </div>
        ) : (
          <div className="space-y-2">
            {items.slice(0, 2).map(i => (
              <button
                key={i.id}
                onClick={() => addToWedding(category, i)}
                className={`w-full ${colorClass} p-3 rounded-lg text-left flex justify-between items-center transition-all hover:scale-105`}
              >
                <div>
                  <span className="text-xl mr-2">{i.image}</span>
                  <span className="font-semibold">{i.name}</span>
                </div>
                <span className="font-bold text-purple-600">{i.cost}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent flex items-center gap-2">
                <Heart className="text-pink-500" fill="currentColor" />
                Dream Day Designer
              </h1>
              <p className="text-gray-600 mt-1">Wedding Planner Tycoon - Ultimate Edition</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 text-2xl font-bold text-purple-600">
                <Coins className="w-8 h-8" />
                {points}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Star className="w-4 h-4 text-yellow-500" fill="currentColor" />
                Level {level} • {completedWeddings} Weddings
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-2 mb-6 flex gap-2 overflow-x-auto">
          {['dashboard', 'planning', 'shop', 'minigames', 'points'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-shrink-0 py-3 px-4 rounded-lg font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6">
          {activeTab === 'dashboard' && (
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Calendar className="text-purple-500" />
                Available Clients
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                {clients.map((client, idx) => (
                  <div key={idx} className="border-2 border-purple-200 rounded-xl p-6 hover:shadow-lg transition-all">
                    <div className="flex items-center gap-2 mb-3">
                      <Users className="text-pink-500" />
                      <h3 className="font-bold text-lg">{client.name}</h3>
                    </div>
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <p>💰 Budget: {client.budget} points</p>
                      <p>🎨 Theme: {client.theme}</p>
                      <p>⏰ Deadline: {client.deadline} days</p>
                    </div>
                    <button
                      onClick={() => startNewWedding(client)}
                      className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-2 rounded-lg font-semibold hover:opacity-90 flex items-center justify-center gap-2"
                    >
                      Start Planning <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'planning' && (
            <div>
              {currentWedding ? (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Planning: {currentWedding.name}</h2>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Progress</div>
                      <div className="text-2xl font-bold text-purple-600">{currentWedding.progress}%</div>
                    </div>
                  </div>

                  <div className="bg-gray-200 rounded-full h-4 mb-6">
                    <div
                      className="bg-gradient-to-r from-pink-500 to-purple-500 h-4 rounded-full transition-all"
                      style={{ width: `${currentWedding.progress}%` }}
                    />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <CategoryCard title="⛪ Venue" icon={<Church className="text-purple-500" />} item={currentWedding.venue} category="venues" colorClass="bg-purple-50 hover:bg-purple-100" />
                    <CategoryCard title="👰 Gown" icon={<Sparkles className="text-pink-500" />} item={currentWedding.gown} category="gowns" colorClass="bg-pink-50 hover:bg-pink-100" />
                    <CategoryCard title="🤵 Suit" icon={<ShoppingBag className="text-blue-500" />} item={currentWedding.suit} category="suits" colorClass="bg-blue-50 hover:bg-blue-100" />
                    <CategoryCard title="🎂 Cake" icon="🎂" item={currentWedding.cake} category="cakes" colorClass="bg-yellow-50 hover:bg-yellow-100" />
                    <CategoryCard title="🍽️ Catering" icon="🍽️" item={currentWedding.catering} category="catering" colorClass="bg-orange-50 hover:bg-orange-100" />
                    <CategoryCard title="📸 Photo" icon="📸" item={currentWedding.photography} category="photography" colorClass="bg-indigo-50 hover:bg-indigo-100" />
                    <CategoryCard title="🎵 Music" icon="🎵" item={currentWedding.music} category="music" colorClass="bg-purple-50 hover:bg-purple-100" />
                    <CategoryCard title="💐 Flowers" icon="💐" item={currentWedding.flowers} category="flowers" colorClass="bg-pink-50 hover:bg-pink-100" />
                    <CategoryCard title="💌 Invites" icon="💌" item={currentWedding.invitations} category="invitations" colorClass="bg-blue-50 hover:bg-blue-100" />
                    <CategoryCard title="💎 Jewelry" icon={<Gem className="text-purple-500" />} item={currentWedding.jewelry} category="jewelry" colorClass="bg-purple-50 hover:bg-purple-100" />
                    <CategoryCard title="💄 Beauty" icon="💄" item={currentWedding.beauty} category="beauty" colorClass="bg-pink-50 hover:bg-pink-100" />
                    <CategoryCard title="👗 Party" icon="👗" item={currentWedding.bridalParty} category="bridalParty" colorClass="bg-blue-50 hover:bg-blue-100" />
                    <CategoryCard title="🚗 Transport" icon="🚗" item={currentWedding.transportation} category="transportation" colorClass="bg-green-50 hover:bg-green-100" />
                    <CategoryCard title="🎁 Favors" icon="🎁" item={currentWedding.favors} category="favors" colorClass="bg-yellow-50 hover:bg-yellow-100" />
                    <CategoryCard title="🕯️ Ceremony" icon="🕯️" item={currentWedding.ceremony} category="ceremony" colorClass="bg-orange-50 hover:bg-orange-100" />
                    <CategoryCard title="🎪 Fun" icon="🎪" item={currentWedding.entertainment} category="entertainment" colorClass="bg-pink-50 hover:bg-pink-100" />
                  </div>

                  {currentWedding.progress >= 80 ? (
                    <button
                      onClick={completeWedding}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 flex items-center justify-center gap-2"
                    >
                      <Award className="w-6 h-6" />
                      Complete Wedding & Collect Bonus!
                    </button>
                  ) : (
                    <div className="text-center p-6 bg-blue-50 rounded-xl">
                      <p className="text-lg font-semibold text-blue-900">Need {80 - currentWedding.progress}% more to complete!</p>
                      <p className="text-sm text-blue-600 mt-2">Add more elements to reach 80% completion</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500 mb-4">No active wedding. Select a client from the dashboard!</p>
                  <button
                    onClick={() => setActiveTab('dashboard')}
                    className="bg-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-600"
                  >
                    View Clients
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'minigames' && (
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Play className="text-purple-500" />
                Mini-Games - Earn Points!
              </h2>
              
              {!minigameActive ? (
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="border-2 border-purple-200 rounded-xl p-6 text-center">
                    <div className="text-6xl mb-4">🎴</div>
                    <h3 className="text-xl font-bold mb-2">Wedding Match</h3>
                    <p className="text-gray-600 mb-4">Match wedding-themed cards to earn points!</p>
                    <button
                      onClick={startMatchingGame}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90"
                    >
                      Play Now
                    </button>
                  </div>
                  
                  <div className="border-2 border-blue-200 rounded-xl p-6 text-center opacity-60">
                    <div className="text-6xl mb-4">🎯</div>
                    <h3 className="text-xl font-bold mb-2">Bouquet Toss</h3>
                    <p className="text-gray-600 mb-4">Coming soon!</p>
                    <button disabled className="bg-gray-300 text-gray-500 px-6 py-3 rounded-lg font-semibold">
                      Locked
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="grid grid-cols-4 gap-3 mb-4">
                    {matchingGame.cards.map(card => (
                      <button
                        key={card.id}
                        onClick={() => flipCard(card.id)}
                        className={`aspect-square rounded-xl text-4xl font-bold transition-all ${
                          matchingGame.flipped.includes(card.id) || matchingGame.matched.includes(card.id)
                            ? 'bg-white border-2 border-purple-300'
                            : 'bg-gradient-to-br from-purple-400 to-pink-400'
                        }`}
                      >
                        {(matchingGame.flipped.includes(card.id) || matchingGame.matched.includes(card.id)) ? card.symbol : '?'}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setMinigameActive(false)}
                    className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300"
                  >
                    Exit Game
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'points' && (
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Coins className="text-yellow-500" />
                Get More Points
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="border-2 border-green-300 rounded-xl p-6 bg-green-50">
                  <div className="flex items-center gap-3 mb-4">
                    <Video className="w-12 h-12 text-green-600" />
                    <div>
                      <h3 className="text-xl font-bold">Watch Ad</h3>
                      <p className="text-sm text-gray-600">Earn 200 points</p>
                    </div>
                  </div>
                  <button
                    onClick={watchAd}
                    className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600"
                  >
                    Watch Video Ad
                  </button>
                </div>

                <div className="border-2 border-blue-300 rounded-xl p-6 bg-blue-50">
                  <div className="flex items-center gap-3 mb-4">
                    <Gift className="w-12 h-12 text-blue-600" />
                    <div>
                      <h3 className="text-xl font-bold">Daily Bonus</h3>
                      <p className="text-sm text-gray-600">Free 100 points</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setPoints(p => p + 100)}
                    className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600"
                  >
                    Claim Daily Reward
                  </button>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-4">💳 Purchase Points</h3>
              <div className="grid md:grid-cols-4 gap-4">
                {[
                  { points: 1000, cost: 0.99 },
                  { points: 5000, cost: 3.99, popular: true },
                  { points: 15000, cost: 9.99 },
                  { points: 50000, cost: 24.99, vip: true }
                ].map((pack, idx) => (
                  <div key={idx} className={`border-2 rounded-xl p-6 text-center ${
                    pack.vip ? 'border-yellow-400 bg-gradient-to-b from-yellow-50 to-orange-50' :
                    pack.popular ? 'border-purple-400 bg-purple-50' : 'border-gray-200'
                  }`}>
                    {pack.vip && (
                      <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-2">
                        <Crown className="w-3 h-3 inline mr-1" />
                        ULTIMATE
                      </div>
                    )}
                    {pack.popular && (
                      <div className="bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-2">
                        BEST VALUE
                      </div>
                    )}
                    <div className="text-4xl font-bold text-purple-600 mb-2">{pack.points.toLocaleString()}</div>
                    <div className="text-sm text-gray-600 mb-4">Points</div>
                    <button
                      onClick={() => purchasePoints(pack.points, pack.cost)}
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 flex items-center justify-center gap-2"
                    >
                      <CreditCard className="w-4 h-4" />
                      ${pack.cost}
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-2 border-yellow-400 rounded-xl p-6 bg-gradient-to-r from-yellow-50 to-orange-50">
                <div className="flex items-center gap-3 mb-4">
                  <Crown className="w-10 h-10 text-yellow-600" />
                  <div>
                    <h3 className="text-xl font-bold">VIP Subscription</h3>
                    <p className="text-sm text-gray-600">Unlock exclusive benefits!</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-white p-3 rounded-lg">
                    <p className="text-sm">✨ No Ads</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg">
                    <p className="text-sm">⚡ 2x Point Earnings</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg">
                    <p className="text-sm">💎 Exclusive Items</p>
                  </div>
                  <div className="bg-white p-3 rounded-lg">
                    <p className="text-sm">🎁 Daily 500 Bonus</p>
                  </div>
                </div>
                <button
                  onClick={() => alert('VIP Subscription: $4.99/month (Coming soon!)')}
                  className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 rounded-lg font-bold hover:opacity-90"
                >
                  Subscribe for $4.99/month
                </button>
              </div>
            </div>
          )}

          {activeTab === 'shop' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">🛍️ Complete Wedding Catalog</h2>
              <div className="space-y-6 max-h-96 overflow-y-auto">
                {[
                  { title: '⛪ Venues', items: venues },
                  { title: '👰 Gowns', items: gowns },
                  { title: '🤵 Suits', items: suits },
                  { title: '🎂 Cakes', items: cakes },
                  { title: '🍽️ Catering', items: catering },
                  { title: '📸 Photography', items: photography },
                  { title: '🎵 Music', items: music },
                  { title: '💐 Flowers', items: flowers },
                  { title: '💌 Invitations', items: invitations },
                  { title: '💎 Jewelry', items: jewelry },
                  { title: '💄 Beauty Services', items: beauty },
                  { title: '👗 Bridal Party', items: bridalParty },
                  { title: '🚗 Transportation', items: transportation },
                  { title: '🎁 Wedding Favors', items: favors },
                  { title: '🕯️ Ceremony Items', items: ceremony },
                  { title: '🎪 Entertainment', items: entertainment },
                  { title: '✨ Decor', items: decor }
                ].map(({ title, items }) => (
                  <div key={title}>
                    <h3 className="font-bold text-lg mb-3">{title}</h3>
                    <div className="grid md:grid-cols-3 gap-3">
                      {items.map(item => (
                        <div key={item.id} className="border rounded-lg p-4 flex justify-between items-center hover:bg-purple-50 transition-all">
                          <div>
                            <span className="text-2xl mr-2">{item.image}</span>
                            <span className="font-semibold">{item.name}</span>
                          </div>
                          <span className="text-purple-600 font-bold">{item.cost} pts</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DreamDayDesigner;
                
