const slug = "video-background-block";

export const dashboardInfo = (info) => {
  const { version, adminUrl, pluginUrl = '', deleteDataOnUninstall, uninstallNonce, googleFonts = false, googleFontsNonce = '' } = info;



  return {
    name: `Video Background Block`,
    displayName: `Video Background Block - Use video backgrounds in sections`,
    description:
      "Add self-hosted video backgrounds to any section, with layer animations and a template library. YouTube, Vimeo and advanced overlays are in Pro.",
    slug,
    version,

    media: {
      // Bundled with the plugin (assets/images), so the dashboard loads no remote media: the same icons
      // browsers got from ps.w.org/video-background-block/assets/. (No component displays a banner.)
      logo: `${pluginUrl}assets/images/icon-128x128.png`,
      thumbnail: `${pluginUrl}assets/images/icon.svg`,
      isYoutube: false,
    },
    pages: {
      org: `https://wordpress.org/plugins/${slug}/`,
      landing: `https://bplugins.com/products/${slug}/`,
      docs: `https://bplugins.com/docs/${slug}/`,
      pricing: `https://bplugins.com/products/${slug}/pricing`,
    },
    freemius: {
      product_id: 20161,
      plan_id: 33454,
      public_key: "pk_c450cd26984f6b711540a633d4fa1",
    },
    adminUrl,
    pluginUrl,
    deleteDataOnUninstall,
    uninstallNonce,
    googleFonts,
    googleFontsNonce,
    startCreate: {
      title: "Video Background Block",
      content: "<!-- wp:vbb/video-bg /-->",
    },
  };
};

export const welcomeInfo = (adminUrl = "") => ({
  // Hero card keyword chips
  keywords: ["Self-hosted", "Templates", "Animations"],
  keywordsLabel: "Supports",

  // Getting Started tabbed steps
  gettingStarted: {
    tabs: [
      {
        key: "gutenberg",
        label: "Gutenberg",
        steps: [
          {
            num: 1,
            title: "Add the Block",
            body: "Open the block editor. Click <strong>+</strong> or type <strong>/Video Background</strong>.",
            link: { url: `${adminUrl}post-new.php`, label: "Open Editor" },
          },
          {
            num: 2,
            title: "Set Your Video",
            body: "Add a self-hosted <strong>MP4</strong> video (WebM and OGG optional) and a poster image as the background. YouTube and Vimeo backgrounds are in Pro.",
          },
          {
            num: 3,
            title: "Add Your Content",
            body: "Add headings, text and buttons inside the section, then style and animate them in the block settings.",
          },
          {
            num: 4,
            title: "Align & Publish",
            body: "Place the content at the top, center or bottom, choose the text alignment, then publish.",
          },
        ],
      },
      {
        key: "shortcode",
        label: "Shortcode",
        steps: [
          {
            num: 1,
            title: "Create a Video Background",
            body: "Go to <strong>Video Background</strong> in your admin menu and click <strong>Add New</strong>.",
            link: { url: `${adminUrl}post-new.php?post_type=vbb`, label: "Add New" },
          },
          {
            num: 2,
            title: "Build & Publish",
            body: "Set the video and add your content, then <strong>Publish</strong> the post.",
          },
          {
            num: 3,
            title: "Copy the Shortcode",
            body: "Go to <strong>Video Background -> ShortCodes</strong> to find and copy the shortcode (e.g. <code>[vbb id=\"123\"]</code>).",
            link: { url: `${adminUrl}edit.php?post_type=vbb`, label: "All ShortCodes" },
          },
          {
            num: 4,
            title: "Paste & Display",
            body: "Paste the shortcode into any post, page, widget, or page builder layout.",
          },
        ],
      },
      {
        key: "elementor",
        label: "Elementor",
        steps: [
          {
            num: 1,
            title: "Create a Video Background",
            body: "Go to <strong>Video Background -> Add New</strong> to build and publish, then copy its shortcode.",
            link: { url: `${adminUrl}post-new.php?post_type=vbb`, label: "Add New" },
          },
          {
            num: 2,
            title: "Edit with Elementor",
            body: "Open any post or page in the <strong>Elementor</strong> editor.",
          },
          {
            num: 3,
            title: "Add Shortcode Widget",
            body: "Search for the <strong>Shortcode</strong> widget in the Elementor elements panel and drag it into your layout.",
          },
          {
            num: 4,
            title: "Paste Shortcode",
            body: "Paste your shortcode (e.g., <code>[vbb id=\"123\"]</code>) into the widget input field and save your changes.",
          },
        ],
      },
      {
        key: "php",
        label: "PHP",
        steps: [
          {
            num: 1,
            title: "Get the ID",
            body: "Go to <strong>Video Background -> ShortCodes</strong> and note the <strong>ID</strong> you want to embed.",
            link: { url: `${adminUrl}edit.php?post_type=vbb`, label: "All ShortCodes" },
          },
          {
            num: 2,
            title: "Copy PHP Function",
            body: "Copy the WordPress <code>do_shortcode</code> function: <pre><code>&lt;?php echo do_shortcode('[vbb id=\"YOUR_ID\"]'); ?&gt;</code></pre>",
          },
          {
            num: 3,
            title: "Insert in Template",
            body: "Open your theme or template files (e.g., <code>single.php</code>, <code>page.php</code>) in an editor.",
          },
          {
            num: 4,
            title: "Replace ID & Save",
            body: "Paste the code into your PHP file and replace <code>YOUR_ID</code> with the actual ID.",
          },
        ],
      },
    ],
  },

  // Changelogs — each list item starts with <strong>Type:</strong> for badges
  changelogs: [
    {
      version: "3.0.2",
      type: "update",
      list: [
        "<strong>New:</strong> Template Library connect step and a \"Load Google Fonts\" setting.",
        "<strong>Fixed:</strong> Nested sections, embeds inside sections and mobile settings; removed the Freemius Lite SDK.",
      ],
    },
    {
      version: "3.0.1",
      type: "new",
      list: [
        "<strong>New:</strong> Added a Black Friday deal page with live sale prices; the promotional banner and plugin action link now open it.",
      ],
    },
    {
      version: "3.0.0",
      type: "new",
      list: [
        "<strong>New:</strong> Template Library — import ready-made video background sections from the editor header (Free & Pro templates).",
        "<strong>New:</strong> Layer system — style and animate any block inside a Video Background section.",
        "<strong>New:</strong> Entry animations with \"Start after\" delay presets and live preview.",
        "<strong>New:</strong> Loop animations (Pulse, Bounce) with speed control.",
        "<strong>New:</strong> Hover effects (Grow, Lift, Fade) and click actions (open a link, scroll to a section).",
        "<strong>New:</strong> Layer Typography with Google Fonts, Fit to Content, Absolute Position and z-index controls.",
        "<strong>New:</strong> Responsive layer options — hide or disable animation per device.",
        "<strong>New (Pro):</strong> Advanced entry/loop effects, fine-tune timing, Word by Word animation, Number Counter, hover colors and repeat play modes.",
      ],
    },
    {
      version: "2.0.5",
      type: "update",
      list: [
        "<strong>Update</strong>: Added Black Friday & Cyber Monday (BFCM) promotional banner.",
      ],
    },
    { version: "2.0.4", type: "update", list: ["<strong>Security:</strong> Fixed a stored XSS issue and improved sanitization of block style attributes."], },
    { version: "2.0.3", type: "new", list: ["<strong>New (Pro):</strong> Audio Support.", "<strong>New (Pro):</strong> Display Condition.", ], },
    {
      version: "2.0.2",
      type: "update",
      list: ["<strong>Update:</strong> Separated Free and Pro Code."],
    },
    {
      version: "2.0.1",
      type: "update",
      list: ["<strong>Update:</strong> Added a modern and intuitive dashboard layout."],
    },
    {
      version: "2.0.0",
      type: "update",
      list: [
        "<strong>New:</strong> Universal Shortcodes — compatible with all page builders.",
        "<strong>New:</strong> Added advanced features to the Video Background block.",
        "<strong>Update:</strong> Added a modern dashboard to this plugin.",
      ],
    },
  ],
  changelogsLimit: 6,
  changelogsReadMoreLabel: "View More Changelogs",

  // Pro-only features (shortcodes, self-hosted video, the desktop poster, the Template Library and the layer panels are free)
  proFeatures: [
    "Everything in Free, plus advanced Pro features",
    "YouTube video as background",
    "Vimeo video as background",
    "Separate video sources for tablet and mobile",
    "Separate poster images for tablet and mobile",
    "Poster options: show/hide, blur with blur amount, dominant color (auto/manual)",
    "YouTube background support with no-cookie domain option",
    "Vimeo background support",
    "Overlay controls: color or gradient, opacity, blend mode",
    "Overlay patterns: dots, grid, diagonal with opacity",
    "Animated overlay with subtle motion",
    "Noise texture overlay",
    "Cinematic vignette overlay",
    "Min height and padding controls (desktop/tablet/mobile)",
    "Video fit options: cover, contain, fill",
    "Segment loop control (start/end)",
    "Playback speed control",
    "36 premium templates in the Template Library",
    "6 more entry animations: rotate, spin and flip",
    "Replay animations every time they scroll into view, or repeat with count and pause",
    "Fine-tune animation timing: exact delay, duration and distance",
    "Loop animations: float, flash, shake and swing, with loop count",
    "Word by Word text animation",
    "Number Counter with optional progress ring",
    "Hover colour change: text, background or gradient",
  ],
});

export const demoInfo = {
  demos: [
    {
      icon: "",
      title: "Default",
      description: "",
      category: "",
      type: "iframe",
      url: "https://bblockswp.com/demo/video-background/",
    },
    {
      icon: "",
      title: "Pattern Overly (Pro)",
      description: "",
      category: "",
      type: "iframe",
      url: "https://bblockswp.com/demo/video-background-pattern-overly/",
    },
    {
      icon: "",
      title: "Blend Mode (Pro)",
      description: "",
      category: "",
      type: "iframe",
      url: "https://bblockswp.com/demo/video-background-blend-mode/",
    },
    {
      icon: "",
      title: "Animated Overly (Pro)",
      description: "",
      category: "",
      type: "iframe",
      url: "https://bblockswp.com/demo/video-background-animated-overly/",
    },

    {
      icon: "",
      title: "Cinematic Vignette (Pro)",
      description: "",
      category: "",
      type: "iframe",
      url: "https://bblockswp.com/demo/video-background-cinematic-vignette/",
    },
    {
      icon: "",
      title: "PlayBack Speed(2x) And Poster Loader (Pro)",
      description: "",
      category: "",
      type: "iframe",
      url: "https://bblockswp.com/demo/video-background-playback/",
    },
    {
      icon: "",
      title: "Essential Collection",
      description: "",
      category: "",
      children: [
        {
          title: "Event & Wedding – Luxury Wedding Planning",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-event-wedding-luxury-wedding-planning/",
        },
        {
          title: "Travel – Tropical Island Escape",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-travel-tropical-island-escape/",
        },
        {
          title: "Travel & Tourism – Discover the Mediterranean",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-travel-tourism-discover-the-mediterranean/",
        },
        {
          title: "Startup – Deep-Tech Innovation Lab",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-startup-deep-tech-innovation-lab/",
        },
        {
          title: "Startup – Idea to Launch Studio",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-startup-idea-to-launch-studio/",
        },
        {
          title: "Technology & SaaS – AI Analytics Platform",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-technology-saas-ai-analytics-platform/",
        },
        {
          title: "Restaurant – Wine Bar & Tasting Room",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-restaurant-wine-bar-tasting-room/",
        },
        {
          title: "Restaurant – Artisan Bakery & Patisserie",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-restaurant-artisan-bakery-patisserie/",
        },
        {
          title: "Restaurant – Elegant Fine Dining",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-restaurant-elegant-fine-dining/",
        },
        {
          title: "Photography – Portrait & Fashion Studio",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-photography-portrait-fashion-studio/",
        },
        {
          title: "Environment – Ocean & Reef Protection",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-environment-ocean-reef-protection/",
        },
        {
          title: "Environment – Forest Conservation Trust",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-environment-forest-conservation-trust/",
        },
        {
          title: "Hospitality – Boutique Hotel Suites",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-hospitality-boutique-hotel-suites/",
        },
        {
          title: "Healthcare – Medical Research Laboratory",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-healthcare-medical-research-laboratory/",
        },
        {
          title: "Wellness – Yoga & Meditation Studio",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-wellness-yoga-meditation-studio/",
        },
        {
          title: "Fashion – Clean Beauty & Skincare Brand",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-fashion-clean-beauty-skincare-brand/",
        },
        {
          title: "Fashion – Runway Collection Launch",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-fashion-runway-collection-launch/",
        },
        {
          title: "Fashion & Lifestyle – New Season Collection",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-fashion-lifestyle-new-season-collection/",
        },
        {
          title: "Events – Music Festival Line-Up",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-events-music-festival-line-up/",
        },
        {
          title: "Media – Film Production Company",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-media-film-production-company/",
        },
        {
          title: "eCommerce – Fine Jewelry Collection",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-ecommerce-fine-jewelry-collection/",
        },
        {
          title: "eCommerce – Seasonal Online Sale",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-ecommerce-seasonal-online-sale/",
        },
        {
          title: "Portfolio – Fine Artist & Painter",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-portfolio-fine-artist-painter/",
        },
        {
          title: "Creative Studio – Brand & Type Design",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-creative-studio-brand-type-design/",
        },
        {
          title: "Coming Soon – Grand Opening Celebration",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-coming-soon-grand-opening-celebration/",
        },
        {
          title: "Business – Executive Leadership & Culture",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-business-executive-leadership-culture/",
        },
        {
          title: "Construction – General Contractor & Builders",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-construction-general-contractor-builders/",
        },
        {
          title: "Automotive – Motorcycle Tours & Custom Bikes",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-automotive-motorcycle-tours-custom-bikes/",
        },
        {
          title: "Automotive – Electric Vehicle & Charging",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-automotive-electric-vehicle-charging/",
        },
        {
          title: "App – Wearable Health Tracker",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-app-wearable-health-tracker/",
        },
      ],
    },
    {
      icon: "",
      title: "Premium Collection",
      description: "",
      category: "",
      children: [
        {
          title: "Travel – Adventure & Trekking Tours",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-travel-adventure-trekking-tours/",
        },
        {
          title: "SaaS & Technology – Cybersecurity Solutions",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-saas-technology-cybersecurity-solutions/",
        },
        {
          title: "SaaS & Technology – Cloud Platform Showcase",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-saas-technology-cloud-platform-showcase/",
        },
        {
          title: "Restaurant – Specialty Coffee House",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-restaurant-specialty-coffee-house/",
        },
        {
          title: "Architecture – Design & Planning Studio",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-architecture-design-planning-studio/",
        },
        {
          title: "Real Estate – Luxury Villa Listing",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-real-estate-luxury-villa-listing/",
        },
        {
          title: "Real Estate – Luxury Property Showcase",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-real-estate-luxury-property-showcase/",
        },
        {
          title: "Videography – Wedding & Brand Film",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-videography-wedding-brand-film/",
        },
        {
          title: "Nonprofit – Community Food Bank Donation",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-nonprofit-community-food-bank-donation/",
        },
        {
          title: "Nonprofit – Mental Health Charity",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-nonprofit-mental-health-charity/",
        },
        {
          title: "Environment – Renewable Solar Energy",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-environment-renewable-solar-energy/",
        },
        {
          title: "Hospitality – Beach Resort & Spa",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-hospitality-beach-resort-spa/",
        },
        {
          title: "Healthcare – Specialist Hospital & Imaging",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-healthcare-specialist-hospital-imaging/",
        },
        {
          title: "Healthcare – Family Medical Clinic",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-healthcare-family-medical-clinic/",
        },
        {
          title: "Wellness – Day Spa & Skin Clinic",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-wellness-day-spa-skin-clinic/",
        },
        {
          title: "Fitness – Boxing & Combat Club",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-fitness-boxing-combat-club/",
        },
        {
          title: "Fitness & Gym – Strength and Conditioning Club",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-fitness-gym-strength-and-conditioning-club/",
        },
        {
          title: "Finance – Accounting & Tax Advisory",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-finance-accounting-tax-advisory/",
        },
        {
          title: "Finance – Crypto Exchange & Fintech App",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-finance-crypto-exchange-fintech-app/",
        },
        {
          title: "Finance – Wealth & Investment Management",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-finance-wealth-investment-management/",
        },
        {
          title: "Events – Business & Leadership Summit",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-events-business-leadership-summit/",
        },
        {
          title: "Media – Esports & Gaming Community",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-media-esports-gaming-community/",
        },
        {
          title: "Media – Podcast Show & New Episodes",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-media-podcast-show-new-episodes/",
        },
        {
          title: "Education – Kids STEM & Coding Camp",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-education-kids-stem-coding-camp/",
        },
        {
          title: "Education – University Admissions",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-education-university-admissions/",
        },
        {
          title: "Education & Online Courses – Learn Without Limits",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-education-online-courses-learn-without-limits/",
        },
        {
          title: "eCommerce – Luxury Watch Product Launch",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-ecommerce-luxury-watch-product-launch/",
        },
        {
          title: "Digital Agency – Performance Marketing",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-digital-agency-performance-marketing/",
        },
        {
          title: "Digital Agency – Full-Service Studio",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-digital-agency-full-service-studio/",
        },
        {
          title: "Personal Brand – Keynote Speaker & Coach",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-personal-brand-keynote-speaker-coach/",
        },
        {
          title: "Industrial – Manufacturing & Metal Fabrication",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-industrial-manufacturing-metal-fabrication/",
        },
        {
          title: "Construction – General Contractor & Builders",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-construction-general-contractor-builders-2/",
        },
        {
          title: "Coming Soon – Product Launch Countdown",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-coming-soon-product-launch-countdown/",
        },
        {
          title: "Business – Global Company Introduction",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-business-global-company-introduction/",
        },
        {
          title: "Automotive Showroom – Performance GT Collection",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-automotive-showroom-performance-gt-collection/",
        },
        {
          title: "App – Mobile App Launch",
          type: "iframe",
          url: "https://bblockswp.com/demo/video-background-block-app-mobile-app-launch/",
        },
      ],
    },
  ],
};

export const pricingInfo = {
  pluginId: 20161,
  planId: 33454,
  licenses: [1, 3, null],
  button: {
    label: "Buy Now ➜",
  },
  featured: {
    selected: 3,
  },
  // Pro-only features (shortcodes, self-hosted video and the desktop poster are free)
  features: [
    "Everything in Free, plus advanced Pro features",
    "YouTube video as background",
    "Vimeo video as background",
    "Separate video sources for tablet and mobile",
    "Separate poster images for tablet and mobile",
    "Poster options: show/hide, blur with blur amount, dominant color (auto/manual)",
    "YouTube background support with no-cookie domain option",
    "Vimeo background support",
    "Overlay controls: color or gradient, opacity, blend mode",
    "Overlay patterns: dots, grid, diagonal with opacity",
    "Animated overlay with subtle motion",
    "Noise texture overlay",
    "Cinematic vignette overlay",
    "Min height and padding controls (desktop/tablet/mobile)",
    "Video fit options: cover, contain, fill",
    "Segment loop control (start/end)",
    "Playback speed control",
  ],
};
