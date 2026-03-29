# Mr. Biggs Bar & Grill - Website Master Plan

## 🎯 Project Overview

**Client:** Mr. Biggs Bar & Grill  
**Location:** 596 10th Ave, Hell's Kitchen, New York, NY 10036  
**Mission:** Replace the generic Grubhub template with a "Vibe-First" website that sells the party, not just the burger.

---

## 🎨 Brand Identity

### Core Vibe
- **LGBTQ+ Friendly** - Welcoming, inclusive, celebratory
- **High-Energy** - Loud, fun, unapologetically bold
- **Nightlife-Focused** - Party atmosphere, late-night destination
- **Hell's Kitchen Authentic** - Neighborhood spot with character

### Color Palette

**Primary Colors:**
- **Neon Pink** (`#FF10F0` or `#FF1493`) - Drag culture, energy, fun
- **Electric Purple** (`#9333FF` or `#8B00FF`) - Nightlife, vibrancy
- **Neon Cyan** (`#00FFFF` or `#00D9FF`) - Contrast, pop, modern

**Secondary Colors:**
- **Deep Black** (`#000000`) - Sophisticated backdrop
- **Warm Gold** (`#FFD700` or `#FFC107`) - Premium feel, specials
- **Hot Red** (`#FF0000` or `#DC2626`) - Energy, urgency (specials)

**Accent Colors:**
- **Neon Green** (`#39FF14`) - Call-to-action highlights
- **White** (`#FFFFFF`) - Text contrast, breathing room

**Usage Strategy:**
- Dark mode default (black background with neon accents)
- Neon gradients for CTAs and hero sections
- High contrast for accessibility while maintaining nightlife aesthetic

### Typography

**Primary Font (Headings):**
- **Bebas Neue** or **Oswald** - Bold, condensed, impactful
  - Use for: Hero text, section headers, menu item names
  - Weight: 700 (Bold)

**Secondary Font (Body):**
- **Inter** or **Poppins** - Clean, modern, readable
  - Use for: Body text, descriptions, event details
  - Weights: 400 (Regular), 600 (Semi-bold)

**Accent Font (Special Elements):**
- **Space Grotesk** or **DM Sans** - Playful, modern
  - Use for: Prices, specials, event dates

**Typography Hierarchy:**
- H1: 72-96px (Bebas Neue, Bold)
- H2: 48-64px (Bebas Neue, Bold)
- H3: 32-40px (Bebas Neue, Bold)
- Body: 16-18px (Inter, Regular)
- Small: 14px (Inter, Regular)

---

## 🗺️ Sitemap Strategy

### 1. **Home Page** (`/`)
**Purpose:** Immediate "Vibe Check" - Hook visitors in 3 seconds

**Sections:**
- **Hero Section**
  - Full-screen video background (drag performance, party atmosphere, or animated neon graphics)
  - Overlay text: "Where Hell's Kitchen Parties"
  - CTA: "See What's Happening Tonight"
  - Animated neon border/glow effects

- **Today's Specials** (Dynamic)
  - "$5 Frozen Margaritas All Day"
  - "Tonight's Event" (if applicable)
  - Countdown timer for happy hour
  - Animated price tags with glow effects

- **Upcoming Events** (Preview)
  - Next 3-5 events with dates
  - Drag Race Viewing Party highlighted
  - "View Full Calendar" CTA

- **Menu Highlights** (Visual Grid)
  - Top 5-6 dishes with high-quality images
  - "Order Now" buttons linking to Toast/Grubhub
  - Hover effects with neon glow

- **Why Mr. Biggs?** (Quick Stats)
  - "LGBTQ+ Friendly Since [Year]"
  - "Late Night Food Until 1:45 AM" - **Key Differentiator**
  - "Fast Delivery, Always Ahead of Schedule"
  - "$5 Frozen Margaritas All Day, Every Day"
  - "Fresh Food, Even at 2:30 AM"
  - "Recently Renovated - Better Than Ever"

- **Social Proof**
  - Rotating customer quotes/testimonials
  - Featured review: "Where else can you get traditionally awesome pub food delivered at 230 in the morning?"
  - Review highlights emphasizing fast delivery and food quality
  - Instagram feed integration (optional)

### 2. **Menu Page** (`/menu`)
**Purpose:** Visual menu that drives ordering

**Sections:**
- **Filter Tabs**
  - Burgers, Wings, Appetizers, Drinks, Desserts
  - Active tab has neon glow effect

- **Menu Items Grid**
  - Large, appetizing food photography
  - Item name (bold, neon-accented)
  - Description (concise, mouth-watering)
  - Price (prominent, gold/neon)
  - "Order Now" button (links to Toast/Grubhub)
  - Hover: Scale up + neon border animation

- **Special Sections**
  - "Chef's Favorites" (highlighted)
    - Fish & Chips (feature prominently - highly praised)
    - Juicy Lucy Burger (signature item)
    - Chicken Wings (customer favorite)
  - "Late Night Specials" (after 10 PM items)
  - "Happy Hour Menu" (time-based display)
  - "Post-Drink Favorites" (Nachos, Wings - mentioned in reviews)

- **Ordering Integration**
  - Toast POS integration (if available)
  - Grubhub/Seamless fallback links
  - "Order for Pickup" vs "Order for Delivery" toggle

### 3. **Events Page** (`/events`)
**Purpose:** Dynamic calendar driving foot traffic

**Sections:**
- **Featured Event Banner**
  - Next major event (Drag Race Viewing Party, etc.)
  - Large countdown timer
  - "RSVP" or "Learn More" CTA

- **Event Calendar** (Monthly View)
  - Drag Race Viewing Parties (Fridays) - Highlighted
  - Karaoke Nights
  - Happy Hour (Daily times)
  - Special Events (Pride, Holidays, etc.)
  - Click event → Modal with details

- **Recurring Events**
  - "Every Friday: Drag Race Viewing Party"
  - "Daily Happy Hour: 4 PM - 7 PM"
  - "Karaoke: [Days/Times]"

- **Event Details Modal**
  - Event name, date, time
  - Description
  - Special menu items/drinks
  - "Add to Calendar" button
  - Social share buttons

### 4. **About Page** (`/about`)
**Purpose:** Tell the story, build connection

**Sections:**
- **Our Story**
  - How Mr. Biggs became a Hell's Kitchen staple
  - LGBTQ+ community connection
  - Neighborhood history

- **Our Values**
  - Inclusivity
  - Community
  - Good food, good times

- **Location & Hours**
  - Interactive map
  - Address: 596 10th Ave, New York, NY 10036
  - Phone: (212) 246-2030
  - Hours: 
    - Delivery: 12:00 AM - 1:45 AM
    - Takeout: 12:00 AM - 1:45 AM
    - Dine-In: (To be confirmed)
  - **Proximity Note:** Popular with Midtown hotel guests

- **Team Photos** (Optional)
  - Staff highlights
  - Drag performers (if applicable)

### 5. **Order Now** (`/order`)
**Purpose:** Direct ordering funnel

**Sections:**
- **Ordering Options**
  - Toast POS (primary, if available)
  - Grubhub link
  - Seamless link
  - Phone ordering option

- **Quick Menu Preview**
  - Top items with "Add to Order" CTAs

---

## 🛠️ Tech Stack

### Core Framework
- **Next.js 14+** (App Router)
  - Server-side rendering for SEO
  - API routes for dynamic content
  - Image optimization
  - Route-based code splitting

### Styling
- **Tailwind CSS**
  - Utility-first for rapid development
  - Custom neon color palette
  - Dark mode by default
  - Responsive design utilities

### Animations & Interactions
- **Framer Motion**
  - Page transitions
  - Hover effects (neon glows, scale)
  - Scroll animations
  - Loading states
  - Event countdown animations

### Icons
- **Lucide React**
  - Consistent icon system
  - Lightweight
  - Customizable colors

### Additional Libraries
- **React Hook Form** - Contact/RSVP forms
- **date-fns** - Event date formatting
- **react-intersection-observer** - Scroll animations
- **next-seo** - SEO optimization
- **react-share** - Social sharing

### Third-Party Integrations
- **Toast POS API** (if available) - Menu/ordering
- **Grubhub/Seamless** - Fallback ordering links
- **Google Maps API** - Location embedding
- **Instagram API** (optional) - Social feed

### Deployment
- **Vercel** (recommended) - Optimized for Next.js
- **Netlify** (alternative)

---

## 🔍 SEO Strategy

### Target Keywords

**Primary Keywords:**
- "Best Happy Hour Hell's Kitchen"
- "Drag Race Viewing Party NYC"
- "Late Night Food 10th Ave"
- "LGBTQ+ Friendly Restaurant Hell's Kitchen"
- "Mr. Biggs Bar & Grill"

**Secondary Keywords:**
- "Cheap Drinks Hell's Kitchen"
- "Karaoke Hell's Kitchen"
- "Best Burgers Hell's Kitchen"
- "Late Night Delivery Midtown"
- "Drag Show NYC Hell's Kitchen"
- "Frozen Margaritas NYC"
- "Food Delivery Until 2 AM Hell's Kitchen"
- "Best Fish and Chips Hell's Kitchen"
- "Hotel Food Delivery Midtown"
- "Post-Drink Food Hell's Kitchen"

**Long-Tail Keywords:**
- "Where to watch Drag Race in Hell's Kitchen"
- "Best place for late night food near Times Square"
- "Affordable happy hour Hell's Kitchen"
- "LGBTQ+ bar Hell's Kitchen"
- "Food delivery open until 2 AM Hell's Kitchen"
- "Where to get food delivered at 2:30 AM NYC"
- "Best late night food delivery Midtown"
- "Restaurant open late Hell's Kitchen 10th Ave"

### SEO Implementation

**Technical SEO:**
- Semantic HTML5 structure
- Meta tags (title, description, OG tags)
- Structured data (LocalBusiness schema)
- Sitemap.xml
- Robots.txt
- Fast page load times (< 3 seconds)
- Mobile-first responsive design

**Content SEO:**
- Keyword-rich headings (H1, H2, H3)
- Alt text for all images
- Internal linking strategy
- Blog section (optional): Event recaps, food features

**Local SEO:**
- Google Business Profile optimization
- NAP (Name, Address, Phone) consistency
- Location-specific content
- Reviews integration
- Local business schema markup

**On-Page Optimization:**
- Title tags: "Mr. Biggs Bar & Grill | Hell's Kitchen | Drag Race Viewing Parties"
- Meta descriptions: Include primary keywords + CTA
- Header tags: Include location + keywords
- Image optimization: Compressed, WebP format

**Link Building Strategy:**
- Partner with LGBTQ+ organizations
- Local Hell's Kitchen business directories
- Food blog partnerships
- Event listing sites (Eventbrite, etc.)

---

## 📱 User Experience (UX) Considerations

### Mobile-First Design
- Touch-friendly buttons (min 44x44px)
- Swipeable event calendar
- Sticky "Order Now" button on menu page
- Mobile-optimized video backgrounds

### Accessibility
- WCAG 2.1 AA compliance
- High contrast ratios (neon on black)
- Keyboard navigation support
- Screen reader friendly
- Alt text for all images

### Performance Targets
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Lighthouse Score: 90+

### User Flows
1. **Event Seeker:** Home → Events → Event Details → Add to Calendar
2. **Hungry Customer:** Home → Menu → Order Now → External Ordering
3. **First-Time Visitor:** Home → About → Menu → Events

---

## 🎬 Animation & Interaction Ideas

### Hero Section
- Neon text glow animation (pulsing)
- Particle effects or animated background
- Scroll-triggered reveal animations

### Menu Items
- Hover: Scale up + neon border glow
- Stagger animation on scroll
- "Order Now" button: Pulsing glow effect

### Events Calendar
- Countdown timer with neon numbers
- Event cards: Hover lift + glow
- Smooth transitions between months

### Page Transitions
- Fade + slide animations
- Neon border sweep effect
- Loading states with brand colors

---

## 📊 Success Metrics

### Key Performance Indicators (KPIs)
- **Traffic:** Organic search visits
- **Engagement:** Time on site, pages per session
- **Conversions:** Clicks to order, event RSVPs
- **SEO:** Keyword rankings, local search visibility
- **User Experience:** Bounce rate, mobile vs desktop

### Analytics Setup
- Google Analytics 4
- Google Search Console
- Heat mapping (optional: Hotjar)
- Conversion tracking (order clicks, event clicks)

---

## 🚀 Development Phases

### Phase 1: Foundation
- Next.js setup with App Router
- Tailwind configuration with custom colors
- Basic layout components
- Home page hero section

### Phase 2: Core Pages
- Menu page with visual grid
- Events page with calendar
- About page
- Order page

### Phase 3: Polish
- Animations (Framer Motion)
- SEO optimization
- Performance optimization
- Mobile responsiveness

### Phase 4: Integration
- Toast/Grubhub ordering links
- Google Maps embedding
- Social media integration (optional)
- Analytics setup

### Phase 5: Launch & Iterate
- Deploy to production
- Monitor analytics
- Gather user feedback
- Iterate based on data

---

## 🎯 Brand Voice & Tone

### Voice Characteristics
- **Bold** - Confident, unapologetic
- **Fun** - Playful, energetic
- **Inclusive** - Welcoming, community-focused
- **Authentic** - Real, neighborhood vibe

### Tone Examples
- "Where Hell's Kitchen Parties" (not "Welcome to Mr. Biggs")
- "$5 Frozen Margaritas. All Day. Every Day." (not "We offer frozen margaritas")
- "Drag Race Viewing Party Every Friday" (not "Join us for Drag Race")

---

## 📝 Content Requirements

### Complete Menu Items (From Website Scrape)

**STARTERS:**
- Chicken Fingers ($10.00)
- Mozzarella Sticks ($8.00)
- Mac & Cheese Balls ($8.00)
- Fried Calamari ($15.00)
- Jalapeno Poppers ($9.00)
- Chili Cheese Nachos ($14.00)
- Buff Chix Nachos ($14.00)
- Chicken Quesadilla ($15.00)
- Cheese Quesadilla ($12.00)
- 2 Hot Dogs ($5.00)
- Fried Pickles ($7.00)
- Mac & Cheese Bowl ($10.00)
- Mac w/ Buff & Blue ($12.00)
- Mac w/ Taco ($12.00)
- BLT ($12.00)
- Caesar Salad ($13.00+)
- Arugula Salad ($13.00+)
- Tacos ($3.00)
- Soup of the Day ($8.00)
- Chips & Guacamole ($8.00)

**BURGERS:**
- Angus Beef Sliders ($14.00+)
- 8oz Angus Burger ($14.00+)
- BBQ Bacon Burger ($14.00+)
- Juicy Lucy Burger ($14.00+) - **Signature Item**
- Turkey Burger ($14.00+)

**WINGS:**
- Buffalo Wings ($12.00+)
- BBQ Wings ($12.00+)
- Plain Wings ($12.00+)
- 20 Buffalo Wings ($22.00)
- 20 BBQ Wings ($22.00)
- 20 Plain Wings ($22.00)

**WRAPS:**
- Chicken Caesar Wrap ($12.00)
- Buff Chicken Wrap ($12.00)
- Turkey & Cheddar Wrap ($12.00)

**FRIES:**
- Loaded Curly Fries ($13.00)
- French Fries ($8.00)
- Sweet Potato Fries ($8.00)
- Disco Fries ($10.00)

**PIZZA:**
- 4 Cheese Pizza ($10.00)
- Pepperoni Pizza ($11.00)
- Bacon Pizza ($12.00)
- Chicken Pizza ($12.00)

**MAIN PLATES:**
- Goat Cheese Ravioli ($16.00)
- Grilled Chicken Sandwich ($14.00)
- Fish & Chips ($15.00) - **Highly Praised in Reviews**
- Penne Alla Vodka w/ Chix ($14.00)
- Chicken Milanese ($12.00)
- Chicken Parm w/ Linguini ($14.00)
- Meatballs w/ Linguini ($14.00)
- Chicken and Rice ($13.00)

**DRINKS:**
- $5 Frozen Margaritas (All Day) - **Key Selling Point**

### Customer Review Insights

**Positive Themes from Reviews:**
- **Fast, Reliable Delivery** - "Ahead of schedule," "Sensationally speedy delivery"
- **Food Quality** - "Hot, fresh, timely," "Delicious," "Food has gotten even better after renovation"
- **Late Night Availability** - Delivery until 1:45 AM (mentioned as major plus)
- **Signature Items Praised:**
  - Fish & Chips - "Real cod with traditional beer batter," "Some of the finer fish n chips this side of the pond"
  - Chicken Wings - "Great chicken wings!"
  - Nachos - "Perfect for a post-drinks dinner"
- **Customer Service** - "Went above and beyond to correct order"
- **Renovation** - "Spectacular renovation" mentioned positively

**Review Quotes to Feature:**
- "Where else can you get traditionally awesome pub food delivered at 230 in the morning?"
- "Food was hot, fresh, timely, everything I expected and more 5 out of 5, nailed it."
- "I've ordered from mr. Biggs a few times while staying at hotels in Midtown and the delivery was not only ahead of schedule but it came fresh, the food was delicious and I would highly recommend this place."

**Review Sources:**
- Grubhub Reviews
- Seamless.com Reviews
- Google Reviews (to be verified)

### Operating Hours (Confirmed)
- **Delivery:** 12:00 AM - 1:45 AM (Late night focus!)
- **Takeout:** 12:00 AM - 1:45 AM
- **Dine-In Hours:** (To be confirmed with client)
- **Happy Hour:** (To be confirmed - likely 4 PM - 7 PM based on industry standard)

### Event Information Needed
- **Drag Race Viewing Party** - Every Friday (confirmed from context)
- **Karaoke Nights** - Schedule to be confirmed
- **Happy Hour** - Daily times to be confirmed
- **Special Events** - Pride events, holidays, etc.

### Key Selling Points (From Research)
1. **Late Night Food Champion** - Open until 1:45 AM (rare in NYC)
2. **Fast Delivery** - Consistently ahead of schedule
3. **Post-Renovation Quality** - Food improved after recent renovation
4. **LGBTQ+ Friendly** - Drag Race viewing parties, inclusive atmosphere
5. **Affordable Drinks** - $5 Frozen Margaritas all day
6. **Hotel Guest Favorite** - Popular with Midtown hotel visitors
7. **British Pub Food** - Authentic fish & chips praised

### Photography Needs
- High-quality food photography (especially Fish & Chips, Juicy Lucy Burger, Wings, Nachos)
- Interior shots (party atmosphere, renovated space)
- Event photos (drag shows, karaoke, Drag Race viewing parties)
- Staff/community photos
- Late night atmosphere shots
- Happy hour scenes

---

## 💬 Review Insights & Social Proof Strategy

### Key Review Themes to Highlight

**1. Late Night Champion**
- Multiple reviews mention ordering at 2:30 AM
- "Where else can you get traditionally awesome pub food delivered at 230 in the morning?"
- **Website Strategy:** Prominently feature "Open Until 1:45 AM" on every page
- **CTA:** "Hungry at 2 AM? We've got you."

**2. Fast, Reliable Delivery**
- "Ahead of schedule," "Sensationally speedy delivery"
- "Food was hot, fresh, timely"
- **Website Strategy:** Display delivery time estimates, highlight speed
- **Trust Badge:** "Average Delivery Time: [X] minutes"

**3. Post-Renovation Quality**
- "Food has actually gotten even better here after Biggs' spectacular renovation"
- **Website Strategy:** Mention renovation in About page, showcase new interior photos
- **Messaging:** "Recently Renovated, Better Than Ever"

**4. Signature Dishes to Feature**
- **Fish & Chips:** "Real cod with traditional beer batter," "Some of the finer fish n chips this side of the pond"
- **Chicken Wings:** "Great chicken wings!" (mentioned multiple times)
- **Nachos:** "Perfect for a post-drinks dinner"
- **Website Strategy:** Hero images for these items, customer quotes attached

**5. Hotel Guest Favorite**
- "I've ordered from mr. Biggs a few times while staying at hotels in Midtown"
- **Website Strategy:** SEO targeting "hotel food delivery Midtown"
- **Messaging:** "Midtown Hotel Guests Love Us"

**6. Customer Service Excellence**
- "They went above and beyond to correct my order"
- **Website Strategy:** Display customer service commitment
- **Trust Element:** "We Make It Right" guarantee

### Review Display Strategy

**Home Page:**
- Rotating testimonial carousel with neon glow effects
- Featured quote: "Food was hot, fresh, timely, everything I expected and more 5 out of 5, nailed it."
- Star ratings with neon accent colors

**Menu Page:**
- Customer quotes attached to specific menu items
- "Customer Favorite" badges on highly-rated items
- Review count display: "Rated 5/5 by [X] customers"

**About Page:**
- Full review section with filtering
- Link to Google/Yelp/Grubhub reviews
- "What Our Customers Say" section

### Review Sources to Integrate
- Grubhub reviews (already displayed on current site)
- Seamless.com reviews (already displayed)
- Google Reviews (to be verified and integrated)
- Yelp Reviews (to be verified and integrated)

---

## 🏗️ Post-Renovation Messaging

### Renovation Story
- Recent "spectacular renovation" mentioned positively in reviews
- Food quality improved post-renovation
- **Website Strategy:**
  - Feature "Recently Renovated" badge on homepage
  - Showcase new interior in About page
  - Before/after photos (if available)
  - Emphasize improved experience

### Messaging Examples
- "New Look, Same Great Vibe"
- "Recently Renovated - Better Food, Better Experience"
- "After Our Spectacular Renovation, We're Better Than Ever"

---

## ✅ Next Steps

1. **Client Approval** - Review and approve this master plan
2. **Content Gathering** - Collect menu items, event schedules, photos
3. **Design Mockups** - Create visual designs for key pages
4. **Development** - Begin Next.js build
5. **Content Integration** - Add menu, events, copy
6. **Testing** - Cross-browser, mobile, accessibility
7. **Launch** - Deploy and monitor

---

**Ready to build something that screams "Hell's Kitchen Nightlife"? Let's party. 🎉**

