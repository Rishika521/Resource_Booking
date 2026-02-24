// src/services/api.js

export const api = {
  /**
   * Fetch resources with optional filter
   * @param {Object} filter - Optional filter object (e.g. { type: 'ROOMS' })
   * @returns {Promise<Array>}
   */
  getResources: (filter = {}) => 
    new Promise((res, rej) => {
      setTimeout(() => {
        // Simulate random error
        if (Math.random() < 0.05) return rej(new Error('Failed to fetch resources'));
        
        const resources = [
          { id: 1, name: "Conference Room A", type: "Room", stock: 2, price: "800", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400" },
          { id: 2, name: "MacBook Pro M2", type: "Electronic", stock: 5, price: "120000", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400" },
          { id: 3, name: "Tesla Model 3", type: "Vehicle", stock: 3, price: "5000000", image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=400" },
          { id: 4, name: "Electric Scooter", type: "Vehicle", stock: 0, price: "30000", image: "https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=400" },
          { id: 5, name: "iPhone 15 Pro", type: "Electronic", stock: 12, price: "122999", image: "" },
          { id: 6, name: "Focus Pod Beta", type: "Room", stock: 1, price: "400", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=400" },
          { id: 7, name: "Dell UltraSharp 34\"", type: "Electronic", stock: 8, price: "75000", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=400" },
          { id: 8, name: "Executive Suite", type: "Room", stock: 0, price: "2500", image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=400" },
          { id: 9, name: "Mountain E-Bike", type: "Vehicle", stock: 4, price: "85000", image: "https://images.unsplash.com/photo-1571068316344-75bc76f77891?auto=format&fit=crop&q=80&w=400" },
          { id: 10, name: "DSLR Camera Kit", type: "Equipment", stock: 2, price: "150000", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=400" },
          { id: 11, name: "Projector 4K", type: "Equipment", stock: 6, price: "45000", image: "https://images.unsplash.com/photo-1535016120720-40c646bebbbb?auto=format&fit=crop&q=80&w=400" },
          { id: 12, name: "iPad Pro 12.9\"", type: "Electronic", stock: 15, price: "99900", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=400" }
        ];

        // Ensure filter only runs if there are valid keys
        const filtered = Object.keys(filter).length > 0
          ? resources.filter(r => 
              Object.entries(filter).every(([key, val]) => {
                if (!val) return true; // Skip empty filters
                
                // 1. Convert everything to lowercase and trim spaces
                const itemAttr = String(r[key]).toLowerCase().trim();
                const filterVal = String(val).toLowerCase().trim();
                
                // 2. Normalize both (remove trailing 's' to handle Room vs Rooms)
                const normalizedItem = itemAttr.replace(/s$/, "");
                const normalizedFilter = filterVal.replace(/s$/, "");
                
                return normalizedItem === normalizedFilter;
              })
            )
          : resources;
          
        res(filtered);
      }, 600);
    }),

  checkAvailability: (id, date) => 
    new Promise((res, rej) => {
      setTimeout(() => {
        if (!id || !date) return rej(new Error('Missing parameters'));
        res(Math.random() > 0.2);
      }, 800);
    }),

  submitBooking: (data) => 
    new Promise((res, rej) => {
      setTimeout(() => {
        if (!data || !data.resourceId || !data.userName) return rej(new Error('Invalid booking data'));
        res({ success: true, ref: 'BK-' + Math.floor(Math.random() * 1000000) });
      }, 1000);
    }),
};